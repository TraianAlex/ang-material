import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroupDirective, NgForm, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { RepDialogComponent } from '../rep-dialog/rep-dialog.component';
import { MatCard, MatCardTitle, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatFormField, MatHint, MatError, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-customer-new',
  templateUrl: './customer-new.component.html',
  styleUrls: ['./customer-new.component.scss'],
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    FormsModule,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatHint,
    MatError,
    MatPrefix,
    MatIcon,
    MatSuffix,
    MatCardActions,
    MatButton,
  ],
})
export class CustomerNewComponent implements OnInit {
  dialog = inject(MatDialog);
  snackBar = inject(MatSnackBar);

  emailFormControl!: FormControl;
  matcher = new MyErrorStateMatcher();

  ngOnInit() {
    this.emailFormControl = new FormControl('', [Validators.required, Validators.email]);
  }

  openRepDialog() {
    const dialogRef = this.dialog.open(RepDialogComponent, {
      width: '250px',
      data: {},
    });
    dialogRef.afterClosed().subscribe((result) => {
      alert(`User chose ${result}`);
    });
  }

  openUndoSnackbar() {
    const snackbarRef = this.snackBar.open('Customer saved', 'UNDO', {
      horizontalPosition: 'end',
    });
    snackbarRef.onAction().subscribe(() => {
      alert('Undo that save!');
    });
  }
}
