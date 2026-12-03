import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';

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
export class TrainingComponent implements OnInit, OnDestroy {
  private trainingService = inject(TrainingService);

  ongoingTraining = false;
  exerciseSubscription!: Subscription;

  ngOnInit() {
    this.exerciseSubscription = this.trainingService.exerciseChanged.subscribe((exercise) => {
      if (exercise) {
        this.ongoingTraining = true;
      } else {
        this.ongoingTraining = false;
      }
    });
  }

  ngOnDestroy(): void {
    this.exerciseSubscription?.unsubscribe();
  }
}
