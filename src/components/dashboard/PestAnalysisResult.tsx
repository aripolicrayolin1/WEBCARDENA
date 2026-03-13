"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Bug, Pill, Youtube, Home } from "lucide-react";
import type { PredictivePestAnalysisOutput } from "@/ai/flows/predictive-pest-analysis";

export function PestAnalysisResult({ data }: { data: PredictivePestAnalysisOutput }) {
  const riskColor = {
    bajo: "bg-green-100 text-green-800",
    medio: "bg-yellow-100 text-yellow-800",
    alto: "bg-orange-100 text-orange-800",
    muy_alto: "bg-red-100 text-red-800",
  }[data.pestSuitability.overallRisk];

  const handleYoutubeSearch = (query: string) => {
    const encodedQuery = encodeURIComponent(query);
    window.open(`https://www.youtube.com/results?search_query=${encodedQuery}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <Card className="border-l-4 border-l-primary shadow-lg overflow-hidden">
        <CardHeader className="bg-primary/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline">Diagnóstico con IA Gemini</CardTitle>
            </div>
            <Badge className={riskColor}>{data.pestSuitability.overallRisk.toUpperCase()}</Badge>
          </div>
          <CardDescription className="text-muted-foreground mt-2">
            {data.pestSuitability.summary}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Columna de Plagas */}
            <div className="space-y-4">
              <h3 className="font-bold flex items-center gap-2 text-primary text-lg">
                <Bug className="h-5 w-5" />
                Amenazas Detectadas
              </h3>
              <div className="space-y-3">
                {data.potentialPests.map((pest, i) => (
                  <div key={i} className="p-4 bg-muted/30 rounded-xl border border-border/50">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sm">{pest.name}</span>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold">Riesgo {pest.riskLevel}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{pest.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna de Recomendaciones y YouTube */}
            <div className="space-y-4">
              <h3 className="font-bold flex items-center gap-2 text-primary text-lg">
                <Home className="h-5 w-5" />
                Soluciones y Remedios
              </h3>
              <div className="space-y-4">
                {data.recommendations.map((rec, i) => (
                  <div key={i} className="p-4 bg-accent/5 rounded-xl border border-accent/20 hover:bg-accent/10 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className="bg-primary/20 text-primary border-none text-[10px] font-bold uppercase">
                        {rec.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-sm font-bold mb-1">{rec.details}</p>
                    {rec.homeRemedy && (
                      <div className="bg-white/60 p-2 rounded-md mt-2 mb-2">
                        <p className="text-xs text-primary font-medium italic">Remedio Tradicional: {rec.homeRemedy}</p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mb-3">{rec.rationale}</p>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full text-xs gap-2 border-red-200 hover:bg-red-50 hover:text-red-600"
                      onClick={() => handleYoutubeSearch(rec.youtubeSearchQuery)}
                    >
                      <Youtube className="h-4 w-4" />
                      Ver video tutorial
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
