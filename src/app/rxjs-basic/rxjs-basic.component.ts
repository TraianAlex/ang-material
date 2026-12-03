import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from '../material.module';

@Component({
  selector: 'app-rxjs-basic',
  imports: [MaterialModule, RouterOutlet],
  templateUrl: './rxjs-basic.component.html',
  styleUrls: ['./rxjs-basic.component.scss'],
})
export class RxjsBasicComponent {}
