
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
import { Loader2, ArrowLeft, Briefcase } from "lucide-react";
import Link from "next/link";

export default function NewJob() {
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    compensation: "",
    contactInfo: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    setLoading(true);
    try {
      await addDoc(collection(firestore, "job_postings"), {
        ...formData,
        posterId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        requiredSkills: []
      });
      router.push("/jobs");
    } catch (error) {
      console.error("Error al publicar empleo:", error);
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="text-center p-8 max-w-md">
          <p className="mb-4">Debes iniciar sesión para publicar una vacante.</p>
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
          <Link href="/jobs"><ArrowLeft className="mr-2 h-4 w-4" /> Volver a la Bolsa</Link>
        </Button>

        <Card className="max-w-2xl mx-auto border-none shadow-xl">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Nueva Vacante</CardTitle>
            </div>
            <CardDescription>
              Encuentra ayuda para tu finca o proyecto agrícola en la región.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Nombre del Puesto</Label>
                <Input 
                  id="title" 
                  required 
                  placeholder="Ej: Ayudante de Cosecha / Especialista en Riego" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación (Municipio/Localidad)</Label>
                  <Input 
                    id="location" 
                    required 
                    placeholder="Ej: Tulancingo, Hgo." 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="compensation">Pago / Compensación</Label>
                  <Input 
                    id="compensation" 
                    required 
                    placeholder="Ej: $300 por jornada" 
                    value={formData.compensation}
                    onChange={(e) => setFormData({...formData, compensation: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción de Tareas</Label>
                <Textarea 
                  id="description" 
                  required 
                  className="min-h-[120px]"
                  placeholder="Describe las responsabilidades, horario y requisitos..." 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contacto para Postulantes</Label>
                <Input 
                  id="contact" 
                  required 
                  placeholder="WhatsApp o número telefónico" 
                  value={formData.contactInfo}
                  onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full bg-primary h-12 text-lg" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Publicar Vacante"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
