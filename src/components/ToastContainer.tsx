import React from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => {
        const styles = {
          success: {
            bg: 'bg-emerald-950/95 border-emerald-500/40 text-white',
            icon: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
          },
          info: {
            bg: 'bg-slate-900/95 border-sky-400/40 text-white',
            icon: <Info className="h-5 w-5 text-sky-400 shrink-0" />,
          },
          warning: {
            bg: 'bg-amber-950/95 border-amber-400/40 text-white',
            icon: <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />,
          },
          error: {
            bg: 'bg-rose-950/95 border-rose-400/40 text-white',
            icon: <XCircle className="h-5 w-5 text-rose-400 shrink-0" />,
          },
        }[t.type];

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-lg animate-fade-in-up ${styles.bg}`}
          >
            {styles.icon}
            <p className="text-sm font-medium flex-1 leading-snug">{t.message}</p>
            <button
              onClick={() => dismissToast(t.id)}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
