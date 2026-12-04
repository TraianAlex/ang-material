import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import { UiService } from '../../services/ui.service';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { MatFormField, MatHint, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatGridList,
    MatGridTile,
    MatFormField,
    MatInput,
    MatHint,
    MatError,
    MatButton,
    MatProgressSpinner,
  ],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private uiService = inject(UiService);

  isLoading = this.uiService.loadingStateChanged;
  loginForm!: FormGroup;

  constructor() {
    this.uiService.setLoadingState(false);
    this.loginForm = new FormGroup({
      email: new FormControl('', { validators: [Validators.required, Validators.email] }),
      password: new FormControl('', { validators: [Validators.required] }),
    });
  }

  onSubmit() {
    this.authService.login({
      email: this.loginForm.value.email,
      password: this.loginForm.value.password,
    });
  }
}
