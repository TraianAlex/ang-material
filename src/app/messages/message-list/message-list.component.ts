import { Component, OnInit } from '@angular/core';

import { fillerContent } from './../../data/content-data';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-message-list',
  templateUrl: './message-list.component.html',
  styleUrls: ['./message-list.component.scss'],
  imports: [MatButton, RouterLink],
})
export class MessageListComponent implements OnInit {
  contents!: string[];

  ngOnInit(): void {
    this.contents = fillerContent;
  }
}
