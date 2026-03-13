
"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, ShieldCheck, Bug, Pill } from "lucide-react";
import type { PredictivePestAnalysisOutput } from "@/ai/flows/predictive-pest-analysis";

export function PestAnalysisResult({ data }: { data: PredictivePestAnalysisOutput }) {
  const riskColor = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-orange-100 text-orange-800",
    very_high: "bg-red-100 text-red-800",
  }[data.pestSuitability.overallRisk];

  return (
    <div className="space-y-6">
      <Card className="border-l-4 border-l-primary shadow-lg overflow-hidden">
        <CardHeader className="bg-primary/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline">Análisis de Riesgo con Gemini IA</CardTitle>
            </div>
            <Badge className={riskColor}>{data.pestSuitability.overallRisk.toUpperCase()}</Badge>
          </div>
          <CardDescription className="text-muted-foreground mt-2">
            {data.pestSuitability.summary}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2 text-primary">
                <Bug className="h-4 w-4" />
                Plagas Potenciales
              </h3>
              <div className="space-y-3">
                {data.potentialPests.map((pest, i) => (
                  <div key={i} className="p-3 bg-muted/30 rounded-lg border border-border/50">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium">{pest.name}</span>
                      <Badge variant="outline" className="text-[10px]">{pest.riskLevel}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{pest.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2 text-primary">
                <Pill className="h-4 w-4" />
                Recomendaciones Técnicas
              </h3>
              <div className="space-y-3">
                {data.recommendations.map((rec, i) => (
                  <div key={i} className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        {rec.type.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm font-medium mb-1">{rec.details}</p>
                    <p className="text-xs text-muted-foreground italic">Razón: {rec.rationale}</p>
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
