import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';

import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';


import { AuthRoutingModule } from './auth-routing.module';

@NgModule({
  imports: [
    ReactiveFormsModule,
    AuthRoutingModule,
    AngularFireAuthModule,
    AngularFirestoreModule,
    SignupComponent,
    LoginComponent,
],
  exports: [],
})
export class AuthModule {}
