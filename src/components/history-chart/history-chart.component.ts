import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityLevel } from '../../models/patient-data.model';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-history-chart',
  templateUrl: './history-chart.component.html',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoryChartComponent {
  title = input.required<string>();
  data = input.required<any[]>();
  chartType = input.required<'bar' | 'line'>();
  unit = input<string>('');
  lineColor = input<string>('#ca8a04'); // default: yellow-600

  constructor(private sanitizer: DomSanitizer) {}
  
  // For Bar Chart
  getActivityClass(level: ActivityLevel): string {
    switch (level) {
      case 'normal': return 'h-20 bg-yellow-500';
      case 'low': return 'h-10 bg-yellow-400';
      case 'none': return 'h-2 bg-yellow-300';
      default: return 'h-0';
    }
  }

  // For Line Chart
  svgPath = computed<SafeHtml>(() => {
    if (this.chartType() !== 'line' || this.data().length < 2) {
      return '';
    }
    const data = this.data() as number[];
    const svgWidth = 320;
    const svgHeight = 100;
    const padding = 5;

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min === 0 ? 1 : max - min;
    
    const points = data.map((point, i) => {
      const x = (i / (data.length - 1)) * svgWidth;
      const y = svgHeight - ((point - min) / range) * (svgHeight - 2 * padding) - padding;
      return `${x},${y}`;
    });

    const pathD = "M" + points.join(" L");
    return this.sanitizer.bypassSecurityTrustHtml(pathD);
  });

  maxDataValue = computed(() => {
    const data = this.data();
    if (this.chartType() !== 'line' || data.length === 0) {
      return 0;
    }
    return Math.max(...(data as number[]));
  });

  minDataValue = computed(() => {
    const data = this.data();
    if (this.chartType() !== 'line' || data.length === 0) {
      return 0;
    }
    return Math.min(...(data as number[]));
  });
}