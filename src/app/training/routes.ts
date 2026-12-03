import { Route } from '@angular/router';

export const TRAINING: Route[] = [
  { path: '', loadComponent: () => import('./training.component').then((m) => m.TrainingComponent) },
];
