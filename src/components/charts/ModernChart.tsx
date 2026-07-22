import { useId, useState } from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartTypeSelector } from './ChartTypeSelector';
import { ChartTooltip } from './ChartTooltip';
import {
  axisTick,
  CHART_COLORS,
  CHART_PALETTE,
  formatAxisFcfa,
  formatTooltipFcfa,
} from './chart-theme';
import { cn } from '@/lib/utils';

export type ChartType = 'area' | 'line' | 'bar' | 'composed' | 'pie' | 'radar';

export interface ChartSeries {
  dataKey: string;
  name: string;
  color?: string;
  yAxisId?: 'left' | 'right';
}

export interface ModernChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeries[];
  height?: number;
  allowedTypes?: ChartType[];
  defaultType?: ChartType;
  showTypeSelector?: boolean;
  formatValue?: (value: number, seriesName?: string) => string;
  formatYAxis?: (value: number) => string;
  layout?: 'horizontal' | 'vertical';
  className?: string;
  title?: string;
}

export function ModernChart({
  data,
  xKey,
  series,
  height = 288,
  allowedTypes = ['area', 'line', 'bar', 'composed'],
  defaultType = 'area',
  showTypeSelector = true,
  formatValue = formatTooltipFcfa,
  formatYAxis = formatAxisFcfa,
  layout = 'horizontal',
  className,
  title,
}: ModernChartProps) {
  const [chartType, setChartType] = useState<ChartType>(defaultType);
  const gradientId = useId().replace(/:/g, '');

  const effectiveType = allowedTypes.includes(chartType) ? chartType : allowedTypes[0] ?? 'area';

  const cartesianTypes = allowedTypes.filter((t) => t !== 'pie' && t !== 'radar');

  const commonAxes = (
    <>
      <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 6" vertical={false} />
      {layout === 'vertical' && effectiveType === 'bar' ? (
        <>
          <XAxis type="number" tick={axisTick} tickFormatter={formatYAxis} axisLine={false} tickLine={false} />
          <YAxis dataKey={xKey} type="category" width={88} tick={axisTick} axisLine={false} tickLine={false} />
        </>
      ) : (
        <>
          <XAxis dataKey={xKey} tick={axisTick} axisLine={false} tickLine={false} dy={8} />
          <YAxis
            yAxisId="left"
            tick={axisTick}
            tickFormatter={formatYAxis}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          {series.some((s) => s.yAxisId === 'right') && (
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={axisTick}
              axisLine={false}
              tickLine={false}
              width={40}
            />
          )}
        </>
      )}
      <Tooltip
        content={<ChartTooltip valueFormatter={formatValue} />}
        cursor={{ fill: 'var(--emerald-glow)', opacity: 0.35 }}
      />
    </>
  );

  const gradients = (
    <defs>
      {series.map((s, i) => (
        <linearGradient key={s.dataKey} id={`${gradientId}-${s.dataKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.color ?? CHART_PALETTE[i]} stopOpacity={0.4} />
          <stop offset="100%" stopColor={s.color ?? CHART_PALETTE[i]} stopOpacity={0.02} />
        </linearGradient>
      ))}
    </defs>
  );

  const renderSeries = () =>
    series.map((s, i) => {
      const color = s.color ?? CHART_PALETTE[i % CHART_PALETTE.length];
      const yAxisId = s.yAxisId ?? 'left';

      if (effectiveType === 'bar') {
        return (
          <Bar
            key={s.dataKey}
            dataKey={s.dataKey}
            name={s.name}
            fill={color}
            radius={layout === 'vertical' ? [0, 6, 6, 0] : [6, 6, 0, 0]}
            yAxisId={yAxisId}
            maxBarSize={48}
          />
        );
      }

      if (effectiveType === 'line') {
        return (
          <Line
            key={s.dataKey}
            type="monotone"
            dataKey={s.dataKey}
            name={s.name}
            stroke={color}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 0, fill: color }}
            yAxisId={yAxisId}
          />
        );
      }

      if (effectiveType === 'composed') {
        if (i === 0) {
          return (
            <Area
              key={s.dataKey}
              type="monotone"
              dataKey={s.dataKey}
              name={s.name}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId}-${s.dataKey})`}
              yAxisId={yAxisId}
            />
          );
        }
        return (
          <Line
            key={s.dataKey}
            type="monotone"
            dataKey={s.dataKey}
            name={s.name}
            stroke={color}
            strokeWidth={2}
            dot={false}
            yAxisId={s.yAxisId ?? 'right'}
          />
        );
      }

      return (
        <Area
          key={s.dataKey}
          type="monotone"
          dataKey={s.dataKey}
          name={s.name}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId}-${s.dataKey})`}
          yAxisId={yAxisId}
        />
      );
    });

  const renderCartesian = () => {
    const Wrapper = effectiveType === 'bar' ? BarChart : ComposedChart;
    return (
      <Wrapper
        data={data}
        layout={effectiveType === 'bar' && layout === 'vertical' ? 'vertical' : undefined}
        margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
      >
        {gradients}
        {commonAxes}
        {renderSeries()}
      </Wrapper>
    );
  };

  return (
    <div className={cn('w-full', className)}>
      {(title || (showTypeSelector && cartesianTypes.length > 1)) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h3 className="font-display text-lg font-semibold text-primary">{title}</h3>}
          {showTypeSelector && cartesianTypes.length > 1 && !['pie', 'radar'].includes(effectiveType) && (
            <ChartTypeSelector value={effectiveType} onChange={setChartType} allowed={cartesianTypes} />
          )}
        </div>
      )}

      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          {effectiveType === 'pie' ? (
            <PieChart>
              <Tooltip content={<ChartTooltip valueFormatter={formatValue} />} />
              <Pie
                data={data}
                dataKey={series[0]?.dataKey ?? 'value'}
                nameKey={xKey}
                cx="50%"
                cy="50%"
                innerRadius="52%"
                outerRadius="78%"
                paddingAngle={3}
                stroke="none"
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
                ))}
              </Pie>
            </PieChart>
          ) : effectiveType === 'radar' ? (
            <RadarChart data={data} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke={CHART_COLORS.grid} />
              <PolarAngleAxis dataKey={xKey} tick={axisTick} />
              <Radar
                dataKey={series[0]?.dataKey ?? 'score'}
                stroke={series[0]?.color ?? CHART_COLORS.primary}
                fill={series[0]?.color ?? CHART_COLORS.primary}
                fillOpacity={0.22}
                strokeWidth={2}
              />
              <Tooltip content={<ChartTooltip valueFormatter={formatValue} />} />
            </RadarChart>
          ) : (
            renderCartesian()
          )}
        </ResponsiveContainer>
      </div>

      {series.length > 0 && !['pie', 'radar'].includes(effectiveType) && (
        <div className="mt-3 flex flex-wrap gap-4">
          {series.map((s, i) => (
            <span key={s.dataKey} className="flex items-center gap-1.5 text-xs text-muted">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: s.color ?? CHART_PALETTE[i % CHART_PALETTE.length] }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
