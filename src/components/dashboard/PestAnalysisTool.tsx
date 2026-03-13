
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
      // Mapeo exacto basado en los nombres que me enviaste desde tu base de datos Realtime
      const input = {
        // Buscamos "Hum. Aire" o variantes comunes de humedad
        humidity: Number(sensorData["Hum. Aire"] || sensorData["Humedad Aire"] || sensorData.humedad || sensorData.humidity || 0),
        // Buscamos "Temperatura" o variantes
        temperature: Number(sensorData.Temperatura || sensorData.temperatura || sensorData.temperature || 0),
        // Buscamos "Punto Rocío" o variantes
        dewPoint: Number(sensorData["Punto Rocío"] || sensorData["Punto Rocio"] || sensorData.punto_rocio || sensorData.dew_point || 0),
        // Buscamos "Evapotranspiración" o variantes
        evapotranspiration: Number(sensorData["Evapotranspiración"] || sensorData.Evapotranspiracion || sensorData.evapotranspiracion || sensorData.evapotranspiration || 0)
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
            Utilice la Inteligencia Artificial de Gemini para analizar los datos reales de sus sensores (**Hum. Aire, Temperatura, Punto Rocío y Evapotranspiración**).
          </p>
          
          {!sensorData ? (
            <div className="flex items-center gap-2 text-amber-600 text-sm mb-4 animate-pulse">
              <AlertCircle className="h-4 w-4" /> Conectando con los sensores de tu finca...
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-4 mb-4">
                <BadgeInfo label="Hum. Aire" value={sensorData["Hum. Aire"] || sensorData.humedad || "--"} unit="%" />
                <BadgeInfo label="Temp." value={sensorData.Temperatura || sensorData.temperatura || "--"} unit="°C" />
              </div>
              <Button 
                onClick={handleAnalysis} 
                disabled={loading}
                className="bg-primary hover:bg-primary/90 min-w-[200px] shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Consultando con Gemini IA...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analizar Riesgo de Plagas
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      )}

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-xl font-bold text-primary">Resultados del Análisis IA</h2>
            <Button variant="outline" size="sm" onClick={() => setResult(null)}>Nuevo Análisis</Button>
          </div>
          <PestAnalysisResult data={result} />
        </div>
      )}
    </div>
  );
}

function BadgeInfo({ label, value, unit }: { label: string, value: any, unit: string }) {
  return (
    <div className="bg-muted/50 px-3 py-1 rounded-full text-xs flex items-center gap-1 border">
      <span className="font-medium">{label}:</span>
      <span className="font-bold text-primary">{value}{unit}</span>
    </div>
  );
}
