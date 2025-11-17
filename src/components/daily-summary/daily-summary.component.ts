import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleGenAI } from '@google/genai';

import { IotDataService } from '../../services/iot-data.service';
import { PatientData } from '../../models/patient-data.model';

@Component({
  selector: 'app-daily-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-summary.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailySummaryComponent {
  private iotService = inject(IotDataService);
  private patientData = this.iotService.patientData.asReadonly();

  summary = signal<string>('');
  isLoading = signal<boolean>(false);
  error = signal<string>('');

  // The 'process.env.API_KEY' is not available in the browser, 
  // causing a ReferenceError. Using a placeholder to prevent the app from crashing.
  // The API call will fail gracefully until a valid key is provided through a
  // browser-compatible mechanism.
  private readonly ai = new GoogleGenAI({ apiKey: 'API_KEY_NOT_FOUND' });

  async generateSummary(): Promise<void> {
    this.isLoading.set(true);
    this.summary.set('');
    this.error.set('');

    const data = this.patientData();
    const prompt = this.createPrompt(data);

    try {
      // This will likely fail due to the invalid API key, but it will be caught
      // and handled, preventing the application from crashing.
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      this.summary.set(response.text);
    } catch (e) {
      console.error('Error generating summary:', e);
      this.error.set('No se pudo generar el resumen. Por favor, intente de nuevo.');
    } finally {
      this.isLoading.set(false);
    }
  }

  private createPrompt(data: PatientData): string {
    const movementSummary = `Normal: ${data.movementHistory.filter(m => m === 'normal').length}, Bajo: ${data.movementHistory.filter(m => m === 'low').length}, Nulo: ${data.movementHistory.filter(m => m === 'none').length} (en 24 períodos de 1 hora).`;
    const avgHeartRate = data.heartRateHistory.reduce((a, b) => a + b, 0) / data.heartRateHistory.length;
    const avgTemp = data.temperatureHistory.reduce((a, b) => a + b, 0) / data.temperatureHistory.length;

    const relevantData = {
      pasosDiarios: data.dailyStepCount,
      ritmoCardiacoPromedio: avgHeartRate.toFixed(1),
      ritmoCardiacoActual: data.currentHeartRate,
      temperaturaPromedio: avgTemp.toFixed(1),
      temperaturaActual: data.currentTemperature,
      resumenMovimiento24h: movementSummary,
      ubicacionActual: data.currentRoom,
      alertaDeCaidaDetectada: data.fallDetected ? 'Sí' : 'No',
    };
    
    return `
      Eres un asistente de cuidado virtual para un adulto mayor. Tu tono debe ser cálido, tranquilizador y positivo.
      Analiza los siguientes datos de bienestar del paciente y genera un resumen conciso y fácil de entender sobre cómo ha sido su día.
      
      No menciones que eres una IA. Habla como si fueras un cuidador humano escribiendo una nota.
      Organiza el resumen en párrafos cortos y amigables. No uses listas con viñetas.
      Si se detectó una alerta de caída, menciónalo con preocupación pero de forma calmada al principio del resumen.
      
      Datos del paciente:
      ${JSON.stringify(relevantData, null, 2)}

      Ejemplo de resumen (si no hay alertas):
      "¡Hola! Te comparto un pequeño resumen del día. Parece que ha sido un día bastante activo, ¡qué bien! Se ha movido bastante, lo que se refleja en un buen número de pasos. Su ritmo cardíaco y temperatura se han mantenido muy estables y en rangos normales. La mayor parte del tiempo la ha pasado en la Sala de Estar. En general, ¡ha sido un día muy positivo y tranquilo!"

      Ahora, genera un resumen para los datos proporcionados.
    `;
  }
}
