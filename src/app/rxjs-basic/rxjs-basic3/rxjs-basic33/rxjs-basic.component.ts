import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable, Subject, delay, of, switchMap } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';


interface Weather {
  city: string;
  temperature: number;
  humidity: number;
}


@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, MatCard, MatCardTitle, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic33Component implements OnInit {
  citySubject$ = new Subject<string>();
  displayWeather: Weather[] = [];

  ngOnInit() {
    this.citySubject$
      .pipe(
        switchMap((city) => {
          return this.getWeather(city).pipe(delay(1000));
        })
      )
      .subscribe((weather) => {
        this.displayWeather.push(weather);
      });
  }

  submitCity(city: string) {
    this.citySubject$.next(city);
  }

  getWeather(city: string): Observable<Weather> {
    const weatherDataMap: { [key: string]: Weather } = {
      seattle: {
        city: 'Seattle',
        temperature: 73,
        humidity: 41,
      },
      'new york city': {
        city: 'New York City',
        temperature: 73,
        humidity: 41,
      },
      'los angeles': {
        city: 'Los Angeles',
        temperature: 73,
        humidity: 41,
      },
    };
    return of(weatherDataMap[city]);
  }
}
