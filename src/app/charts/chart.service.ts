import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ChartService {
  private httpClient = inject(HttpClient);

  getChartInfo() {
    return this.httpClient.get('http://localhost:8080/sales');
  }
}
