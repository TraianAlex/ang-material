import { Route } from '@angular/router';

import { AuthGuard } from './auth/auth.guard';

export const routes: Route[] = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'welcome', loadComponent: () => import('./welcome/welcome.component').then((m) => m.WelcomeComponent) },
  {
    path: 'training',
    loadChildren: () => import('./training/routes').then((m) => m.TRAINING),
    canMatch: [AuthGuard],
  },
  { path: 'orders', loadChildren: () => import('./orders/routes').then((m) => m.ORDERS) },
  { path: 'customers', loadChildren: () => import('./customers/routes').then((m) => m.CUSTOMERS) },
  { path: 'messages', loadChildren: () => import('./messages/routes').then((m) => m.MESSAGES) },
  {
    path: 'football',
    loadChildren: () => import('./football-standings/routes').then((m) => m.FOOTBALL_STANDINGS),
  },
  {
    path: 'google-sheets',
    loadChildren: () => import('./google-sheets/routes').then((m) => m.GOOGLE_SHEETS),
  },
  {
    path: 'basic',
    loadChildren: () => import('./rxjs-basic/routes').then((m) => m.RXJS_BASIC),
  },
  {
    path: '',
    loadChildren: () => import('./auth/routes').then((m) => m.AUTH),
  },
];
