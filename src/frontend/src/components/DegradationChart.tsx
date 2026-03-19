import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DataPoint {
  day: number;
  baseline: number;
  sample: number;
}

interface Props {
  data: DataPoint[];
}

export function DegradationChart({ data }: Props) {
  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          Predicted Degradation Over Time (30 Days)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart
            data={data}
            margin={{ top: 4, right: 12, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="day"
              label={{
                value: "Days",
                position: "insideBottomRight",
                offset: -4,
                fontSize: 11,
                fill: "#9CA3AF",
              }}
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
            />
            <YAxis
              domain={[60, 100]}
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 6,
                border: "1px solid #E5E7EB",
              }}
              formatter={(value: number, name: string) => [
                `${value.toFixed(1)}%`,
                name === "baseline" ? "Baseline" : "Current Sample",
              ]}
            />
            <Legend
              wrapperStyle={{ fontSize: 11 }}
              formatter={(value) =>
                value === "baseline" ? "Baseline" : "Current Sample"
              }
            />
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#1F2A44"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="sample"
              stroke="#2F8F7A"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
