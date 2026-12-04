import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { AngularFireAuth } from '@angular/fire/compat/auth';

import { AuthData } from '../auth/auth-data.model';
import { TrainingService } from './training.service';
import { UiService } from './ui.service';

@Service()
export class AuthService {
  private router = inject(Router);
  private afAuth = inject(AngularFireAuth);
  private trainingService = inject(TrainingService);
  private uiService = inject(UiService);

  authChange = new Subject<boolean>();
  private isAuthenticated = false;

  initAuthListener() {
    this.afAuth.authState.subscribe((user) => {
      if (user) {
        this.isAuthenticated = true;
        this.authChange.next(true);
        this.router.navigate(['/training']);
      } else {
        this.trainingService.cancelSubscriptions();
        this.isAuthenticated = false;
        this.authChange.next(false);
        this.router.navigate(['/login']);
      }
    });
  }

  registerUser(authData: AuthData) {
    this.uiService.setLoadingState(true);
    this.afAuth
      .createUserWithEmailAndPassword(authData.email, authData.password)
      .then((result) => {
        // this.authSuccessfully();
        this.uiService.setLoadingState(false);
      })
      .catch((error) => {
        this.uiService.setLoadingState(false);
        this.uiService.showSnackbar(error.message, undefined, 3000);
      });
  }

  login(authData: AuthData) {
    this.uiService.setLoadingState(true);
    this.afAuth
      .signInWithEmailAndPassword(authData.email, authData.password)
      .then((result) => {
        this.uiService.setLoadingState(false);
      })
      .catch((error) => {
        this.uiService.setLoadingState(false);
        this.uiService.showSnackbar(error.message, undefined, 3000);
      });
  }

  logout() {
    this.afAuth.signOut();
  }

  isAuth() {
    return this.isAuthenticated;
  }
}
