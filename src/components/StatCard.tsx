import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  tone?: 'emerald' | 'teal' | 'amber' | 'sky' | 'violet' | 'rose';
  glass?: boolean;
}

const TONE_MAP = {
  emerald: {
    iconBg: 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-emerald-500/25',
    ring: 'border-emerald-100/80',
    glow: 'from-emerald-500/10 via-transparent to-transparent',
    trendUp: 'bg-emerald-50 text-emerald-700',
  },
  teal: {
    iconBg: 'bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-teal-500/25',
    ring: 'border-teal-100/80',
    glow: 'from-teal-500/10 via-transparent to-transparent',
    trendUp: 'bg-teal-50 text-teal-700',
  },
  amber: {
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-amber-500/25',
    ring: 'border-amber-100/80',
    glow: 'from-amber-500/10 via-transparent to-transparent',
    trendUp: 'bg-amber-50 text-amber-700',
  },
  sky: {
    iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sky-500/25',
    ring: 'border-sky-100/80',
    glow: 'from-sky-500/10 via-transparent to-transparent',
    trendUp: 'bg-sky-50 text-sky-700',
  },
  violet: {
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-violet-500/25',
    ring: 'border-violet-100/80',
    glow: 'from-violet-500/10 via-transparent to-transparent',
    trendUp: 'bg-violet-50 text-violet-700',
  },
  rose: {
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-500/25',
    ring: 'border-rose-100/80',
    glow: 'from-rose-500/10 via-transparent to-transparent',
    trendUp: 'bg-rose-50 text-rose-700',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendUp = true,
  icon: Icon,
  tone = 'emerald',
  glass = true,
}) => {
  const styles = TONE_MAP[tone];
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
        glass
          ? `bg-white/75 backdrop-blur-xl shadow-glass ${styles.ring}`
          : `bg-white shadow-card ${styles.ring}`
      }`}
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.glow}`} />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            {value}
          </p>
        </div>
        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${styles.iconBg}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>

      {(subtitle || trend) && (
        <div className="relative mt-4 flex items-center justify-between gap-2 flex-wrap">
          {trend && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                trendUp ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
              {trend}
            </span>
          )}
          {subtitle && <span className="text-xs text-slate-500 font-medium">{subtitle}</span>}
        </div>
      )}
    </div>
  );
};
