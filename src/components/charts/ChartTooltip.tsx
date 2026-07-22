import { CHART_COLORS } from './chart-theme';

interface TooltipEntry {
  dataKey?: string | number;
  name?: string;
  value?: number;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
  valueFormatter?: (value: number, seriesName?: string) => string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter = (v: number) => String(v),
}: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded-xl border px-3 py-2.5 shadow-xl"
      style={{
        background: CHART_COLORS.tooltipBg,
        borderColor: CHART_COLORS.tooltipBorder,
      }}
    >
      {label && <p className="mb-1.5 text-xs font-medium text-muted">{label}</p>}
      <ul className="space-y-1">
        {payload.map((entry) => (
          <li key={String(entry.dataKey)} className="flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2 text-secondary">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: entry.color ?? CHART_COLORS.primary }}
              />
              {entry.name}
            </span>
            <span className="font-mono font-semibold text-primary">
              {valueFormatter(Number(entry.value), String(entry.name))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
