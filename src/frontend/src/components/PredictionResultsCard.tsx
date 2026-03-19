import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";
import type { PredictionResults } from "../backend.d";

interface Props {
  results: PredictionResults | null;
  isLoading?: boolean;
}

const METRICS = [
  {
    key: "youngsModulus" as const,
    label: "Young's Modulus",
    unit: "GPa",
    decimals: 2,
  },
  {
    key: "tensileStrength" as const,
    label: "Tensile Strength",
    unit: "MPa",
    decimals: 1,
  },
  {
    key: "fatigueLife" as const,
    label: "Fatigue Life",
    unit: "k cycles",
    decimals: 1,
  },
  {
    key: "degradationRate" as const,
    label: "Degradation Rate",
    unit: "%/day",
    decimals: 3,
  },
  {
    key: "reliabilityScore" as const,
    label: "Reliability",
    unit: "%",
    decimals: 0,
  },
];

function MetricItem({
  label,
  value,
  unit,
  decimals,
}: { label: string; value: number; unit: string; decimals: number }) {
  const uncertainty = (value * 0.05).toFixed(decimals);
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-foreground">
          {value.toFixed(decimals)}
        </span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      <span className="text-[10px] text-muted-foreground/70">
        (±{uncertainty})
      </span>
    </div>
  );
}

export function PredictionResultsCard({ results, isLoading }: Props) {
  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          Prediction Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div
            data-ocid="prediction.loading_state"
            className="flex items-center justify-center h-24"
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "oklch(0.588 0.103 175)",
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        ) : results ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {METRICS.map((m) => (
              <MetricItem
                key={m.key}
                label={m.label}
                value={results[m.key]}
                unit={m.unit}
                decimals={m.decimals}
              />
            ))}
          </motion.div>
        ) : (
          <div data-ocid="prediction.empty_state" className="text-center py-8">
            <p className="text-sm text-muted-foreground">
              Configure parameters and run AI prediction to see results.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
