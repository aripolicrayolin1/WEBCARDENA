'use server';
/**
 * @fileOverview A predictive pest analysis AI agent.
 *
 * - analyzePestRisk - A function that handles the predictive pest analysis process.
 * - PredictivePestAnalysisInput - The input type for the analyzePestRisk function.
 * - PredictivePestAnalysisOutput - The return type for the analyzePestRisk function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictivePestAnalysisInputSchema = z.object({
  humidity: z.number().describe('Current humidity level in percentage (0-100).'),
  temperature: z.number().describe('Current temperature in Celsius.'),
  dewPoint: z.number().describe('Current dew point in Celsius.'),
  evapotranspiration: z.number().describe('Current evapotranspiration rate in mm/day.'),
});
export type PredictivePestAnalysisInput = z.infer<typeof PredictivePestAnalysisInputSchema>;

const PestTypeSchema = z.object({
  name: z.string().describe('The common name of the potential pest (e.g., "Aphids", "Spider Mites").'),
  riskLevel: z.enum(['low', 'medium', 'high']).describe('The risk level for this specific pest.'),
  description: z.string().describe('A brief description of the pest and why it might appear under current conditions.'),
});

const RecommendationSchema = z.object({
  type: z.enum(['insecticide', 'land_treatment', 'preventative']).describe('The type of recommendation (insecticide, land_treatment, or preventative).'),
  details: z.string().describe('Detailed technical recommendation (e.g., specific insecticide name, application method, land treatment technique).'),
  rationale: z.string().describe('The reason for this recommendation based on sensor data and potential pests.'),
});

const PredictivePestAnalysisOutputSchema = z.object({
  pestSuitability: z.object({
    isSuitable: z.boolean().describe('True if the environment is currently suitable for pest development, false otherwise.'),
    overallRisk: z.enum(['low', 'medium', 'high', 'very_high']).describe('Overall risk assessment of pest infestation based on current conditions.'),
    summary: z.string().describe('A summary explaining the current pest suitability.'),
  }),
  potentialPests: z.array(PestTypeSchema).describe('An array of potential pest types that could appear under the current conditions.'),
  recommendations: z.array(RecommendationSchema).describe('Technical recommendations for insecticides and land treatments.'),
});
export type PredictivePestAnalysisOutput = z.infer<typeof PredictivePestAnalysisOutputSchema>;

export async function analyzePestRisk(input: PredictivePestAnalysisInput): Promise<PredictivePestAnalysisOutput> {
  return predictivePestAnalysisFlow(input);
}

const predictivePestAnalysisPrompt = ai.definePrompt({
  name: 'predictivePestAnalysisPrompt',
  input: { schema: PredictivePestAnalysisInputSchema },
  output: { schema: PredictivePestAnalysisOutputSchema },
  prompt: `You are an expert agricultural AI assistant specialized in pest prediction and crop protection. Your task is to analyze sensor data and provide detailed insights and recommendations to farmers.

Analyze the following sensor data to determine pest suitability, identify potential pest types, and provide technical recommendations for insecticides and land treatment.

Sensor Data:
- Humidity: {{{humidity}}}%
- Temperature: {{{temperature}}}°C
- Dew Point: {{{dewPoint}}}°C
- Evapotranspiration: {{{evapotranspiration}}} mm/day

Based on this data, provide the following:
1.  **Pest Suitability**: Determine if the environment is currently suitable for pest development. Provide an overall risk level (low, medium, high, very_high) and a summary.
2.  **Potential Pests**: Identify specific types of pests that are likely to thrive or appear under these conditions. For each pest, provide its common name, a risk level (low, medium, high), and a brief description.
3.  **Recommendations**: Offer concrete, technical recommendations including specific insecticides (if applicable) and land treatment methods. For each recommendation, state its type (insecticide, land_treatment, preventative), detailed instructions, and its rationale.

Consider common agricultural pests in Hidalgo, Mexico, for your analysis and recommendations.`,
});

const predictivePestAnalysisFlow = ai.defineFlow(
  {
    name: 'predictivePestAnalysisFlow',
    inputSchema: PredictivePestAnalysisInputSchema,
    outputSchema: PredictivePestAnalysisOutputSchema,
    model: 'googleai/gemini-1.5-flash',
  },
  async (input) => {
    const { output } = await predictivePestAnalysisPrompt(input);
    return output!;
  }
);
