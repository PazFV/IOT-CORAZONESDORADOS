import { Injectable, signal, WritableSignal } from '@angular/core';
import { PatientData, ActivityLevel } from '../models/patient-data.model';

@Injectable({
  providedIn: 'root',
})
export class IotDataService {
  private readonly MOCK_DATA: PatientData = {
    patientId: 'pat-9f8e7d6c-5b4a-4c3d-2e1f-0a9b8c7d6e5f',
    lastMovementTimestamp: new Date().toISOString(),
    currentRoom: 'Sala de Estar',
    isMoving: true,
    activityLevel: 'normal',
    fallDetected: false,
    dailyStepCount: 1450,
    movementHistory: ['normal', 'normal', 'low', 'none', 'low', 'normal', 'normal', 'low', 'normal', 'normal', 'low', 'none', 'low', 'normal', 'normal', 'low', 'normal', 'normal', 'low', 'none', 'low', 'normal', 'normal', 'low'],
    currentTemperature: 36.8,
    temperatureHistory: [36.5, 36.6, 36.7, 36.8, 37.0, 36.9, 36.8, 36.7, 36.8, 36.9, 37.1, 37.0, 36.9, 36.8, 36.6, 36.7, 36.8, 36.9, 36.8, 36.7, 36.6, 36.8, 36.9, 37.0],
    currentHeartRate: 78,
    heartRateHistory: [72, 74, 75, 76, 80, 78, 77, 75, 76, 78, 82, 80, 78, 76, 74, 75, 76, 78, 77, 75, 74, 76, 78, 80],
  };

  public patientData: WritableSignal<PatientData> = signal(this.MOCK_DATA);

  constructor() {
    this.startDataSimulation();
  }

  private startDataSimulation(): void {
    setInterval(() => {
      this.patientData.update(currentData => {
        const newActivity = this.getRandomActivity();
        const newTemp = this.getRandomTemp(currentData.currentTemperature);
        const newSteps = currentData.isMoving ? currentData.dailyStepCount + Math.floor(Math.random() * 5) : currentData.dailyStepCount;
        const newHeartRate = this.getRandomHeartRate(currentData.currentHeartRate, newActivity);
        
        return {
          ...currentData,
          isMoving: newActivity !== 'none',
          activityLevel: newActivity,
          dailyStepCount: newSteps,
          lastMovementTimestamp: newActivity !== 'none' ? new Date().toISOString() : currentData.lastMovementTimestamp,
          currentRoom: this.getRandomRoom(currentData.currentRoom),
          movementHistory: [...currentData.movementHistory.slice(1), newActivity],
          currentTemperature: newTemp,
          temperatureHistory: [...currentData.temperatureHistory.slice(1), newTemp],
          currentHeartRate: newHeartRate,
          heartRateHistory: [...currentData.heartRateHistory.slice(1), newHeartRate],
          // Occasionally simulate a fall for demonstration
          fallDetected: Math.random() > 0.99
        };
      });
    }, 5000);
  }
  
  private getRandomActivity(): ActivityLevel {
    const activities: ActivityLevel[] = ['normal', 'low', 'none'];
    return activities[Math.floor(Math.random() * activities.length)];
  }

  private getRandomTemp(currentTemp: number): number {
    const change = (Math.random() - 0.5) * 0.4; // Small fluctuation
    const newTemp = currentTemp + change;
    return parseFloat(newTemp.toFixed(1));
  }
    
  private getRandomHeartRate(currentRate: number, activity: ActivityLevel): number {
    let baseRate: number;
    switch(activity) {
        case 'normal': baseRate = 85; break; // ~walking
        case 'low': baseRate = 75; break;    // ~light movement
        case 'none': baseRate = 68; break;   // ~resting
    }
    const fluctuation = (Math.random() - 0.5) * 8;
    const newRate = baseRate + fluctuation;
    return Math.round(newRate);
  }

  private getRandomRoom(currentRoom: string): string {
    const rooms = ['Sala de Estar', 'Cocina', 'Dormitorio', 'Baño'];
    if (Math.random() > 0.8) {
       return rooms[Math.floor(Math.random() * rooms.length)];
    }
    return currentRoom;
  }
}