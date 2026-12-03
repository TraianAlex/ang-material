import { Route } from '@angular/router';

export const GOOGLE_SHEETS: Route[] = [
  { path: '', loadComponent: () => import('./google-sheets.component').then((m) => m.GoogleSheetsComponent) },
  {
    path: 'content',
    loadComponent: () => import('./content/content.component').then((mod) => mod.ContentComponent),
  },
];
