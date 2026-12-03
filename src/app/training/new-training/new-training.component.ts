import { Component, EventEmitter, OnInit, Output, OnDestroy, inject } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
// import { Firestore, collectionData, collection } from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs';

import { TrainingService } from '@services/training.service';
import { UiService } from '@services/ui.service';
import { Exercise } from '../exercise.model';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-new-training',
  templateUrl: './new-training.component.html',
  styleUrls: ['./new-training.component.scss'],
  imports: [
    FormsModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatProgressSpinner,
    MatCardActions,
    MatButton,
  ],
})
export class NewTrainingComponent implements OnInit, OnDestroy {
  private trainingService = inject(TrainingService);
  private uiService = inject(UiService);

  // @Output() trainingStart = new EventEmitter<void>();
  // exercises: Exercise[] = [
  //   { value: 'crunches', viewValue: 'Crunches' },
  //   { value: 'touch-toes', viewValue: 'Touch Toes' },
  //   { value: 'side-lunges', viewValue: 'Side Lunges' },
  //   { value: 'burpees', viewValue: 'Burpees' },
  // ];
  exercises: Exercise[] | null = [];
  // exercises$!: Observable<Exercise[]>;
  exerciseSubscription!: Subscription;
  isLoading = false;
  private loadingSubs!: Subscription;

  ngOnInit(): void {
    this.loadingSubs = this.uiService.loadingStateChanged.subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
    // this.exercises = this.trainingService.getAvailableExercises();

    // const data = collection(this.firestore, 'availableExercices');
    // this.exercises$ = collectionData(data);

    // this.exercises$ = this.firestore.collection<Exercise>('availableExercices').valueChanges();
    this.exerciseSubscription = this.trainingService.exercisesChanged.subscribe(
      (exercises) => (this.exercises = exercises),
    );
    this.fetchExercises();
  }

  fetchExercises() {
    this.trainingService.fetchAvailableExercises();
  }

  // onStartTraining() {
  //   this.trainingStart.emit();
  // }
  onStartTraining(form: NgForm) {
    this.trainingService.startExercise(form.value.exercise);
  }

  ngOnDestroy(): void {
    this.exerciseSubscription?.unsubscribe();
    this.loadingSubs?.unsubscribe();
  }
}
