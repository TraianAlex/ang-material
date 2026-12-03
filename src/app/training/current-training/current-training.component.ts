import { Component, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { TrainingService } from '../../services/training.service';
import { StopTrainingDialogComponent } from '../stop-training-dialog/stop-training-dialog.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-current-training',
  templateUrl: './current-training.component.html',
  styleUrls: ['./current-training.component.scss'],
  imports: [MatProgressSpinner, MatButton],
})
export class CurrentTrainingComponent {
  private dialog = inject(MatDialog);
  private trainingService = inject(TrainingService);

  progress = signal(0);
  timer!: any;

  constructor() {
    this.startOrResumeTimer();
  }

  onStop() {
    clearInterval(this.timer);
    this.openDialog();
  }

  private startOrResumeTimer() {
    // const step = (this.trainingService.getRunningExercise().duration / 100) * 1000;
    const running = this.trainingService.runningExercise();
    if (!running) {
      return;
    }
    const step = (running.duration / 100) * 1000;
    if (!step) {
      return;
    }
    this.timer = setInterval(() => {
      this.progress.update((value) => value + 1);
      if (this.progress() >= 100) {
        this.trainingService.completeExercise();
        clearInterval(this.timer);
      }
    }, step);
  }

  private openDialog() {
    const dialogRef = this.dialog.open(StopTrainingDialogComponent, {
      width: '250px',
      data: { progress: this.progress() },
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`User chose ${result}`);
      if (result) {
        // this.trainingExit.emit();
        this.trainingService.cancelExercise(this.progress());
      } else {
        this.startOrResumeTimer();
      }
    });
  }
}
