import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./customer-list/customer-list.component').then((m) => m.CustomerListComponent),
  },
  {
    path: 'info',
    loadComponent: () => import('./customer-card/customer-card.component').then((m) => m.CustomerCardComponent),
  },
  {
    path: 'new',
    loadComponent: () => import('./customer-new/customer-new.component').then((m) => m.CustomerNewComponent),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomersRoutingModule {}
