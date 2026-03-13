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
  Activity, 
  Clock,
  Sun,
  Zap,
  Waves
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

    // Referencia al nodo '/sensores' en Realtime Database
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
      console.error("Error leyendo sensores:", error);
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

  // Mapeo exhaustivo para mostrar TODOS los datos posibles, detectando múltiples variantes de nombres de campos
  const sensorConfigs = [
    {
      title: "Humedad Aire",
      value: sensorData.humedad ?? sensorData.humidity ?? sensorData.h ?? sensorData.H,
      unit: "%",
      status: (sensorData.humedad ?? 0) > 80 ? "Alta" : "Normal",
      icon: Droplets,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "Temperatura",
      value: sensorData.temperatura ?? sensorData.temperature ?? sensorData.t ?? sensorData.T,
      unit: "°C",
      status: (sensorData.temperatura ?? 0) > 32 ? "Elevada" : "Óptima",
      icon: Thermometer,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      title: "Humedad Suelo",
      value: sensorData.humedad_suelo ?? sensorData.soil_moisture ?? sensorData.hs ?? sensorData.HS ?? sensorData.soil,
      unit: "%",
      status: (sensorData.humedad_suelo ?? 0) < 30 ? "Baja" : "Adecuada",
      icon: Waves,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Luz Solar",
      value: sensorData.luz ?? sensorData.light ?? sensorData.lux ?? sensorData.L,
      unit: " lux",
      status: "Monitoreando",
      icon: Sun,
      color: "text-yellow-500",
      bg: "bg-yellow-50",
    },
    {
      title: "Presión",
      value: sensorData.presion ?? sensorData.pressure ?? sensorData.p ?? sensorData.P,
      unit: " hPa",
      status: "Estable",
      icon: Gauge,
      color: "text-slate-500",
      bg: "bg-slate-50",
    },
    {
      title: "Evapotranspiración",
      value: sensorData.evapotranspiracion ?? sensorData.evapotranspiration ?? sensorData.et ?? sensorData.ET,
      unit: " mm",
      status: "Calculado",
      icon: Wind,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Punto de Rocío",
      value: sensorData.punto_rocio ?? sensorData.dewPoint ?? sensorData.dp ?? sensorData.DP,
      unit: "°C",
      status: "Ambiental",
      icon: CloudRain,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      title: "Energía / Batería",
      value: sensorData.bateria ?? sensorData.battery ?? sensorData.v ?? sensorData.V ?? sensorData.bat,
      unit: (sensorData.battery !== undefined || sensorData.bateria !== undefined) ? "%" : "V",
      status: "Activo",
      icon: Zap,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
    }
  ];

  // Filtramos solo los que tienen datos reales
  const activeSensors = sensorConfigs.filter(s => s.value !== undefined && s.value !== null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-white/50 w-fit px-3 py-1 rounded-full border shadow-sm">
          <Clock className="h-3 w-3" />
          Actualizado: <span className="font-bold text-primary">{lastUpdate || "Recibiendo..."}</span>
        </div>
        <div className="text-[10px] font-bold text-primary/60 uppercase tracking-widest">
          {activeSensors.length} Sensores Activos
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {activeSensors.length > 0 ? (
          activeSensors.map((sensor) => (
            <Card key={sensor.title} className="overflow-hidden border-none shadow-sm bg-white hover:shadow-md transition-all group">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground group-hover:text-primary transition-colors">
                  {sensor.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${sensor.bg} transition-transform group-hover:scale-110`}>
                  <sensor.icon className={`h-4 w-4 ${sensor.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">
                  {sensor.value}{sensor.unit}
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Estado: <span className="font-bold text-primary">{sensor.status}</span>
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full py-8 text-center text-muted-foreground text-sm">
            No se encontraron claves de sensores conocidas en tus datos actuales.
          </div>
        )}
      </div>
    </div>
  );
}
