import { Component, computed, inject } from '@angular/core';

import { TrainingService } from '../services/training.service';
import { MatTabGroup, MatTab } from '@angular/material/tabs';
import { NewTrainingComponent } from './new-training/new-training.component';
import { PastTrainingsComponent } from './past-trainings/past-trainings.component';
import { CurrentTrainingComponent } from './current-training/current-training.component';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss'],
  imports: [MatTabGroup, MatTab, NewTrainingComponent, PastTrainingsComponent, CurrentTrainingComponent],
})
export class TrainingComponent {
  private trainingService = inject(TrainingService);

  ongoingTraining = computed(() => this.trainingService.exerciseChanged() != null);
}
