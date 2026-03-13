
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { analyzePestRisk, type PredictivePestAnalysisOutput } from '@/ai/flows/predictive-pest-analysis';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { PestAnalysisResult } from './PestAnalysisResult';
import { useDatabase } from "@/firebase";
import { ref, onValue } from "firebase/database";

export function PestAnalysisTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictivePestAnalysisOutput | null>(null);
  const [sensorData, setSensorData] = useState<any>(null);
  const database = useDatabase();

  // Escuchar los datos reales de los sensores para que la IA los use
  useEffect(() => {
    if (!database) return;

    const sensorsRef = ref(database, "sensores");

    const unsubscribe = onValue(sensorsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setSensorData(data);
      }
    });

    return () => unsubscribe();
  }, [database]);

  const handleAnalysis = async () => {
    if (!sensorData) return;
    
    setLoading(true);
    try {
      // Mapeo flexible para detectar los nombres de campos que envíe tu otra app (H, T, humedad, temperatura, etc.)
      const input = {
        humidity: Number(sensorData.humedad || sensorData.humidity || sensorData.H || sensorData.hum || 0),
        temperature: Number(sensorData.temperatura || sensorData.temperature || sensorData.T || sensorData.temp || 0),
        dewPoint: Number(sensorData.punto_rocio || sensorData.dew_point || sensorData.rocio || sensorData.dew || 0),
        evapotranspiration: Number(sensorData.evapotranspiracion || sensorData.evapotranspiration || sensorData.evapo || 0)
      };
      
      const response = await analyzePestRisk(input);
      setResult(response);
    } catch (error) {
      console.error("Error al analizar plagas con IA:", error);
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
            Utilice nuestra Inteligencia Artificial impulsada por Gemini para analizar los datos **reales** de sus sensores en tiempo real.
          </p>
          
          {!sensorData ? (
            <div className="flex items-center gap-2 text-amber-600 text-sm mb-4 animate-pulse">
              <AlertCircle className="h-4 w-4" /> Esperando conexión con sensores en tiempo real...
            </div>
          ) : (
            <Button 
              onClick={handleAnalysis} 
              disabled={loading}
              className="bg-primary hover:bg-primary/90 min-w-[200px]"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analizando Datos del Campo...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ejecutar Análisis IA Real
                </>
              )}
            </Button>
          )}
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
