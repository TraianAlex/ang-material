import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { StandingsComponent } from './standings/standings.component';

@Component({
  selector: 'app-football-standings',
  templateUrl: './football-standings.component.html',
  styleUrls: ['./football-standings.component.scss'],
  imports: [HeaderComponent, StandingsComponent],
})
export class FootballStandingsComponent {}
