import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';

import { FirstPageComponent } from './FirstPage/first-page.component';
import { SecondPageComponent } from './SecondPage/second-page.component';


@Component({
    selector: 'app-rxjs-basic',
    imports: [RouterLink, FirstPageComponent, SecondPageComponent, MatCard, MatButton],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic23Component {
  displayFirstPage = true;

  togglePages() {
    this.displayFirstPage = !this.displayFirstPage;
  }
}
