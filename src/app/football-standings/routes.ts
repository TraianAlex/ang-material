import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { Route } from '@angular/router';

import { Interceptor } from './services/app.interceptor';
import { StandingService } from './services/standing.service';

export const FOOTBALL_STANDINGS: Route[] = [
  {
    path: '',
    loadComponent: () => import('./football-standings.component').then((m) => m.FootballStandingsComponent),
    providers: [
      HttpClient,
      StandingService,
      { provide: HTTP_INTERCEPTORS, useClass: Interceptor, multi: true },
      provideHttpClient(withXhr(), withInterceptorsFromDi()),
    ],
  },
];
