import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: 'signup', loadComponent: () => import('./signup/signup.component').then((m) => m.SignupComponent) },
  { path: 'login', loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
