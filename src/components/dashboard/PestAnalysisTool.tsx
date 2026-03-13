
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { analyzePestRisk, type PredictivePestAnalysisOutput } from '@/ai/flows/predictive-pest-analysis';
import { Sparkles, Loader2 } from 'lucide-react';
import { PestAnalysisResult } from './PestAnalysisResult';

export function PestAnalysisTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictivePestAnalysisOutput | null>(null);

  const handleAnalysis = async () => {
    setLoading(true);
    try {
      // Current sensor mock data
      const input = {
        humidity: 68,
        temperature: 24.5,
        dewPoint: 18.2,
        evapotranspiration: 4.2
      };
      const response = await analyzePestRisk(input);
      setResult(response);
    } catch (error) {
      console.error("Error analyzing pests:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8">
      {!result && (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border-2 border-dashed border-primary/20">
          <Sparkles className="h-12 w-12 text-primary/40 mb-4" />
          <h3 className="font-headline text-lg font-semibold mb-2">Análisis Predictivo de Plagas</h3>
          <p className="text-muted-foreground text-center max-w-md mb-6">
            Utilice nuestra Inteligencia Artificial impulsada por Gemini para analizar los datos de sus sensores y predecir posibles infestaciones.
          </p>
          <Button 
            onClick={handleAnalysis} 
            disabled={loading}
            className="bg-primary hover:bg-primary/90 min-w-[200px]"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analizando Datos...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Ejecutar Análisis IA
              </>
            )}
          </Button>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-xl font-bold text-primary">Resultados del Análisis</h2>
            <Button variant="outline" size="sm" onClick={() => setResult(null)}>Reiniciar</Button>
          </div>
          <PestAnalysisResult data={result} />
        </div>
      )}
    </div>
  );
}
