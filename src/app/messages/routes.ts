import { Route } from '@angular/router';

export const MESSAGES: Route[] = [
  {
    path: '',
    loadComponent: () => import('./message-list/message-list.component').then((m) => m.MessageListComponent),
  },
  {
    path: 'new',
    loadComponent: () => import('./message-new/message-new.component').then((m) => m.MessageNewComponent),
  },
];
