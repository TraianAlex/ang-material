import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReplaySubject, Subscription } from 'rxjs';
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
export class RxjsBasic13Component {
  inputTemperature = 0;
  temperatureDataList: number[] = [];
  temperatureSubject3$ = new ReplaySubject<number>();
  replaySubscription: Subscription | undefined;

  setTemperature() {
    const temperature = this.inputTemperature;
    this.temperatureSubject3$.next(temperature);
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = parseInt(input);
  }

  addSubscription() {
    if (this.replaySubscription) {
      return;
    }
    this.temperatureDataList = [];
    this.replaySubscription = this.temperatureSubject3$.subscribe((temperature) => {
      this.temperatureDataList.push(temperature);
    });
  }

  removeSubscription() {
    this.temperatureDataList = [];
    this.replaySubscription?.unsubscribe();
    this.replaySubscription = undefined;
  }
}
