import { AfterViewInit, Component, OnInit, viewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import {
  MatTableDataSource,
  MatTable,
  MatColumnDef,
  MatHeaderCellDef,
  MatHeaderCell,
  MatCellDef,
  MatCell,
  MatFooterCellDef,
  MatFooterCell,
  MatHeaderRowDef,
  MatHeaderRow,
  MatRowDef,
  MatRow,
  MatFooterRowDef,
  MatFooterRow,
} from '@angular/material/table';

import { ELEMENT_DATA, OrderType } from '../../data/mock-data';
import { MatTabGroup, MatTab, MatTabContent } from '@angular/material/tabs';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { ArticlesComponent } from '../articles/articles.component';
import { StepperComponent } from '../stepper/stepper.component';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss'],
  imports: [
    MatTabGroup,
    MatTab,
    RouterLink,
    MatButton,
    MatTable,
    MatSort,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCheckbox,
    MatCellDef,
    MatCell,
    MatFooterCellDef,
    MatFooterCell,
    MatSortHeader,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
    MatFooterRowDef,
    MatFooterRow,
    MatPaginator,
    MatTabContent,
    ArticlesComponent,
    StepperComponent,
    CurrencyPipe,
    DatePipe,
  ],
})
export class OrderListComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['action', 'orderNumber', 'orderDate', 'description', 'total', 'actions'];
  dataSource = new MatTableDataSource<OrderType>(ELEMENT_DATA);
  // dataSource!: MatTableDataSource<OrderType>;

  // length = 17;
  // pageIndex = 0;
  // pageSize = 10;
  pageSizeOptions = [5, 10, 20];

  // pageEvent!: PageEvent;

  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  constructor() {}

  ngOnInit() {
    //this.loadData(0, this.pageSize);
    // this.dataSource.sort = this.sort;
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator();
    this.dataSource.sort = this.sort();
  }

  selectAll() {
    for (let elm of ELEMENT_DATA) {
      elm.isChecked = !elm.isChecked;
    }
  }

  deleteOrder(el: OrderType) {
    console.log('el removed: ', el);
  }

  // loadData(pageIndex: number, pageSize: number) {
  //   this.dataSource = new MatTableDataSource<OrderType>(ELEMENT_DATA.slice(pageIndex, pageIndex + pageSize));
  // }

  // onPageChange(e: PageEvent) {
  //   this.pageIndex = e.pageIndex;
  //   this.pageSize = e.pageSize;
  //   this.loadData(this.pageIndex, this.pageSize);
  // }
}
