
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Store, Briefcase, Plus, Search, MapPin, Tag, User } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Fertilizante Orgánico Premium",
    price: "$450 MXN",
    seller: "Insumos Hidalgo S.A.",
    image: "https://picsum.photos/seed/fertilizer/300/200",
    category: "Insumos"
  },
  {
    id: 2,
    name: "Semilla de Maíz Híbrido",
    price: "$1,200 MXN / Saco",
    seller: "Distribuidora del Campo",
    image: "https://picsum.photos/seed/seeds/300/200",
    category: "Semillas"
  },
  {
    id: 3,
    name: "Herramientas de Poda Manual",
    price: "$850 MXN",
    seller: "Ferretería Agrícola",
    image: "https://picsum.photos/seed/tools/300/200",
    category: "Herramientas"
  }
];

const jobs = [
  {
    id: 1,
    title: "Ayudante de Cosecha",
    location: "Zempoala, Hidalgo",
    pay: "$250 MXN / Día",
    farm: "Finca Las Glorias",
    tags: ["Temporal", "Urgente"]
  },
  {
    id: 2,
    title: "Operador de Tractor",
    location: "Pachuca (Alrededores)",
    pay: "$3,500 MXN / Semanal",
    farm: "Rancho El Grande",
    tags: ["Experiencia", "Tiempo Completo"]
  },
  {
    id: 3,
    title: "Técnico en Riego",
    location: "Mineral del Chico",
    pay: "A convenir",
    farm: "Vivero Sustentable",
    tags: ["Especializado"]
  }
];

export default function Community() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline text-primary">Comunidad AgroTech</h1>
          <p className="text-muted-foreground">Conéctese con otros agricultores, compre insumos o encuentre trabajo.</p>
        </div>

        <Tabs defaultValue="marketplace" className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <TabsList className="bg-white border">
              <TabsTrigger value="marketplace" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Store className="mr-2 h-4 w-4" /> Marketplace
              </TabsTrigger>
              <TabsTrigger value="jobs" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Briefcase className="mr-2 h-4 w-4" /> Bolsa de Trabajo
              </TabsTrigger>
            </TabsList>
            
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="w-full pl-10 pr-4 py-2 rounded-full border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <TabsContent value="marketplace">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-headline">Tiendas y Productos</h2>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" /> Publicar Producto
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative h-40">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                    <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground border-none">
                      {product.category}
                    </Badge>
                  </div>
                  <CardHeader className="p-4 pb-0">
                    <CardTitle className="text-base font-headline leading-tight">{product.name}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <User className="h-3 w-3" /> {product.seller}
                    </p>
                  </CardHeader>
                  <CardContent className="p-4 pt-2">
                    <p className="text-lg font-bold text-primary">{product.price}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full" variant="outline">Contactar</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="jobs">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-headline">Vacantes Disponibles</h2>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" /> Publicar Vacante
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="font-headline text-lg">{job.title}</CardTitle>
                        <p className="text-sm text-primary font-medium mt-1">{job.farm}</p>
                      </div>
                      <Badge variant="secondary">{job.pay}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4" /> {job.location}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px] uppercase font-bold tracking-wider">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-accent hover:bg-accent/80 text-accent-foreground font-bold">Postularme Ahora</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
