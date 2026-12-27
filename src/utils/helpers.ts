import { ExpiryStatus, FoodCategory, FoodItem } from '../types';

export function daysFromNowISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + 'T00:00:00');
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function computeExpiryStatus(item: Pick<FoodItem, 'expiryDate' | 'statusOverride'>): ExpiryStatus {
  if (item.statusOverride) return item.statusOverride;
  const days = getDaysUntil(item.expiryDate);
  if (days < 0) return 'Expired';
  if (days === 0) return 'Urgent';
  if (days <= 2) return 'Expiring Soon';
  return 'Fresh';
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function expiryBadgeClasses(status: ExpiryStatus): string {
  switch (status) {
    case 'Fresh':
      return 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/25';
    case 'Expiring Soon':
      return 'bg-amber-500 text-white shadow-sm shadow-amber-500/25';
    case 'Urgent':
      return 'bg-orange-500 text-white shadow-sm shadow-orange-500/25';
    case 'Expired':
      return 'bg-rose-600 text-white shadow-sm shadow-rose-600/25';
  }
}

export function expirySoftClasses(status: ExpiryStatus): string {
  switch (status) {
    case 'Fresh':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    case 'Expiring Soon':
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    case 'Urgent':
      return 'bg-orange-50 text-orange-700 border border-orange-200';
    case 'Expired':
      return 'bg-rose-50 text-rose-700 border border-rose-200';
  }
}

export function categoryColor(cat: FoodCategory): string {
  switch (cat) {
    case 'Indian Food':
      return '#059669';
    case 'Fruits':
      return '#f59e0b';
    case 'Vegetables':
      return '#16a34a';
    case 'Bakery & Dairy':
      return '#0ea5e9';
    case 'Packaged & Raw':
      return '#8b5cf6';
  }
}

export function categoryBadgeClasses(cat: FoodCategory): string {
  switch (cat) {
    case 'Indian Food':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200/80';
    case 'Fruits':
      return 'bg-amber-50 text-amber-700 border border-amber-200/80';
    case 'Vegetables':
      return 'bg-lime-50 text-lime-700 border border-lime-200/80';
    case 'Bakery & Dairy':
      return 'bg-sky-50 text-sky-700 border border-sky-200/80';
    case 'Packaged & Raw':
      return 'bg-violet-50 text-violet-700 border border-violet-200/80';
  }
}

export function exportToCSV(filename: string, rows: Record<string, string | number | boolean | undefined>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((h) => {
          const val = String(row[h] ?? '');
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportToJSON(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
