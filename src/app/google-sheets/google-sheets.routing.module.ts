import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadComponent: () => import('./google-sheets.component').then((m) => m.GoogleSheetsComponent) },
  {
    path: 'content',
    loadComponent: () => import('./content/content.component').then((mod) => mod.ContentComponent),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GoogleSheetsRoutingModule {}
