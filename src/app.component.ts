import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { IotDataService } from './services/iot-data.service';
import { DataPanelComponent } from './components/data-panel/data-panel.component';
import { HistoryChartComponent } from './components/history-chart/history-chart.component';
import { HouseMapComponent } from './components/house-map/house-map.component';
import { PatientData } from './models/patient-data.model';
import { DailySummaryComponent } from './components/daily-summary/daily-summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DatePipe, DataPanelComponent, HistoryChartComponent, HouseMapComponent, DailySummaryComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private iotService = inject(IotDataService);
  patientData = this.iotService.patientData.asReadonly();
  
  private currentTime = signal(new Date());

  constructor() {
    setInterval(() => this.currentTime.set(new Date()), 1000 * 30); // Update every 30 seconds
  }

  lastUpdate = computed(() => {
    const timestamp = this.patientData().lastMovementTimestamp;
    return new Date(timestamp);
  });

  patientStatus = computed(() => {
    this.currentTime(); // Rerun when time changes
    const data = this.patientData();
    if (data.fallDetected) {
      return { text: '¡ALERTA DE CAÍDA!', level: 'alert', icon: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z' };
    }
    
    const lastMove = new Date(data.lastMovementTimestamp).getTime();
    const diffMinutes = (new Date().getTime() - lastMove) / (1000 * 60);

    if (diffMinutes > 30) {
       return { text: 'Inactivo por mucho tiempo', level: 'warning', icon: 'M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z' };
    }
    if (data.isMoving) {
      return { text: 'Activo', level: 'ok', icon: 'M4.5 12.75l6 6 9-13.5' };
    }
    return { text: 'En Reposo', level: 'info', icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' };
  });

  timeSinceLastMovementText = computed(() => {
    this.currentTime(); // Rerun when time changes
    const lastMove = new Date(this.patientData().lastMovementTimestamp);
    const diffSeconds = Math.floor((new Date().getTime() - lastMove.getTime()) / 1000);

    if (diffSeconds < 60) return 'hace un momento';
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `hace ${diffMinutes} min`;
    const diffHours = Math.floor(diffMinutes / 60);
    return `hace ${diffHours} h`;
  });
  
  // Icon paths for data panels
  locationIcon = "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z";
  stepsIcon = "M6.75 15.75l3 3m0 0l3-3m-3 3V4.5A2.25 2.25 0 0112 2.25h1.5M6.75 15.75V18a2.25 2.25 0 002.25 2.25h3.75A2.25 2.25 0 0015 18v-2.25";
  tempIcon = "M15.182 9.77a.75.75 0 01.936-.528l2.25.75a.75.75 0 010 1.414l-2.25.75a.75.75 0 01-.936-.528a3.991 3.991 0 00-2.02-2.02zM15 4.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V5.25A.75.75 0 0115 4.5zM11.25 9.75A.75.75 0 0012 9h2.25a.75.75 0 000-1.5H12a.75.75 0 00-.75.75zM15 12a3 3 0 100-6 3 3 0 000 6zM5.25 12a.75.75 0 01.75-.75h3a.75.75 0 010 1.5h-3a.75.75 0 01-.75-.75z";
  activityIcon = "M3.75 12a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-2.121l-1.04 1.04a.75.75 0 01-1.06-1.06l2.25-2.25a.75.75 0 011.06 0l2.25 2.25a.75.75 0 11-1.06 1.06L9 14.121V16.5a.75.75 0 01-1.5 0v-4.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H9.31l-1.04 1.04a.75.75 0 01-1.06-1.06l2.25-2.25a.75.75 0 011.06 0l3.47 3.47a.75.75 0 01-1.06 1.06l-2.69-2.69-1.5 1.5a.75.75 0 01-1.06 0l-1.5-1.5-1.5 1.5a.75.75 0 01-1.06-1.06l2.25-2.25z";
  heartIcon = "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z";
  
  getStatusText(isMoving: boolean): string {
    return isMoving ? 'En Movimiento' : 'En Reposo';
  }
}