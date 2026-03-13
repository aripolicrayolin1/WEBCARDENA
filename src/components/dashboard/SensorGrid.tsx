
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Thermometer, CloudRain, Wind } from "lucide-react";

const sensors = [
  {
    title: "Humedad",
    value: "68%",
    status: "Normal",
    icon: Droplets,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "Temperatura",
    value: "24.5°C",
    status: "Óptimo",
    icon: Thermometer,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Punto de Rocío",
    value: "18.2°C",
    status: "Estable",
    icon: CloudRain,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    title: "Evapotranspiración",
    value: "4.2 mm/día",
    status: "Baja",
    icon: Wind,
    color: "text-green-500",
    bg: "bg-green-50",
  },
];

export function SensorGrid() {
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
