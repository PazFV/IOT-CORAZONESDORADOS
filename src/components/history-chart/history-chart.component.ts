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
  lineColor = input<string>('#f59e0b'); // default: amber-500

  constructor(private sanitizer: DomSanitizer) {}
  
  // For Bar Chart
  getActivityClass(level: ActivityLevel): string {
    switch (level) {
      case 'normal': return 'h-20 bg-amber-500';
      case 'low': return 'h-10 bg-amber-400';
      case 'none': return 'h-2 bg-amber-300';
      default: return 'h-0';
    }
  }

  private pathD = computed<string>(() => {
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

    return "M" + points.join(" L");
  });

  // For Line Chart
  svgPath = computed<SafeHtml>(() => {
    const path = this.pathD();
    return path ? this.sanitizer.bypassSecurityTrustHtml(path) : '';
  });

  svgAreaPath = computed<SafeHtml>(() => {
    const path = this.pathD();
    if (!path) return '';
    const svgWidth = 320;
    const svgHeight = 100;
    const areaPathD = `${path} L ${svgWidth},${svgHeight} L 0,${svgHeight} Z`;
    return this.sanitizer.bypassSecurityTrustHtml(areaPathD);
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