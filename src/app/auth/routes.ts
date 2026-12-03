import { Route } from '@angular/router';

export const AUTH: Route[] = [
  { path: 'signup', loadComponent: () => import('./signup/signup.component').then((m) => m.SignupComponent) },
  { path: 'login', loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent) },
];
