
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Leaf, Shield, Users, ChartColumn, ArrowRight, Store } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-primary/5">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <Badge className="bg-accent/20 text-accent-foreground mb-4 font-semibold px-4 py-1">
              Orgullosamente de Hidalgo
            </Badge>
            <h1 className="font-headline text-5xl md:text-6xl font-bold leading-tight text-primary mb-6">
              El futuro de tu campo es <span className="text-accent">Inteligente</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-xl">
              AgroTech Hidalgo conecta tus cultivos con tecnología de vanguardia e IA para maximizar la productividad y proteger tus fincas.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white px-8">
                <Link href="/dashboard">Ir al Dashboard <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/community">Explorar Comunidad</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/hidalgo-farm/800/600" 
              alt="Campo de Hidalgo" 
              fill 
              className="object-cover"
              data-ai-hint="farm field"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Soluciones Profesionales para el Agricultor</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Herramientas diseñadas específicamente para los desafíos del campo mexicano.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<ChartColumn className="h-8 w-8 text-primary" />}
              title="Sensores en Tiempo Real"
              description="Monitoreo constante de humedad, temperatura y evapotranspiración."
            />
            <FeatureCard 
              icon={<Shield className="h-8 w-8 text-primary" />}
              title="Predicción con IA"
              description="Detección temprana de plagas y recomendaciones técnicas precisas."
            />
            <FeatureCard 
              icon={<Users className="h-8 w-8 text-primary" />}
              title="Bolsa de Trabajo"
              description="Conectamos a agricultores con ayudantes calificados de la zona."
            />
            <FeatureCard 
              icon={<Store className="h-8 w-8 text-primary" />}
              title="Marketplace"
              description="Compra y vende insumos agrícolas sin intermediarios innecesarios."
            />
          </div>
        </div>
      </section>

      {/* Stats / Proof */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-5xl font-bold font-headline mb-2">+500</div>
            <div className="text-primary-foreground/70">Agricultores Conectados</div>
          </div>
          <div>
            <div className="text-5xl font-bold font-headline mb-2">10k+</div>
            <div className="text-primary-foreground/70">Hectáreas Monitoreadas</div>
          </div>
          <div>
            <div className="text-5xl font-bold font-headline mb-2">95%</div>
            <div className="text-primary-foreground/70">Efectividad en Predicciones</div>
          </div>
        </div>
      </section>

      <footer className="bg-muted py-12 border-t">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline font-bold text-xl">AgroTech Hidalgo</span>
          </div>
          <p className="text-muted-foreground mb-6">Impulsando el campo de Hidalgo con tecnología e IA.</p>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AgroTech Hidalgo. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl border bg-white hover:border-primary/50 transition-all hover:shadow-lg">
      <div className="mb-4">{icon}</div>
      <h3 className="font-headline text-lg font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={cn("inline-block rounded-full px-3 py-1 text-xs font-medium", className)}>
      {children}
    </span>
  );
}
