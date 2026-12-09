"use client";

import { BarChartComponent, LineChartComponent } from "./charts";

interface ChartConfig {
  type: "bar" | "line";
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
  color?: string;
  subtitle?: string;
  yMin?: number;
  yMax?: number;
  showValues?: boolean;
}

interface ChartItem {
  title: string;
  chart: ChartConfig;
}

interface ChartsRendererProps {
  charts: ChartItem[];
}

export function ChartsRenderer({ charts }: ChartsRendererProps) {
  if (!charts || charts.length === 0) return null;

  // Filter out items without valid chart config
  const validCharts = charts.filter((item): item is ChartItem =>
    Boolean(item?.chart?.type && item.chart.data)
  );

  if (validCharts.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-medium text-text mb-6">
        Interactive Charts
      </h2>
      <div className="space-y-8">
        {validCharts.map((item, index) => (
          <div key={index}>
            <h3 className="font-display text-lg font-medium text-text mb-4">
              {item.title}
            </h3>
            {item.chart.type === "bar" && (
              <BarChartComponent
                data={item.chart.data as Array<{ name: string; value: number }>}
                title=""
                subtitle={item.chart.subtitle}
                xKey={item.chart.xKey}
                yKey={item.chart.yKey}
                color={item.chart.color}
                showValues={item.chart.showValues ?? true}
              />
            )}
            {item.chart.type === "line" && (
              <LineChartComponent
                data={item.chart.data as Array<{ name: string | number; value: number }>}
                title=""
                subtitle={item.chart.subtitle}
                xKey={item.chart.xKey}
                yKey={item.chart.yKey}
                color={item.chart.color}
                yMin={item.chart.yMin}
                yMax={item.chart.yMax}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}