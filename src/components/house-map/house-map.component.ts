import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Room {
  name: string;
  gridArea: string;
  position: { top: string; left: string; };
}

@Component({
  selector: 'app-house-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './house-map.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HouseMapComponent {
  currentRoom = input.required<string>();

  readonly rooms: Room[] = [
    { name: 'Dormitorio', gridArea: 'dormitorio', position: { top: '25%', left: '25%' } },
    { name: 'Baño', gridArea: 'bano', position: { top: '25%', left: '75%' } },
    { name: 'Sala de Estar', gridArea: 'sala', position: { top: '75%', left: '25%' } },
    { name: 'Cocina', gridArea: 'cocina', position: { top: '75%', left: '75%' } },
  ];

  iconPosition = computed(() => {
    const room = this.rooms.find(r => r.name === this.currentRoom());
    return room ? room.position : { top: '50%', left: '50%' };
  });
}
