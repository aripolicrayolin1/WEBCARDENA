
import { Navbar } from "@/components/layout/Navbar";
import { SensorGrid } from "@/components/dashboard/SensorGrid";
import { PestAnalysisTool } from "@/components/dashboard/PestAnalysisTool";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Bell } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Panel de Control</h1>
            <div className="flex items-center gap-4 mt-2 text-muted-foreground text-sm">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Rancho San José, Pachuca</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Hoy, {new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full border bg-white relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-bold font-headline mb-4">Estado Actual de Sensores</h2>
          <SensorGrid />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PestAnalysisTool />
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Resumen de Cultivos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm font-medium">Maíz (Parcela A)</span>
                  <span className="text-xs font-bold text-green-600">85% Maduro</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm font-medium">Frijol (Parcela B)</span>
                  <span className="text-xs font-bold text-yellow-600">Crecimiento</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm font-medium">Cebada (Parcela C)</span>
                  <span className="text-xs font-bold text-blue-600">Siembra</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Próximas Tareas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-3">
                  <div className="h-10 w-1 bg-accent rounded-full shrink-0"></div>
                  <div>
                    <p className="text-sm font-bold">Fertilización</p>
                    <p className="text-xs text-muted-foreground">Mañana - 7:00 AM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-10 w-1 bg-primary rounded-full shrink-0"></div>
                  <div>
                    <p className="text-sm font-bold">Revisión de Riego</p>
                    <p className="text-xs text-muted-foreground">Sábado - 10:00 AM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
