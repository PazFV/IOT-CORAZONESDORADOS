import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { IotDataService } from './services/iot-data.service';
import { DataPanelComponent } from './components/data-panel/data-panel.component';
import { HistoryChartComponent } from './components/history-chart/history-chart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DatePipe, DataPanelComponent, HistoryChartComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private iotService = inject(IotDataService);
  patientData = this.iotService.patientData.asReadonly();

  lastUpdate = computed(() => {
    const timestamp = this.patientData().lastMovementTimestamp;
    return new Date(timestamp);
  });
  
  // Icon paths for data panels
  locationIcon = "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z";
  stepsIcon = "M6.75 15.75l3 3m0 0l3-3m-3 3V4.5A2.25 2.25 0 0112 2.25h1.5M6.75 15.75V18a2.25 2.25 0 002.25 2.25h3.75A2.25 2.25 0 0015 18v-2.25";
  tempIcon = "M15.182 9.77a.75.75 0 01.936-.528l2.25.75a.75.75 0 010 1.414l-2.25.75a.75.75 0 01-.936-.528a3.991 3.991 0 00-2.02-2.02zM15 4.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V5.25A.75.75 0 0115 4.5zM11.25 9.75A.75.75 0 0012 9h2.25a.75.75 0 000-1.5H12a.75.75 0 00-.75.75zM15 12a3 3 0 100-6 3 3 0 000 6zM5.25 12a.75.75 0 01.75-.75h3a.75.75 0 010 1.5h-3a.75.75 0 01-.75-.75z";
  activityIcon = "M3.75 12a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-2.121l-1.04 1.04a.75.75 0 01-1.06-1.06l2.25-2.25a.75.75 0 011.06 0l2.25 2.25a.75.75 0 11-1.06 1.06L9 14.121V16.5a.75.75 0 01-1.5 0v-4.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H9.31l-1.04 1.04a.75.75 0 01-1.06-1.06l2.25-2.25a.75.75 0 011.06 0l3.47 3.47a.75.75 0 01-1.06 1.06l-2.69-2.69-1.5 1.5a.75.75 0 01-1.06 0l-1.5-1.5-1.5 1.5a.75.75 0 01-1.06-1.06l2.25-2.25z";

  getActivityText(level: string): string {
    switch(level) {
      case 'normal': return 'Normal';
      case 'low': return 'Baja';
      case 'none': return 'Nula';
      default: return 'Desconocida';
    }
  }
}
