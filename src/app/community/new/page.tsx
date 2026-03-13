
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFirestore, useUser } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Store } from "lucide-react";
import Link from "next/link";

export default function NewProduct() {
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "Semillas",
    contactInfo: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    setLoading(true);
    try {
      await addDoc(collection(firestore, "marketplace_products"), {
        ...formData,
        sellerId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        imageUrl: `https://picsum.photos/seed/${Math.random()}/600/400`
      });
      router.push("/community");
    } catch (error) {
      console.error("Error al publicar:", error);
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="text-center p-8 max-w-md">
          <p className="mb-4">Debes iniciar sesión para publicar en el Marketplace.</p>
          <Button asChild><Link href="/login">Ir a Iniciar Sesión</Link></Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/community"><ArrowLeft className="mr-2 h-4 w-4" /> Volver al Mercado</Link>
        </Button>

        <Card className="max-w-2xl mx-auto border-none shadow-xl">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Nuevo Producto</CardTitle>
            </div>
            <CardDescription>
              Publica herramientas, semillas o insumos para otros agricultores de Hidalgo.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Título del Producto</Label>
                <Input 
                  id="title" 
                  required 
                  placeholder="Ej: Semillas de Maíz Híbrido" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(v) => setFormData({...formData, category: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Semillas">Semillas</SelectItem>
                      <SelectItem value="Fertilizantes">Fertilizantes</SelectItem>
                      <SelectItem value="Herramientas">Herramientas</SelectItem>
                      <SelectItem value="Maquinaria">Maquinaria</SelectItem>
                      <SelectItem value="Producción">Producción Local</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Precio / Términos</Label>
                  <Input 
                    id="price" 
                    required 
                    placeholder="Ej: $500 MXN o Negociable" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción Detallada</Label>
                <Textarea 
                  id="description" 
                  required 
                  className="min-h-[120px]"
                  placeholder="Describe el estado del producto, cantidad disponible, etc." 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Información de Contacto</Label>
                <Input 
                  id="contact" 
                  required 
                  placeholder="Teléfono o WhatsApp para interesados" 
                  value={formData.contactInfo}
                  onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full bg-primary h-12 text-lg" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Publicar en AgroTech Hidalgo"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
