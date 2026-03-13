
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Search, Plus, Clock, DollarSign } from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Ayudante de Cosecha (Maíz)",
    location: "Zempoala, Hidalgo",
    pay: "$250 MXN / Día",
    farm: "Finca Las Glorias",
    type: "Temporal",
    posted: "Hace 2 días",
    description: "Se busca personal para apoyo en cosecha de maíz de temporada. Trabajo físico, incluye comida."
  },
  {
    id: 2,
    title: "Operador de Tractor Certificado",
    location: "Pachuca (Alrededores)",
    pay: "$3,500 MXN / Semanal",
    farm: "Rancho El Grande",
    type: "Tiempo Completo",
    posted: "Hace 1 día",
    description: "Requerimos operador con experiencia en mantenimiento básico de maquinaria agrícola."
  },
  {
    id: 3,
    title: "Técnico en Sistemas de Riego",
    location: "Mineral del Chico",
    pay: "A convenir",
    farm: "Vivero Sustentable",
    type: "Especializado",
    posted: "Hace 5 horas",
    description: "Instalación y mantenimiento de sistemas de riego por goteo automatizados."
  },
  {
    id: 4,
    title: "Cuidador de Ganado Ovino",
    location: "Actopan, Hidalgo",
    pay: "$1,800 MXN / Semanal",
    farm: "El Porvenir",
    type: "Permanente",
    posted: "Hace 3 días",
    description: "Cuidado y alimentación de borregos. Ofrecemos vivienda básica en la finca."
  }
];

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Bolsa de Trabajo Agrícola</h1>
            <p className="text-muted-foreground text-lg">Encuentra oportunidades en el campo de Hidalgo.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> Publicar Vacante
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filtros */}
          <aside className="w-full lg:w-64 space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider">Búsqueda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Puesto o finca..." 
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-md border focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Tipo de Empleo</label>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white">Temporal</Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white">Fijo</Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white">Urgente</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Lista de Empleos */}
          <div className="flex-1 space-y-4">
            {jobs.map((job) => (
              <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h2 className="text-xl font-bold font-headline group-hover:text-primary transition-colors">{job.title}</h2>
                        <p className="text-primary font-medium text-sm">{job.farm}</p>
                      </div>
                      <Badge className="bg-accent/10 text-accent-foreground border-accent/20">{job.type}</Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" /> {job.pay}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {job.posted}
                      </span>
                    </div>
                  </div>
                  <div className="bg-muted/30 md:w-48 flex items-center justify-center p-6 border-t md:border-t-0 md:border-l">
                    <Button className="w-full font-bold">Postularme</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
