"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Thermometer, CloudRain, Wind, AlertCircle } from "lucide-react";
import { useDatabase } from "@/firebase";
import { ref, onValue } from "firebase/database";

export function SensorGrid() {
  const database = useDatabase();
  const [sensorData, setSensorData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!database) return;

    // Referencia al nodo '/sensores' que vimos en tu captura
    const sensorsRef = ref(database, "sensores");

    const unsubscribe = onValue(sensorsRef, (snapshot) => {
      const data = snapshot.val();
      setSensorData(data);
      setLoading(false);
    }, (error) => {
      console.error("Error leyendo Realtime Database:", error);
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

  // Si no hay datos, mostramos un aviso
  if (!sensorData) {
    return (
      <Card className="border-dashed border-2">
        <CardContent className="flex items-center justify-center p-6 text-muted-foreground">
          <AlertCircle className="mr-2 h-4 w-4" />
          No se encontraron datos en el nodo /sensores
        </CardContent>
      </Card>
    );
  }

  // Mapeamos los datos de RTDB a nuestra interfaz
  // Asumiendo que las llaves coinciden con lo que envía tu otra app
  const sensors = [
    {
      title: "Humedad",
      value: `${sensorData.humedad || sensorData.humidity || "--"}%`,
      status: (sensorData.humedad || 0) > 80 ? "Alta" : "Normal",
      icon: Droplets,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "Temperatura",
      value: `${sensorData.temperatura || sensorData.temperature || "--"}°C`,
      status: (sensorData.temperatura || 0) > 30 ? "Alta" : "Óptimo",
      icon: Thermometer,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      title: "Punto de Rocío",
      value: `${sensorData.punto_rocio || sensorData.dewPoint || "--"}°C`,
      status: "Estable",
      icon: CloudRain,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      title: "Evapotranspiración",
      value: `${sensorData.evapotranspiracion || sensorData.evapotranspiration || "--"} mm/día`,
      status: "Calculado",
      icon: Wind,
      color: "text-green-500",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {sensors.map((sensor) => (
        <Card key={sensor.title} className="overflow-hidden border-none shadow-sm bg-white hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {sensor.title}
            </CardTitle>
            <div className={`p-2 rounded-full ${sensor.bg}`}>
              <sensor.icon className={`h-4 w-4 ${sensor.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{sensor.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Estado: <span className="font-medium text-primary">{sensor.status}</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
