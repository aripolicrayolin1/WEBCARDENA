
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Map, Maximize2, Layers } from "lucide-react";
import Image from "next/image";

const farms = [
  {
    id: 1,
    name: "Rancho San José",
    location: "Atotonilco el Grande",
    size: "15 Hectáreas",
    type: "Maíz y Trigo",
    image: "https://picsum.photos/seed/farmA/400/250"
  },
  {
    id: 2,
    name: "Parcela Los Olivos",
    location: "Tulancingo",
    size: "5 Hectáreas",
    type: "Hortalizas",
    image: "https://picsum.photos/seed/farmB/400/250"
  },
  {
    id: 3,
    name: "Tierras El Porvenir",
    location: "Actopan",
    size: "22 Hectáreas",
    type: "Alfalfa",
    image: "https://picsum.photos/seed/farmC/400/250"
  }
];

export default function Farms() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Mis Fincas</h1>
            <p className="text-muted-foreground">Gestione sus parcelas y terrenos registrados.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> Registrar Nueva Finca
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {farms.map((farm) => (
            <Card key={farm.id} className="overflow-hidden hover:shadow-xl transition-all border-none group">
              <div className="relative h-48">
                <Image 
                  src={farm.image} 
                  alt={farm.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint="farm land"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {farm.size}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl">{farm.name}</CardTitle>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Map className="h-3 w-3" /> {farm.location}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Tipo de Cultivo</span>
                    <span className="text-sm font-medium">{farm.type}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" className="flex-1" size="sm">
                  <Layers className="mr-2 h-4 w-4" /> Parcelas
                </Button>
                <Button variant="default" className="flex-1" size="sm">
                  <Maximize2 className="mr-2 h-4 w-4" /> Detalles
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
