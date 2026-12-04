import { Component, inject } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import { UiService } from '../../services/ui.service';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { MatFormField, MatError, MatHint, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatDatepickerInput, MatDatepickerToggle, MatDatepicker } from '@angular/material/datepicker';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
  imports: [
    FormsModule,
    MatGridList,
    MatGridTile,
    MatFormField,
    MatInput,
    MatError,
    MatHint,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatSuffix,
    MatDatepicker,
    MatCheckbox,
    MatButton,
    MatProgressSpinner,
  ],
})
export class SignupComponent {
  private authService = inject(AuthService);
  private uiService = inject(UiService);

  isLoading = this.uiService.loadingStateChanged;
  maxDate!: Date;

  constructor() {
    this.uiService.setLoadingState(false);
    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);
  }

  onSubmit(form: NgForm) {
    this.authService.registerUser({
      email: form.value.email,
      password: form.value.password,
    });
  }
}
