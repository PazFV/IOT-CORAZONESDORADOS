import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-panel',
  templateUrl: './data-panel.component.html',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataPanelComponent {
  title = input.required<string>();
  value = input.required<string | number>();
  subValue = input<string>('');
  unit = input<string>('');
  iconPath = input.required<string>();
  colorClass = input<string>('text-amber-700');
  bgColorClass = input<string>('bg-amber-100');
}