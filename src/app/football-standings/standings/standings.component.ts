import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Team } from '../models/team.model';
import { StandingService } from '../services/standing.service';

@Component({
    selector: 'app-standings',
    templateUrl: './standings.component.html',
    styleUrls: ['./standings.component.scss'],
    standalone: false
})
export class StandingsComponent {
  private standingService = inject(StandingService);

  columnsToDisplay = [
    'position',
    'name',
    'points',
    'playedGames',
    'won',
    'draw',
    'lost',
    'goalsFor',
    'goalsAgainst',
    'goalDifference',
  ];

  teams$!: Observable<Team[]>;

  ngOnInit() {
    this.standingService.fetchStandings('premierLeague');
    this.teams$ = this.standingService.teams;
  }

  getStandings(league: any) {
    this.standingService.fetchStandings(league);
  }
}
