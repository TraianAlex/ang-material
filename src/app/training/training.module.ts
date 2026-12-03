import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';


import { TrainingRoutingModule } from './training-routing.module';

import { TrainingComponent } from './training.component';
import { CurrentTrainingComponent } from './current-training/current-training.component';
import { NewTrainingComponent } from './new-training/new-training.component';
import { PastTrainingsComponent } from './past-trainings/past-trainings.component';
import { StopTrainingDialogComponent } from './stop-training-dialog/stop-training-dialog.component';

@NgModule({
  imports: [
    ReactiveFormsModule,
    TrainingRoutingModule,
    TrainingComponent,
    CurrentTrainingComponent,
    NewTrainingComponent,
    PastTrainingsComponent,
    StopTrainingDialogComponent,
],
})
export class TrainingModule {}
