
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Droplets, 
  Thermometer, 
  CloudRain, 
  Wind, 
  AlertCircle, 
  Gauge, 
  Clock,
  Sun,
  Zap,
  Waves,
  Activity
} from "lucide-react";
import { useDatabase } from "@/firebase";
import { ref, onValue } from "firebase/database";

export function SensorGrid() {
  const database = useDatabase();
  const [sensorData, setSensorData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  useEffect(() => {
    if (!database) return;

    const sensorsRef = ref(database, "sensores");

    const unsubscribe = onValue(sensorsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setSensorData(data);
        setLastUpdate(new Date().toLocaleTimeString('es-MX', { 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit' 
        }));
      }
      setLoading(false);
    }, (error) => {
      setLoading(false);
    });

    return () => unsubscribe();
  }, [database]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (!sensorData) {
    return (
      <Card className="border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center p-12 text-muted-foreground">
          <AlertCircle className="mb-2 h-8 w-8 text-primary/40" />
          <p className="font-medium text-center">Esperando datos de los sensores...</p>
          <p className="text-xs mt-1 text-center">Asegúrate de que tu otra app esté enviando datos al nodo /sensores.</p>
        </CardContent>
      </Card>
    );
  }

  // Mapeo dinámico para mostrar TODO lo que venga en el objeto
  const getIcon = (key: string) => {
    const k = key.toLowerCase();
    if (k.includes('temp')) return { icon: Thermometer, color: "text-orange-500", bg: "bg-orange-50" };
    if (k.includes('hum') && !k.includes('suelo')) return { icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" };
    if (k.includes('suelo') || k.includes('soil')) return { icon: Waves, color: "text-emerald-600", bg: "bg-emerald-50" };
    if (k.includes('luz') || k.includes('lux') || k.includes('light')) return { icon: Sun, color: "text-yellow-500", bg: "bg-yellow-50" };
    if (k.includes('pres') || k.includes('bar')) return { icon: Gauge, color: "text-slate-500", bg: "bg-slate-50" };
    if (k.includes('bat') || k.includes('volt') || k.includes('v')) return { icon: Zap, color: "text-cyan-600", bg: "bg-cyan-50" };
    if (k.includes('viento') || k.includes('wind') || k.includes('evapo')) return { icon: Wind, color: "text-green-600", bg: "bg-green-50" };
    if (k.includes('rocio') || k.includes('dew')) return { icon: CloudRain, color: "text-purple-500", bg: "bg-purple-50" };
    return { icon: Activity, color: "text-primary", bg: "bg-primary/10" };
  };

  const sensorKeys = Object.keys(sensorData);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-white/50 w-fit px-3 py-1 rounded-full border shadow-sm">
          <Clock className="h-3 w-3" />
          Actualizado: <span className="font-bold text-primary">{lastUpdate || "Recibiendo..."}</span>
        </div>
        <div className="text-[10px] font-bold text-primary/60 uppercase tracking-widest">
          {sensorKeys.length} Datos Detectados
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sensorKeys.map((key) => {
          const config = getIcon(key);
          const value = sensorData[key];
          return (
            <Card key={key} className="overflow-hidden border-none shadow-sm bg-white hover:shadow-md transition-all group">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground group-hover:text-primary transition-colors">
                  {key.replace('_', ' ')}
                </CardTitle>
                <div className={`p-2 rounded-full ${config.bg} transition-transform group-hover:scale-110`}>
                  <config.icon className={`h-4 w-4 ${config.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">
                  {value}
                  <span className="text-xs ml-1 text-muted-foreground">
                    {key.toLowerCase().includes('temp') ? '°C' : key.toLowerCase().includes('hum') ? '%' : ''}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
