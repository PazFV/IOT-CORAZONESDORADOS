export type ActivityLevel = 'normal' | 'low' | 'none';

export interface PatientData {
  patientId: string;
  lastMovementTimestamp: string;
  currentRoom: string;
  isMoving: boolean;
  activityLevel: ActivityLevel;
  fallDetected: boolean;
  dailyStepCount: number;
  movementHistory: ActivityLevel[];
  currentTemperature: number;
  temperatureHistory: number[];
  currentHeartRate: number;
  heartRateHistory: number[];
}