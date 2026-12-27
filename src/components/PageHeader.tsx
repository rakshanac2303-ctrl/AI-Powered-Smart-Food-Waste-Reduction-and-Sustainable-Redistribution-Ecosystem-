import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  icon: Icon,
  actions,
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
      <div className="space-y-2">
        {badge && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 border border-emerald-200/80 px-3 py-1 text-xs font-semibold text-emerald-800">
            {Icon && <Icon className="h-3.5 w-3.5" />}
            <span>{badge}</span>
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
};
