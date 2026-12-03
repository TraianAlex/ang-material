import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, delay, exhaustMap, from, toArray } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';



@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, MatCard, MatCardTitle, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic32Component implements OnInit {
  temperatureSubject$ = new Subject<number[]>();
  temperatureDataList: number[] = [];
  inputTemperature = 0;
  displayTemperatureText = '';
  callCount = 0;
  attemptedCallCount = 0;

  ngOnInit() {
    this.temperatureSubject$
      .pipe(
        exhaustMap((temperatureDataList) => {
          return from(temperatureDataList).pipe(delay(1000), toArray());
        })
      )
      .subscribe((temperatureDataList) => {
        this.temperatureDataList = temperatureDataList;
        this.callCount = this.callCount + 1;
      });
  }

  getWeather() {
    this.attemptedCallCount = this.attemptedCallCount + 1;
    const temperatureDataList = [51, 73, 64, 21];
    this.temperatureSubject$.next(temperatureDataList);
  }
}
