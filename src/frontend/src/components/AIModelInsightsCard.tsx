import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, CheckCircle2, Database, Variable } from "lucide-react";
import type { PredictionResults } from "../backend.d";

interface Props {
  results: PredictionResults | null;
}

export function AIModelInsightsCard({ results }: Props) {
  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          AI Model Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit
              className="w-4 h-4"
              style={{ color: "oklch(0.588 0.103 175)" }}
            />
            <span className="text-sm font-semibold">BioNN-v2.1</span>
          </div>
          <Badge variant="secondary" className="text-xs">
            Active
          </Badge>
        </div>

        <div className="text-xs text-muted-foreground bg-secondary/50 rounded-md px-3 py-2">
          Ensemble Learning — stacked gradient-boosted trees + graph neural
          network for composite property prediction
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <Database className="w-3.5 h-3.5 mt-0.5 text-muted-foreground" />
            <div>
              <p className="text-[11px] text-muted-foreground">Data Points</p>
              <p className="text-sm font-semibold">12,847</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Variable className="w-3.5 h-3.5 mt-0.5 text-muted-foreground" />
            <div>
              <p className="text-[11px] text-muted-foreground">
                Input Variables
              </p>
              <p className="text-sm font-semibold">8</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-center gap-1.5">
            <CheckCircle2
              className="w-3.5 h-3.5"
              style={{ color: "oklch(0.588 0.103 175)" }}
            />
            <span className="text-xs text-muted-foreground">
              Model Confidence
            </span>
          </div>
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.588 0.103 175)" }}
          >
            {results ? `${results.reliabilityScore}%` : "—"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
