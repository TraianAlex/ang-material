import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, map } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';


interface Weather {
  day: string;
  temperature: number;
}

@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, FormsModule, MatCard, MatCardTitle, MatFormField, MatLabel, MatSelect, MatOption, MatInput, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic21Component {
  inputTemperature = 0;
  weatherOutput: Weather | undefined;
  weatherSubject$ = new Subject<Weather>();

  selectedDay = 'Monday';

  weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  ngOnInit() {
    this.weatherSubject$
      .pipe(
        map((weather) => {
          return {
            temperature: Math.ceil(weather.temperature),
            day: weather.day,
          };
        })
      )
      .subscribe((weather) => {
        this.weatherOutput = weather;
      });
  }

  setTemperature() {
    this.weatherSubject$.next({
      temperature: this.inputTemperature,
      day: this.selectedDay,
    });
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = Number(input);
  }
}
