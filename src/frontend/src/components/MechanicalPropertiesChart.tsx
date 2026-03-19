import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DataItem {
  property: string;
  sample: number;
  literature: number;
}

interface Props {
  data: DataItem[];
}

export function MechanicalPropertiesChart({ data }: Props) {
  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          Comparative Mechanical Properties
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={data}
            margin={{ top: 4, right: 12, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="property"
              tick={{ fontSize: 10, fill: "#9CA3AF" }}
            />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 6,
                border: "1px solid #E5E7EB",
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar
              dataKey="sample"
              name="Current Sample"
              fill="#2F8F7A"
              radius={[3, 3, 0, 0]}
            />
            <Bar
              dataKey="literature"
              name="Literature Baseline"
              fill="#1F2A44"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
