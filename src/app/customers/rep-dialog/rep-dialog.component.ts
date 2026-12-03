import { Component } from '@angular/core';
import { MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
// import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-rep-dialog',
  templateUrl: './rep-dialog.component.html',
  styleUrls: ['./rep-dialog.component.scss'],
  imports: [
    MatDialogTitle,
    CdkScrollable,
    MatDialogContent,
    MatRadioGroup,
    FormsModule,
    MatRadioButton,
    MatDialogActions,
    MatButton,
    MatDialogClose,
  ],
})
export class RepDialogComponent {
  rep!: string;

  constructor() {
    // public dialogRef: MatDialogRef<RepDialogComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: DialogData,
  }

  // onNoClick(): void {
  //   this.dialogRef.close();
  // }
}
