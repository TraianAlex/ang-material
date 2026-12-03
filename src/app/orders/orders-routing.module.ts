import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadComponent: () => import('./order-list/order-list.component').then((m) => m.OrderListComponent) },
  {
    path: 'new',
    loadComponent: () => import('./order-new/order-new.component').then((m) => m.OrderNewComponent),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdersRoutingModule {}
