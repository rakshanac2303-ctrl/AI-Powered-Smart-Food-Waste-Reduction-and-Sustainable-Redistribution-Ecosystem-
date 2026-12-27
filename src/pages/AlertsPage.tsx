import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  CheckCheck,
  AlertTriangle,
  Clock,
  ArrowRight,
  Trash2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { SmartAlert } from '../types';

export const AlertsPage: React.FC = () => {
  const { alerts, toggleAlertResolved, dismissAlert, resolveAllAlerts } = useApp();
  const [filter, setFilter] = useState<'All' | 'Open' | 'Critical' | 'Resolved'>('All');

  const filtered = alerts.filter((a) => {
    if (filter === 'Open') return !a.resolved;
    if (filter === 'Critical') return a.severity === 'Critical';
    if (filter === 'Resolved') return a.resolved;
    return true;
  });

  const openCount = alerts.filter((a) => !a.resolved).length;

  const severityMeta = (sev: SmartAlert['severity']) => {
    switch (sev) {
      case 'Critical':
        return { cls: 'bg-rose-100 text-rose-800 border-rose-200', border: 'border-l-rose-500', icon: AlertTriangle };
      case 'Warning':
        return { cls: 'bg-amber-100 text-amber-800 border-amber-200', border: 'border-l-amber-500', icon: Clock };
      case 'Success':
        return { cls: 'bg-emerald-100 text-emerald-800 border-emerald-200', border: 'border-l-emerald-500', icon: CheckCircle2 };
      default:
        return { cls: 'bg-sky-100 text-sky-800 border-sky-200', border: 'border-l-sky-500', icon: Info };
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="AI Early-Warning System"
        icon={BellRing}
        title="Smart Expiry & Surplus Alerts"
        description="Real-time alerts flagging near-expiry cooked dishes, ripening fruits, and predicted surplus spikes so zero safe food slips through the cracks."
        actions={
          <button onClick={resolveAllAlerts} className="btn-primary" disabled={openCount === 0}>
            <CheckCheck className="h-4 w-4" />
            Resolve All ({openCount})
          </button>
        }
      />

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(['All', 'Open', 'Critical', 'Resolved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              filter === f ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alert Cards */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="surface-card p-12 text-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto mb-3" />
            <p className="font-display font-bold text-lg text-slate-800">All clear!</p>
            <p className="text-sm text-slate-500 mt-1">No alerts match the selected filter.</p>
          </div>
        ) : (
          filtered.map((al) => {
            const meta = severityMeta(al.severity);
            const Icon = meta.icon;
            return (
              <div
                key={al.id}
                className={`surface-card border-l-4 ${meta.border} p-4 sm:p-5 flex flex-col sm:flex-row gap-4 transition-all ${
                  al.resolved ? 'opacity-70' : ''
                }`}
              >
                <SmartImage
                  src={al.image}
                  alt={al.foodName || al.title}
                  aspectClass="w-full sm:w-28 h-36 sm:h-24"
                  containerClassName="w-full sm:w-28 h-36 sm:h-24 rounded-2xl shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`badge-pill border !text-[10px] !py-0.5 ${meta.cls}`}>
                      <Icon className="h-3 w-3" /> {al.severity}
                    </span>
                    <span className="badge-pill !text-[10px] !py-0.5 bg-slate-100 text-slate-600">
                      {al.category}
                    </span>
                    {al.resolved && (
                      <span className="badge-pill !text-[10px] !py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Resolved
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 ml-auto">{al.timestamp}</span>
                  </div>

                  <h3 className="font-display font-bold text-base text-slate-900">{al.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{al.description}</p>

                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    {al.actionRoute && (
                      <Link to={al.actionRoute} className="btn-primary !py-1.5 !px-3.5 !text-xs">
                        {al.actionLabel || 'Take Action'} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <button
                      onClick={() => toggleAlertResolved(al.id)}
                      className="btn-secondary !py-1.5 !px-3.5 !text-xs"
                    >
                      <CheckCheck className="h-3.5 w-3.5" /> {al.resolved ? 'Reopen' : 'Mark Resolved'}
                    </button>
                    <button
                      onClick={() => dismissAlert(al.id)}
                      className="btn-ghost !py-1.5 !px-3 !text-xs text-rose-600 hover:bg-rose-50 hover:border-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Dismiss
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
