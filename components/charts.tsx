"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";

const COLORS = {
  accent: "#3b82f6",
  accentSecondary: "#8b5cf6",
  acid: "#10b981",
  muted: "#64748b",
  text: "#e2e8f0",
  surface: "#161b24",
  line: "#1e242e",
};

const CHART_CONFIG = {
  margin: { top: 20, right: 30, left: 20, bottom: 20 },
  gridColor: COLORS.line,
  textColor: COLORS.muted,
  axisColor: COLORS.line,
  tooltipBg: COLORS.surface,
  tooltipBorder: COLORS.line,
  fontFamily: "var(--font-mono), ui-monospace, monospace",
};

type ChartDataPoint = Record<string, string | number>;

interface BarChartProps {
  data: ChartDataPoint[];
  title: string;
  subtitle?: string;
  xKey: string;
  yKey: string;
  color?: string;
  showValues?: boolean;
}

interface LineChartProps {
  data: ChartDataPoint[];
  title: string;
  subtitle?: string;
  xKey: string;
  yKey: string;
  color?: string;
  yMin?: number;
  yMax?: number;
}

function getValue(point: ChartDataPoint, key: string): number {
  const val = point[key];
  return typeof val === "number" ? val : Number(val);
}

function getStringValue(point: ChartDataPoint, key: string): string {
  const val = point[key];
  return typeof val === "string" ? val : String(val);
}

export function BarChartComponent({
  data,
  title,
  subtitle,
  xKey,
  yKey,
  color = COLORS.accent,
  showValues = true,
}: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => getValue(d, yKey)));
  const yMax = maxValue * 1.3;

  return (
    <div className="rounded-xl border border-line bg-surface/50 p-6">
      <div className="mb-6">
        <h3 className="font-display text-lg font-medium text-text">{title}</h3>
        {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
      </div>
      <div className="h-64" style={{ width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={CHART_CONFIG.margin}
            layout="vertical"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_CONFIG.gridColor}
              vertical={false}
            />
            <XAxis
              type="number"
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={{ stroke: CHART_CONFIG.axisColor }}
              tickLine={false}
              domain={[0, yMax]}
            />
            <YAxis
              type="category"
              dataKey={xKey}
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={false}
              tickLine={false}
              width={100}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_CONFIG.tooltipBg,
                border: `1px solid ${CHART_CONFIG.tooltipBorder}`,
                borderRadius: "8px",
                fontFamily: CHART_CONFIG.fontFamily,
                fontSize: "12px",
                color: COLORS.text,
              }}
              labelStyle={{ color: COLORS.text }}
              formatter={(value: any) => [value ? (typeof value === "number" ? value.toLocaleString() : String(value)) : "0", ""]}
            />
            <Bar
              dataKey={yKey}
              fill={color}
              radius={[0, 4, 4, 0]}
              maxBarSize={32}
            >
              {showValues &&
                data.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {showValues && (
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {data.map((entry) => (
            <span
              key={getStringValue(entry, xKey)}
              className="font-mono text-xs px-2 py-1 rounded bg-accent/10 border border-accent/20 text-accent"
            >
              {getStringValue(entry, xKey)}: {getValue(entry, yKey).toLocaleString()}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function LineChartComponent({
  data,
  title,
  subtitle,
  xKey,
  yKey,
  color = COLORS.accentSecondary,
  yMin = 80,
  yMax = 100,
}: LineChartProps) {
  return (
    <div className="rounded-xl border border-line bg-surface/50 p-6">
      <div className="mb-6">
        <h3 className="font-display text-lg font-medium text-text">{title}</h3>
        {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
      </div>
      <div className="h-64" style={{ width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={CHART_CONFIG.margin}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_CONFIG.gridColor}
            />
            <XAxis
              dataKey={xKey}
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={{ stroke: CHART_CONFIG.axisColor }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={{ stroke: CHART_CONFIG.axisColor }}
              tickLine={false}
              domain={[yMin, yMax]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_CONFIG.tooltipBg,
                border: `1px solid ${CHART_CONFIG.tooltipBorder}`,
                borderRadius: "8px",
                fontFamily: CHART_CONFIG.fontFamily,
                fontSize: "12px",
                color: COLORS.text,
              }}
              labelStyle={{ color: COLORS.text }}
              formatter={(value: any) => [value ? (typeof value === "number" ? value.toFixed(1) + "%" : String(value)) : "0%", "Accuracy"]}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px", fontFamily: CHART_CONFIG.fontFamily }}
              formatter={(value) => (
                <span style={{ color: COLORS.muted, fontSize: "11px" }}>{value}</span>
              )}
            />
            <Line
              type="monotone"
              dataKey={yKey}
              stroke={color}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6, fill: color, strokeWidth: 2 }}
              name="Accuracy"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-4 mt-4">
        <span className="font-mono text-xs text-muted">
          Range: {yMin}% - {yMax}%
        </span>
        <span className="font-mono text-xs px-2 py-1 rounded bg-accent-secondary/10 border border-accent-secondary/20 text-accent-secondary">
          {data.length} complexity levels
        </span>
      </div>
    </div>
  );
}

export function DualBarChartComponent({
  data,
  title,
  subtitle,
  xKey,
  yKeys,
  colors = [COLORS.muted, COLORS.accent],
  labels,
}: {
  data: ChartDataPoint[];
  title: string;
  subtitle?: string;
  xKey: string;
  yKeys: string[];
  colors?: string[];
  labels: string[];
}) {
  return (
    <div className="rounded-xl border border-line bg-surface/50 p-6">
      <div className="mb-6">
        <h3 className="font-display text-lg font-medium text-text">{title}</h3>
        {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
      </div>
      <div className="h-64" style={{ width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={CHART_CONFIG.margin} layout="vertical">
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_CONFIG.gridColor}
              vertical={false}
            />
            <XAxis
              type="number"
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={{ stroke: CHART_CONFIG.axisColor }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey={xKey}
              tick={{ fill: CHART_CONFIG.textColor, fontSize: 11, fontFamily: CHART_CONFIG.fontFamily }}
              axisLine={false}
              tickLine={false}
              width={140}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_CONFIG.tooltipBg,
                border: `1px solid ${CHART_CONFIG.tooltipBorder}`,
                borderRadius: "8px",
                fontFamily: CHART_CONFIG.fontFamily,
                fontSize: "12px",
                color: COLORS.text,
              }}
              labelStyle={{ color: COLORS.text }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px", fontFamily: CHART_CONFIG.fontFamily }}
              formatter={(value) => (
                <span style={{ color: COLORS.muted, fontSize: "11px" }}>{value}</span>
              )}
            />
            {yKeys.map((key, index) => (
              <Bar
                key={key}
                dataKey={key}
                fill={colors[index]}
                radius={[0, 4, 4, 0]}
                maxBarSize={24}
                name={labels[index]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}