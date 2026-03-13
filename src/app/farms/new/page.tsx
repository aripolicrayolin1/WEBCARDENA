
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useFirestore, useUser } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Map } from "lucide-react";
import Link from "next/link";

export default function NewFarm() {
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    sizeHectares: "",
    cropType: "",
    description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    setLoading(true);
    try {
      const size = parseFloat(formData.sizeHectares);
      await addDoc(collection(firestore, "user_profiles", user.uid, "farms"), {
        ...formData,
        sizeHectares: isNaN(size) ? 0 : size,
        ownerId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      router.push("/farms");
    } catch (error) {
      console.error("Error al registrar finca:", error);
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="text-center p-8 max-w-md">
          <p className="mb-4">Debes iniciar sesión para registrar una finca.</p>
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
          <Link href="/farms"><ArrowLeft className="mr-2 h-4 w-4" /> Volver a Mis Fincas</Link>
        </Button>

        <Card className="max-w-2xl mx-auto border-none shadow-xl">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Map className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Registrar Nueva Finca</CardTitle>
            </div>
            <CardDescription>
              Añade una nueva parcela a tu sistema de monitoreo inteligente.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre de la Finca</Label>
                <Input 
                  id="name" 
                  required 
                  placeholder="Ej: Rancho Los Pinos" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación / Coordenadas</Label>
                  <Input 
                    id="location" 
                    required 
                    placeholder="Ej: Km 12 Carr. Pachuca-Actopan" 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Tamaño (Hectáreas)</Label>
                  <Input 
                    id="size" 
                    type="number"
                    step="0.1"
                    required 
                    placeholder="Ej: 5.5" 
                    value={formData.sizeHectares}
                    onChange={(e) => setFormData({...formData, sizeHectares: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cropType">Cultivo Principal</Label>
                <Input 
                  id="cropType" 
                  required 
                  placeholder="Ej: Maíz, Cebada, Maguey" 
                  value={formData.cropType}
                  onChange={(e) => setFormData({...formData, cropType: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción Adicional</Label>
                <Textarea 
                  id="description" 
                  className="min-h-[100px]"
                  placeholder="Detalles sobre el suelo, riego o historial..." 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full bg-primary h-12 text-lg" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Guardar Finca en el Proyecto"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
