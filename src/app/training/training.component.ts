import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';

import { TrainingService } from '../services/training.service';

@Component({
    selector: 'app-training',
    templateUrl: './training.component.html',
    styleUrls: ['./training.component.scss'],
    standalone: false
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
