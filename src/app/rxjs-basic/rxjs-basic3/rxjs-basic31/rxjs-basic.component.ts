import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, combineLatestWith } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';



@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, MatCard, MatCardTitle, MatFormField, MatLabel, MatInput, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic31Component implements OnInit {
  temperatureSubject$ = new Subject<number>();
  feelsLikeSubject$ = new Subject<number>();
  temperatureDataList: number[] = [];
  inputTemperature = 0;
  inputFeelsLikeTemperature = 0;
  displayText = '';

  ngOnInit() {
    this.temperatureSubject$
      .pipe(combineLatestWith(this.feelsLikeSubject$))
      .subscribe(([temperature, feelsLikeTemperature]) => {
        this.displayText = `It's ${temperature}° F, but it feels like ${feelsLikeTemperature}° F`;
      });
  }

  setTemperature() {
    const temperature = this.inputTemperature;
    this.temperatureSubject$.next(temperature);
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = parseInt(input);
  }

  setFeelsLike() {
    this.feelsLikeSubject$.next(this.inputFeelsLikeTemperature);
  }

  setInputFeelsLike(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputFeelsLikeTemperature = parseInt(input);
  }
}
