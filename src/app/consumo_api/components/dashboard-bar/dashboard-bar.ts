import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard-bar',
  standalone: true,
  imports: [BaseChartDirective], 
  template: `
    <div class="h-64 w-full">
      <canvas
        baseChart
        [data]="barChartData"
        [options]="barChartOptions"
        [type]="'bar'">
      </canvas>
    </div>
  `
})
export class DashboardBarComponent {
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#6b7280' },
      },
      y: {
        display: false,
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Ventas',
        data: [2988.2, 1765.09, 4005.65],
        backgroundColor: ['#60a5fa', '#38bdf8', '#818cf8'],
        borderRadius: 12,
        barThickness: 40,
      },
    ],
  };
}
