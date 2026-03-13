'use server';
/**
 * @fileOverview Un agente de IA para el análisis predictivo de plagas.
 *
 * - analyzePestRisk - Función que maneja el proceso de análisis predictivo.
 * - PredictivePestAnalysisInput - Tipo de entrada para la función.
 * - PredictivePestAnalysisOutput - Tipo de salida para la función.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictivePestAnalysisInputSchema = z.object({
  humidity: z.number().describe('Nivel de humedad actual en porcentaje (0-100).'),
  temperature: z.number().describe('Temperatura actual en grados Celsius.'),
  dewPoint: z.number().describe('Punto de rocío actual en grados Celsius.'),
  evapotranspiration: z.number().describe('Tasa de evapotranspiración actual en mm/día.'),
});
export type PredictivePestAnalysisInput = z.infer<typeof PredictivePestAnalysisInputSchema>;

const PestTypeSchema = z.object({
  name: z.string().describe('Nombre común de la plaga potencial (ej. "Pulgones", "Araña Roja").'),
  riskLevel: z.enum(['bajo', 'medio', 'alto']).describe('El nivel de riesgo para esta plaga específica.'),
  description: z.string().describe('Una breve descripción de la plaga y por qué podría aparecer bajo las condiciones actuales.'),
});

const RecommendationSchema = z.object({
  type: z.enum(['insecticida', 'tratamiento_suelo', 'preventivo', 'remedio_casero']).describe('El tipo de recomendación.'),
  details: z.string().describe('Recomendación técnica detallada o descripción del remedio.'),
  rationale: z.string().describe('La razón de esta recomendación.'),
  homeRemedy: z.string().optional().describe('Un remedio casero o natural tradicional relacionado (si aplica).'),
  youtubeSearchQuery: z.string().describe('Un término de búsqueda específico para YouTube para encontrar tutoriales de solución (ej. "remedio natural para pulgón en maíz").'),
});

const PredictivePestAnalysisOutputSchema = z.object({
  pestSuitability: z.object({
    isSuitable: z.boolean().describe('Verdadero si el entorno es actualmente adecuado para el desarrollo de plagas.'),
    overallRisk: z.enum(['bajo', 'medio', 'alto', 'muy_alto']).describe('Evaluación de riesgo general.'),
    summary: z.string().describe('Resumen explicativo.'),
  }),
  potentialPests: z.array(PestTypeSchema).describe('Posibles tipos de plagas.'),
  recommendations: z.array(RecommendationSchema).describe('Recomendaciones técnicas y remedios caseros con términos de búsqueda para YouTube.'),
});
export type PredictivePestAnalysisOutput = z.infer<typeof PredictivePestAnalysisOutputSchema>;

export async function analyzePestRisk(input: PredictivePestAnalysisInput): Promise<PredictivePestAnalysisOutput> {
  return predictivePestAnalysisFlow(input);
}

const predictivePestAnalysisPrompt = ai.definePrompt({
  name: 'predictivePestAnalysisPrompt',
  input: { schema: PredictivePestAnalysisInputSchema },
  output: { schema: PredictivePestAnalysisOutputSchema },
  prompt: `Eres un experto asistente agrícola de IA especializado en protección de cultivos en Hidalgo, México.

Analiza estos datos de sensores:
- Humedad: {{{humidity}}}%
- Temperatura: {{{temperature}}}°C
- Punto de Rocío: {{{dewPoint}}}°C
- Evapotranspiración: {{{evapotranspiration}}} mm/día

Proporciona:
1. Idoneidad de Plagas: Riesgo general y resumen.
2. Plagas Potenciales: Nombres, riesgos y descripciones.
3. Recomendaciones: Incluye SIEMPRE al menos un "remedio_casero" tradicional (uso de ajo, jabón potásico, nim, etc.) además de medidas técnicas.
4. YouTube: Para cada recomendación, genera un "youtubeSearchQuery" muy preciso que el usuario pueda usar para buscar videos de ayuda.

Responde siempre en español.`,
});

const predictivePestAnalysisFlow = ai.defineFlow(
  {
    name: 'predictivePestAnalysisFlow',
    inputSchema: PredictivePestAnalysisInputSchema,
    outputSchema: PredictivePestAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await predictivePestAnalysisPrompt(input);
    return output!;
  }
);
