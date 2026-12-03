import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FirstPageComponent } from './FirstPage/first-page.component';
import { SecondPageComponent } from './SecondPage/second-page.component';

import { MaterialModule } from '../../../material.module';
@Component({
    selector: 'app-rxjs-basic',
    imports: [MaterialModule, RouterLink, FirstPageComponent, SecondPageComponent],
    templateUrl: './rxjs-basic.component.html',
    styleUrls: ['./rxjs-basic.component.scss']
})
export class RxjsBasic23Component {
  displayFirstPage = true;

  togglePages() {
    this.displayFirstPage = !this.displayFirstPage;
  }
}
