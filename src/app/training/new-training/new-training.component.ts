import { Component, inject, signal, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { Firestore, collectionData, collection } from '@angular/fire/firestore';

import { TrainingService } from '../../services/training.service';
import { UiService } from '../../services/ui.service';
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
export class NewTrainingComponent {
  private trainingService = inject(TrainingService);
  private uiService = inject(UiService);

  // @Output() trainingStart = new EventEmitter<void>();
  // exercises: Exercise[] = [
  //   { value: 'crunches', viewValue: 'Crunches' },
  //   { value: 'touch-toes', viewValue: 'Touch Toes' },
  //   { value: 'side-lunges', viewValue: 'Side Lunges' },
  //   { value: 'burpees', viewValue: 'Burpees' },
  // ];
  isLoading = this.uiService.loadingStateChanged;

  selectedExerciseId = signal('');
  readonly exercises: Signal<Exercise[]> = this.trainingService.availableExercises;

  constructor() {
    this.uiService.setLoadingState(false);
    // const data = collection(this.firestore, 'availableExercices');
    // this.exercises$ = collectionData(data);
    // this.exercises$ = this.firestore.collection<Exercise>('availableExercices').valueChanges();
    this.fetchExercises();
  }

  fetchExercises() {
    this.trainingService.fetchAvailableExercises();
  }

  onStartTraining() {
    const exerciseId = this.selectedExerciseId();
    if (!exerciseId) {
      return;
    }
    this.trainingService.startExercise(exerciseId);
  }
}
