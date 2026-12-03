import { Component, OnDestroy, OnInit, inject, output } from '@angular/core';
import { Subscription } from 'rxjs';

import { AuthService } from '@services/auth.service';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatNavList, MatListItem, MatListItemTitle, MatListItemIcon } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-sidenav-list',
  templateUrl: './sidenav-list.component.html',
  styleUrls: ['./sidenav-list.component.scss'],
  imports: [MatButton, RouterLink, MatNavList, MatListItem, MatListItemTitle, MatIcon, MatListItemIcon],
})
export class SidenavListComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);

  readonly closeSidenav = output<void>();
  isAuth!: boolean;
  authSubscription!: Subscription;

  ngOnInit(): void {
    this.authSubscription = this.authService.authChange.subscribe((authStatus) => {
      this.isAuth = authStatus;
    });
  }

  onClose() {
    this.closeSidenav.emit();
  }

  onLogout() {
    this.onClose();
    this.authService.logout();
  }

  ngOnDestroy(): void {
    this.authSubscription.unsubscribe();
  }
}
