import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';


import { FootballStandingsRoutingModule } from './football-standings-routing.module';
import { Interceptor } from './services/app.interceptor';
import { FootballStandingsComponent } from './football-standings.component';
import { HeaderComponent } from './header/header.component';
import { StandingsComponent } from './standings/standings.component';
import { StandingService } from './services/standing.service';

@NgModule({
  imports: [
    CommonModule,
    FootballStandingsRoutingModule,
    FootballStandingsComponent,
    HeaderComponent,
    StandingsComponent,
],
  providers: [
    HttpClient,
    StandingService,
    { provide: HTTP_INTERCEPTORS, useClass: Interceptor, multi: true },
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
  ],
})
export class FootballStandingsModule {}
