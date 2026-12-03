import { Route } from '@angular/router';

export const ORDERS: Route[] = [
  { path: '', loadComponent: () => import('./order-list/order-list.component').then((m) => m.OrderListComponent) },
  {
    path: 'new',
    loadComponent: () => import('./order-new/order-new.component').then((m) => m.OrderNewComponent),
  },
];
