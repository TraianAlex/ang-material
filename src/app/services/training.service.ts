import { EnvironmentInjector, inject, runInInjectionContext, Service, Signal, signal } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';

import { Exercise } from '../training/exercise.model';
import { UiService } from './ui.service';

@Service()
export class TrainingService {
  private firestore2 = inject(AngularFirestore);
  private injector = inject(EnvironmentInjector);
  private uiService = inject(UiService);

  #exerciseChanged = signal<Exercise | null>(null);
  exerciseChanged = this.#exerciseChanged.asReadonly();

  #exercisesChanged = signal<Exercise[] | null>(null);
  exercisesChanged = this.#exercisesChanged.asReadonly();

  #finishedExercisesChanged = signal<Exercise[]>([]);
  finishedExercisesChanged = this.#finishedExercisesChanged.asReadonly();

  // private availableExercises: Exercise[] = [
  //   { id: 'crunches', name: 'Crunches', duration: 30, calories: 8 },
  //   { id: 'touch-toes', name: 'Touch Toes', duration: 180, calories: 15 },
  //   { id: 'side-lunges', name: 'Side Lunges', duration: 120, calories: 18 },
  //   { id: 'burpees', name: 'Burpees', duration: 60, calories: 8 },
  // ];
  // private availableExercises: Exercise[] = [];
  #availableExercises = signal<Exercise[]>([]);
  readonly availableExercises: Signal<Exercise[]> = this.#availableExercises.asReadonly();

  #runningExercise = signal<Exercise | null>(null);
  runningExercise = this.#runningExercise.asReadonly();

  private fbSubs: Subscription[] = [];

  fetchAvailableExercises() {
    this.uiService.loadingStateChanged.next(true);
    this.fbSubs.push(
      this.collection<Exercise>('availableExercices')
        .snapshotChanges()
        .pipe(
          map((docArray) => {
            return docArray.map((doc) => {
              return {
                id: doc.payload.doc.id,
                name: doc.payload.doc.data().name,
                duration: doc.payload.doc.data().duration,
                calories: doc.payload.doc.data().calories,
              };
            });
          })
        )
        .subscribe({
          next: (exercises: Exercise[]) => {
            this.uiService.loadingStateChanged.next(false);
            this.#availableExercises.set(exercises);
            this.#exercisesChanged.set([...this.#availableExercises()]);
          },
          error: () => {
            this.uiService.loadingStateChanged.next(false);
            this.uiService.showSnackbar('Fetching Exercises failed, please try again later', undefined, 3000);
            this.#exercisesChanged.set(null);
          },
        })
    );
  }

  startExercise(selectedId: string) {
    // this.firestore2.doc('availableExercices/' + selectedId).update({ lastSelected: new Date()});
    const exercise = this.#availableExercises().find((ex) => ex.id === selectedId);
    if (!exercise) {
      return;
    }
    this.#runningExercise.set(exercise);
    this.#exerciseChanged.set({ ...exercise });
  }

  completeExercise() {
    const running = this.#runningExercise();
    if (!running) {
      return;
    }
    this.addDataToDatabase({
      ...running,
      date: new Date(),
      state: 'completed',
    });
    this.#runningExercise.set(null);
    this.#exerciseChanged.set(null);
  }

  cancelExercise(progress: number) {
    const running = this.#runningExercise();
    if (!running) {
      return;
    }
    this.addDataToDatabase({
      ...running,
      duration: running.duration * (progress / 100),
      calories: running.calories * (progress / 100),
      date: new Date(),
      state: 'cancelled',
    });
    this.#runningExercise.set(null);
    this.#exerciseChanged.set(null);
  }

  fetchCompletedOrCancelledExercises() {
    this.fbSubs.push(
      this.collection<Exercise>('finishedExercises')
        .valueChanges()
        .subscribe({
          next: (exercises: Exercise[]) => {
            this.#finishedExercisesChanged.set(exercises);
          },
          error: () => {
            this.uiService.showSnackbar('Fetching Completed or Cancelled Exercises failed, please try again later', undefined, 3000);
            this.#finishedExercisesChanged.set([]);
          },
        })
    );
  }

  cancelSubscriptions() {
    this.fbSubs.forEach((sub) => sub.unsubscribe());
  }

  private addDataToDatabase(exercise: Exercise) {
    this.collection('finishedExercises').add(exercise);
  }

  private collection<T>(path: string) {
    return runInInjectionContext(this.injector, () => this.firestore2.collection<T>(path));
  }
}
