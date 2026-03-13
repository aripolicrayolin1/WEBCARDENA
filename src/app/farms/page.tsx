
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Map, Maximize2, Layers, Loader2, MapPin } from "lucide-react";
import Image from "next/image";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query } from "firebase/firestore";
import Link from "next/link";

export default function Farms() {
  const firestore = useFirestore();
  const { user } = useUser();

  const farmsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, "user_profiles", user.uid, "farms"));
  }, [firestore, user]);

  const { data: farms, isLoading } = useCollection(farmsQuery);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Mis Fincas Sincronizadas</h1>
            <p className="text-muted-foreground">Gestiona tus parcelas conectadas al proyecto compartido.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90" asChild>
            <Link href="/farms/new"><Plus className="mr-2 h-4 w-4" /> Registrar Nueva Finca</Link>
          </Button>
        </div>

        {!user ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border">
            <p className="mb-4">Debes iniciar sesión para ver tus fincas.</p>
            <Button asChild><Link href="/login">Ir a Iniciar Sesión</Link></Button>
          </div>
        ) : isLoading ? (
          <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
        ) : farms && farms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {farms.map((farm) => (
              <Card key={farm.id} className="overflow-hidden hover:shadow-xl transition-all border-none group bg-white">
                <div className="relative h-48">
                  <Image 
                    src={`https://picsum.photos/seed/${farm.id}/400/250`} 
                    alt={farm.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="farm land"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    {farm.sizeHectares} Hectáreas
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{farm.name}</CardTitle>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {farm.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Tipo de Cultivo</span>
                      <span className="text-sm font-medium">{farm.cropType}</span>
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
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed">
            <p className="text-muted-foreground">No tienes fincas registradas aún.</p>
            <Button asChild variant="link" className="mt-2 text-primary">
              <Link href="/farms/new">Registra tu primera finca</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
