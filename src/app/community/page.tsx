
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Store, Briefcase, Plus, Search, MapPin, Tag, User, Loader2 } from "lucide-react";
import Image from "next/image";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import Link from "next/link";

export default function Community() {
  const firestore = useFirestore();
  const { user } = useUser();

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "marketplace_products"), orderBy("createdAt", "desc"), limit(12));
  }, [firestore]);

  const jobsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "job_postings"), orderBy("createdAt", "desc"), limit(10));
  }, [firestore]);

  const { data: products, isLoading: loadingProducts } = useCollection(productsQuery);
  const { data: jobs, isLoading: loadingJobs } = useCollection(jobsQuery);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline text-primary">Comunidad AgroTech</h1>
          <p className="text-muted-foreground">Conectado al proyecto compartido. Vea lo que otros agricultores publican.</p>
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
                placeholder="Buscar en el proyecto..." 
                className="w-full pl-10 pr-4 py-2 rounded-full border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <TabsContent value="marketplace">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-headline">Productos de la Red</h2>
              <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/login"><Plus className="mr-2 h-4 w-4" /> Publicar Producto</Link>
              </Button>
            </div>

            {loadingProducts ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Card key={product.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative h-40">
                      <Image 
                        src={product.imageUrl || `https://picsum.photos/seed/${product.id}/300/200`} 
                        alt={product.title} 
                        fill 
                        className="object-cover" 
                      />
                      <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground border-none">
                        {product.category}
                      </Badge>
                    </div>
                    <CardHeader className="p-4 pb-0">
                      <CardTitle className="text-base font-headline leading-tight">{product.title}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 line-clamp-1">
                        <Tag className="h-3 w-3" /> {product.price}
                      </p>
                    </CardHeader>
                    <CardContent className="p-4 pt-2">
                      <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full" variant="outline">Contactar Vendedor</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed">
                <p className="text-muted-foreground">No hay productos en el proyecto compartido todavía.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="jobs">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-headline">Vacantes Disponibles</h2>
              <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/login"><Plus className="mr-2 h-4 w-4" /> Publicar Vacante</Link>
              </Button>
            </div>

            {loadingJobs ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
            ) : jobs && jobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="font-headline text-lg">{job.title}</CardTitle>
                          <div className="flex items-center gap-1 text-sm text-primary font-medium mt-1">
                            <MapPin className="h-4 w-4" /> {job.location}
                          </div>
                        </div>
                        <Badge variant="secondary">{job.compensation}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.description}</p>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full bg-accent hover:bg-accent/80 text-accent-foreground font-bold">Postularme</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed">
                <p className="text-muted-foreground">No hay vacantes publicadas en el proyecto todavía.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
