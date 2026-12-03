import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';


const SNOWMAN_IMAGE = '../assets/icons/snowman image.jpg';
const SUN_IMAGE = '../assets/icons/sun.jpg';


@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, MatCard, MatCardHeader, MatCardTitle, MatDivider, MatCardActions, MatFormField, MatLabel, MatInput, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic11Component implements OnInit {
  temperatureSubject1$ = new BehaviorSubject<number>(72);
  inputTemperature = 0;
  imageSrc = SUN_IMAGE;

  ngOnInit() {
    this.temperatureSubject1$.subscribe((temperature: number) => {
      if (temperature >= 40) {
        this.imageSrc = SUN_IMAGE;
      } else {
        this.imageSrc = SNOWMAN_IMAGE;
      }
    });
  }

  setTemperature() {
    this.temperatureSubject1$.next(this.inputTemperature);
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = parseInt(input);
  }
}
