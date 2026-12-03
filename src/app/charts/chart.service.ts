import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class ChartService {
  private httpClient = inject(HttpClient);

  getChartInfo() {
    return this.httpClient.get('http://localhost:8080/sales');
  }
}
