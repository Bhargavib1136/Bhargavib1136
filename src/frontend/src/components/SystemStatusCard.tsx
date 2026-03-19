import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface Props {
  accuracy?: number;
  computationProgress?: number;
}

export function SystemStatusCard({
  accuracy = 94.3,
  computationProgress = 100,
}: Props) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - accuracy / 100);

  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          System Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Circular progress */}
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0">
            <svg
              viewBox="0 0 72 72"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label={`Model accuracy: ${accuracy.toFixed(0)}%`}
            >
              <circle
                cx="36"
                cy="36"
                r={radius}
                fill="none"
                stroke="#DDE3EA"
                strokeWidth="6"
              />
              <circle
                cx="36"
                cy="36"
                r={radius}
                fill="none"
                stroke="#2F8F7A"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold">{accuracy.toFixed(0)}%</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">Model Accuracy</p>
            <p className="text-xs text-muted-foreground">
              R² = 0.943 on validation set
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Cross-validated (k=5)
            </p>
          </div>
        </div>

        {/* Computation progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground">
              Computation Status
            </span>
            <span className="text-xs font-medium">{computationProgress}%</span>
          </div>
          <Progress
            value={computationProgress}
            className="h-2"
            style={
              {
                "--progress-background": "oklch(0.588 0.103 175)",
              } as React.CSSProperties
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          {[
            { label: "Inference Time", value: "124 ms" },
            { label: "Model Version", value: "v2.1" },
            { label: "Last Updated", value: "Mar 2026" },
            { label: "Status", value: "Online", ok: true },
          ].map(({ label, value, ok }) => (
            <div key={label}>
              <p className="text-[11px] text-muted-foreground">{label}</p>
              <p
                className="text-xs font-medium"
                style={ok ? { color: "oklch(0.588 0.103 175)" } : {}}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
