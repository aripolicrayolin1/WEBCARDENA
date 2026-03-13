
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Search, Plus, Clock, Loader2, LogIn } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import Link from "next/link";

export default function JobsPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const jobsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, "job_postings"), orderBy("createdAt", "desc"));
  }, [firestore, user]);

  const { data: jobs, isLoading: isJobsLoading } = useCollection(jobsQuery);
  const isLoading = isUserLoading || isJobsLoading;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Bolsa de Trabajo Compartida</h1>
            <p className="text-muted-foreground text-lg">Oportunidades reales en el campo de Hidalgo.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90" asChild>
            <Link href="/jobs/new"><Plus className="mr-2 h-4 w-4" /> Publicar Vacante</Link>
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider">Filtros</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Buscar puesto..." 
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-md border focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1 space-y-4">
            {!user && !isUserLoading ? (
              <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-dashed">
                <Briefcase className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-bold font-headline mb-2">Inicia sesión para ver vacantes</h3>
                <p className="text-muted-foreground mb-6">Únete a la red para acceder a oportunidades laborales.</p>
                <Button asChild className="bg-primary">
                  <Link href="/login"><LogIn className="mr-2 h-4 w-4" /> Iniciar Sesión</Link>
                </Button>
              </div>
            ) : isLoading ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
            ) : jobs && jobs.length > 0 ? (
              jobs.map((job) => (
                <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                  <div className="flex flex-col md:flex-row">
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h2 className="text-xl font-bold font-headline group-hover:text-primary transition-colors">{job.title}</h2>
                          <p className="text-primary font-medium text-sm flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {job.location}
                          </p>
                        </div>
                        <Badge className="bg-accent/10 text-accent-foreground border-accent/20">
                          {job.compensation}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Actualizado recientemente
                        </span>
                      </div>
                    </div>
                    <div className="bg-muted/30 md:w-48 flex items-center justify-center p-6 border-t md:border-t-0 md:border-l">
                      <Button className="w-full font-bold">Ver Detalles</Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed">
                <p className="text-muted-foreground">No hay vacantes activas. ¡Sé el primero en publicar una!</p>
                <Button asChild variant="link" className="mt-2 text-primary">
                  <Link href="/jobs/new">Publicar Empleo</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
