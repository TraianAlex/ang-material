import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable, from, last } from 'rxjs';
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
export class RxjsBasic24Component {
  temperatureSubject$ = new Observable<number>();
  temperatureDataList: number[] = [];
  temperatureInputList: number[] = [];
  inputTemperature = 0;

  setTemperature() {
    const temperature = this.inputTemperature;
    this.temperatureInputList.push(temperature);
  }

  displayValues() {
    this.temperatureSubject$ = from(this.temperatureInputList);
    this.temperatureSubject$.pipe(last()).subscribe((temperature) => {
      this.temperatureDataList.push(temperature);
    });
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = parseInt(input);
  }
}
