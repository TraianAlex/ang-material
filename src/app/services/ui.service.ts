import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';

@Service()
export class UiService {
  private snackbar = inject(MatSnackBar);

  loadingStateChanged = new Subject<boolean>();

  showSnackbar(message: string, action: string | undefined, duration: number) {
    this.snackbar.open(message, action, {
      duration,
    });
  }
}
