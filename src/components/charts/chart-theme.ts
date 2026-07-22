import { formatFCFA, formatNumber } from '@/lib/format';

export const CHART_COLORS = {
  primary: '#059669',
  primaryLight: '#10b981',
  secondary: '#f59e0b',
  tertiary: '#3b82f6',
  muted: '#94a3b8',
  grid: 'var(--border-subtle)',
  axis: 'var(--text-muted)',
  tooltipBg: 'var(--bg-elevated)',
  tooltipBorder: 'var(--border-default)',
} as const;

export const CHART_PALETTE = [
  '#059669',
  '#10b981',
  '#34d399',
  '#f59e0b',
  '#3b82f6',
  '#8b5cf6',
];

export const axisTick = { fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'inherit' };

export function formatAxisFcfa(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}k`;
  return formatNumber(value);
}

export function formatTooltipFcfa(value: number) {
  return formatFCFA(value);
}
