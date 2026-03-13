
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
      // Mapeo exacto basado en los nombres específicos que me enviaste
      const input = {
        humidity: Number(sensorData["Hum. Aire"] || 0),
        temperature: Number(sensorData.Temperatura || 0),
        dewPoint: Number(sensorData["Punto Rocío"] || 0),
        evapotranspiration: Number(sensorData["Evapotranspiración"] || 0)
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
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border-2 border-dashed border-primary/20 shadow-sm">
          <Sparkles className="h-12 w-12 text-primary/40 mb-4" />
          <h3 className="font-headline text-xl font-bold mb-2">Análisis Predictivo de Plagas</h3>
          <p className="text-muted-foreground text-center max-w-md mb-8">
            Utiliza la Inteligencia Artificial de Gemini para analizar tus datos reales de 
            <span className="font-bold text-primary"> Hum. Aire, Temperatura y Punto Rocío</span>.
          </p>
          
          {!sensorData ? (
            <div className="flex items-center gap-2 text-amber-600 text-sm mb-4 animate-pulse">
              <AlertCircle className="h-4 w-4" /> Conectando con los sensores de tu finca en Hidalgo...
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <div className="flex flex-wrap justify-center gap-4">
                <BadgeInfo label="Hum. Aire" value={sensorData["Hum. Aire"] || "0"} unit="%" />
                <BadgeInfo label="Temperatura" value={sensorData.Temperatura || "0"} unit="°C" />
                <BadgeInfo label="Punto Rocío" value={sensorData["Punto Rocío"] || "0"} unit="°C" />
              </div>
              <Button 
                onClick={handleAnalysis} 
                disabled={loading}
                className="bg-primary hover:bg-primary/90 min-w-[240px] h-12 text-lg shadow-xl transition-all hover:scale-105"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Consultando Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Ejecutar Análisis IA
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      )}

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center bg-primary/5 p-4 rounded-lg border border-primary/10">
            <div>
              <h2 className="font-headline text-xl font-bold text-primary">Diagnóstico de Cultivos IA</h2>
              <p className="text-xs text-muted-foreground">Análisis basado en tus sensores en tiempo real</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setResult(null)}>Realizar nuevo escaneo</Button>
          </div>
          <PestAnalysisResult data={result} />
        </div>
      )}
    </div>
  );
}

function BadgeInfo({ label, value, unit }: { label: string, value: any, unit: string }) {
  return (
    <div className="bg-white px-4 py-2 rounded-full text-xs flex items-center gap-2 border shadow-sm">
      <span className="font-medium text-muted-foreground">{label}:</span>
      <span className="font-bold text-primary text-sm">{value}{unit}</span>
    </div>
  );
}
