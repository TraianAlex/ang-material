import { inject, Service, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Service()
export class UiService {
  private snackbar = inject(MatSnackBar);

  #loadingStateChanged = signal<boolean>(false);
  loadingStateChanged = this.#loadingStateChanged.asReadonly();

  setLoadingState(isLoading: boolean) {
    this.#loadingStateChanged.set(isLoading);
  }

  showSnackbar(message: string, action: string | undefined, duration: number) {
    this.snackbar.open(message, action, {
      duration,
    });
  }
}
