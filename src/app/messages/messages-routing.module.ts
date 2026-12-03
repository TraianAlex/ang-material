import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./message-list/message-list.component').then((m) => m.MessageListComponent),
  },
  {
    path: 'new',
    loadComponent: () => import('./message-new/message-new.component').then((m) => m.MessageNewComponent),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MessagesRoutingModule {}
