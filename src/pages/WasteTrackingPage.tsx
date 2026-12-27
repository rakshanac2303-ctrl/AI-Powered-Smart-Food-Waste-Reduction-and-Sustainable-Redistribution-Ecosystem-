import React, { useMemo, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Trash2,
  Plus,
  Recycle,
  CloudOff,
  IndianRupee,
  AlertTriangle,
  Search,
  Calendar,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { IMG } from '../data/images';
import { FoodCategory, WasteRecord } from '../types';
import { daysFromNowISO, formatINR, formatShortDate } from '../utils/helpers';

const WASTE_TYPES: {
  type: WasteRecord['wasteType'];
  label: string;
  color: string;
  bg: string;
  image: string;
}[] = [
  { type: 'Leftover Rice', label: 'Leftover Rice', color: '#f59e0b', bg: 'from-amber-500 to-orange-500', image: IMG.leftoverRice },
  { type: 'Vegetable Trimmings', label: 'Vegetables', color: '#16a34a', bg: 'from-emerald-500 to-green-600', image: IMG.vegetableWaste },
  { type: 'Spoiled Fruits', label: 'Fruits', color: '#ec4899', bg: 'from-rose-500 to-pink-600', image: IMG.fruitSurplus },
  { type: 'Prepared Meals', label: 'Prepared Meals', color: '#0ea5e9', bg: 'from-sky-500 to-blue-600', image: IMG.preparedMeals },
];

const WASTE_COLORS = ['#f59e0b', '#16a34a', '#ec4899', '#0ea5e9', '#8b5cf6', '#14b8a6'];

export const WasteTrackingPage: React.FC = () => {
  const { wasteRecords, addWasteRecord, deleteWasteRecord } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    foodName: '',
    category: 'Indian Food' as FoodCategory,
    wasteType: 'Leftover Rice' as WasteRecord['wasteType'],
    quantityKg: 15,
    reason: 'Overproduction' as WasteRecord['reason'],
    disposalMethod: 'Composted' as WasteRecord['disposalMethod'],
    kitchen: 'Anna Nagar Central Kitchen',
    date: daysFromNowISO(0),
    image: IMG.leftoverRice as string,
    notes: '',
  });

  const totals = useMemo(() => {
    const totalKg = wasteRecords.reduce((s, r) => s + r.quantityKg, 0);
    const totalValue = wasteRecords.reduce((s, r) => s + r.estimatedValueINR, 0);
    const totalCo2 = wasteRecords.reduce((s, r) => s + r.co2Kg, 0);
    const diverted = wasteRecords.filter((r) => r.disposalMethod !== 'Landfill Avoided').length;
    return {
      totalKg: totalKg.toFixed(1),
      totalValue,
      totalCo2: totalCo2.toFixed(1),
      diversionRate: wasteRecords.length ? Math.round((diverted / wasteRecords.length) * 100) : 100,
    };
  }, [wasteRecords]);

  const byTypeData = useMemo(() => {
    const map = new Map<string, number>();
    wasteRecords.forEach((r) => map.set(r.wasteType, (map.get(r.wasteType) || 0) + r.quantityKg));
    return Array.from(map.entries()).map(([name, value]) => ({ name, value: Number(value.toFixed(1)) }));
  }, [wasteRecords]);

  const byReasonData = useMemo(() => {
    const map = new Map<string, number>();
    wasteRecords.forEach((r) => map.set(r.reason, (map.get(r.reason) || 0) + r.quantityKg));
    return Array.from(map.entries()).map(([reason, kg]) => ({ reason, kg: Number(kg.toFixed(1)) }));
  }, [wasteRecords]);

  const filtered = wasteRecords.filter((r) => {
    const matchType = typeFilter === 'All' || r.wasteType === typeFilter;
    const q = search.toLowerCase().trim();
    const matchSearch = !q || r.foodName.toLowerCase().includes(q) || r.kitchen.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.foodName.trim()) return;
    addWasteRecord({
      ...form,
      quantityKg: Number(form.quantityKg),
      estimatedValueINR: Math.round(Number(form.quantityKg) * 95),
      co2Kg: Number((Number(form.quantityKg) * 2.2).toFixed(1)),
    });
    setShowAdd(false);
    setForm({ ...form, foodName: '', notes: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Zero-Landfill Audit"
        icon={Trash2}
        title="Food Waste Tracking & Diversion"
        description="Log, categorize, and divert leftover rice, vegetable trimmings, spoiled fruits, and prepared meals into compost, biogas, or upcycling units."
        actions={
          <button onClick={() => setShowAdd(true)} className="btn-primary">
            <Plus className="h-4 w-4" />
            Log Waste Record
          </button>
        }
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Logged Waste Volume" value={`${totals.totalKg} kg`} trend="-24%" subtitle="vs last week" icon={AlertTriangle} tone="amber" />
        <StatCard title="Value Impact Tracked" value={formatINR(totals.totalValue)} subtitle="Recoverable cost basis" icon={IndianRupee} tone="emerald" />
        <StatCard title="CO₂ Footprint Managed" value={`${totals.totalCo2} kg`} trend="Tracked" subtitle="Prevented methane" icon={CloudOff} tone="sky" />
        <StatCard title="Landfill Diversion Rate" value={`${totals.diversionRate}%`} trend="Eco Certified" subtitle="Compost / Biogas / Feed" icon={Recycle} tone="teal" />
      </div>

      {/* Colorful Photographic Waste Category Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {WASTE_TYPES.map((wt) => {
          const sumKg = wasteRecords
            .filter((r) => r.wasteType === wt.type)
            .reduce((s, r) => s + r.quantityKg, 0);
          const active = typeFilter === wt.type;
          return (
            <button
              key={wt.type}
              onClick={() => setTypeFilter(active ? 'All' : wt.type)}
              className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
                active ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-slate-100'
              }`}
            >
              <div className="relative overflow-hidden">
                <SmartImage src={wt.image} alt={wt.label} aspectClass="aspect-[16/10]" className="group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-t ${wt.bg} opacity-25`} />
                <span className={`absolute top-3 left-3 rounded-full bg-gradient-to-r ${wt.bg} text-white px-2.5 py-0.5 text-[10px] font-bold shadow`}>
                  {wt.label}
                </span>
              </div>
              <div className="p-4">
                <p className="font-display font-extrabold text-2xl text-slate-900">{sumKg.toFixed(1)} kg</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {wasteRecords.filter((r) => r.wasteType === wt.type).length} logged batches · Click to filter
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 glass-card p-6">
          <h2 className="font-display font-bold text-lg text-slate-900">Waste by Category (kg)</h2>
          <p className="text-xs text-slate-500 mb-3">Proportional share across food waste types</p>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byTypeData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={56} outerRadius={88} paddingAngle={3}>
                  {byTypeData.map((entry, idx) => (
                    <Cell key={entry.name} fill={WASTE_COLORS[idx % WASTE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {byTypeData.map((d, idx) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 truncate text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: WASTE_COLORS[idx % WASTE_COLORS.length] }} />
                  <span className="truncate">{d.name}</span>
                </span>
                <span className="font-bold text-slate-900 ml-1">{d.value}kg</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 glass-card p-6">
          <h2 className="font-display font-bold text-lg text-slate-900">Root Cause Analysis</h2>
          <p className="text-xs text-slate-500 mb-4">Primary drivers of logged surplus and spoilage (kg)</p>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byReasonData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="reason" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="kg" name="Waste (kg)" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filter + Records with Images */}
      <div className="surface-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900">Waste Records ({filtered.length})</h2>
            <p className="text-xs text-slate-500">Visual audit log with diversion methods</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search record..."
                className="input-field !pl-9 !py-2 !w-56"
              />
            </div>
            {typeFilter !== 'All' && (
              <button onClick={() => setTypeFilter('All')} className="btn-secondary !py-2 !px-3 !text-xs">
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((rec) => (
            <div key={rec.id} className="rounded-2xl border border-slate-100 bg-white hover:border-emerald-200 hover:shadow-card transition-all p-3.5 flex gap-4">
              <SmartImage src={rec.image} alt={rec.foodName} aspectClass="w-24 h-24" containerClassName="w-24 h-24 rounded-2xl shrink-0" />
              <div className="min-w-0 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-slate-900 truncate">{rec.foodName}</h3>
                    <p className="text-xs text-slate-500 truncate">{rec.kitchen}</p>
                  </div>
                  <button
                    onClick={() => deleteWasteRecord(rec.id)}
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                    title="Delete record"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="badge-pill !text-[10px] !py-0.5 bg-amber-50 text-amber-800 border border-amber-200">
                    {rec.wasteType}
                  </span>
                  <span className="badge-pill !text-[10px] !py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200">
                    → {rec.disposalMethod}
                  </span>
                  <span className="badge-pill !text-[10px] !py-0.5 bg-slate-100 text-slate-700">
                    {rec.reason}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs mt-auto pt-2 text-slate-500">
                  <span className="font-bold text-slate-900">{rec.quantityKg} kg · {formatINR(rec.estimatedValueINR)}</span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar className="h-3 w-3" /> {formatShortDate(rec.date)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Waste Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Log Food Waste Record" subtitle="Track waste accurately to route it away from landfills." size="md">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-emerald-100">
            <SmartImage src={form.image} alt="Waste record preview" aspectClass="aspect-[16/7]" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">Food Item Description *</label>
              <input
                required
                className="input-field"
                value={form.foodName}
                onChange={(e) => setForm({ ...form, foodName: e.target.value })}
                placeholder="e.g., Leftover Dinner Rice"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Waste Type</label>
              <select
                className="input-field"
                value={form.wasteType}
                onChange={(e) => {
                  const val = e.target.value as WasteRecord['wasteType'];
                  const imgMap: Record<string, string> = {
                    'Leftover Rice': IMG.leftoverRice,
                    'Vegetable Trimmings': IMG.vegetableWaste,
                    'Spoiled Fruits': IMG.fruitSurplus,
                    'Prepared Meals': IMG.preparedMeals,
                    'Bakery Surplus': IMG.bread,
                    'Dairy Expiry': IMG.dairy,
                  };
                  setForm({ ...form, wasteType: val, image: imgMap[val] || IMG.vegetableWaste });
                }}
              >
                <option>Leftover Rice</option>
                <option>Vegetable Trimmings</option>
                <option>Spoiled Fruits</option>
                <option>Prepared Meals</option>
                <option>Bakery Surplus</option>
                <option>Dairy Expiry</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Quantity (kg)</label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                required
                className="input-field"
                value={form.quantityKg}
                onChange={(e) => setForm({ ...form, quantityKg: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Root Cause</label>
              <select
                className="input-field"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value as WasteRecord['reason'] })}
              >
                <option>Overproduction</option>
                <option>Spoilage</option>
                <option>Plate Waste</option>
                <option>Storage Issue</option>
                <option>Cancelled Event</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Diversion Route</label>
              <select
                className="input-field"
                value={form.disposalMethod}
                onChange={(e) => setForm({ ...form, disposalMethod: e.target.value as WasteRecord['disposalMethod'] })}
              >
                <option>Composted</option>
                <option>Processing Unit</option>
                <option>Biogas</option>
                <option>Animal Feed</option>
                <option>Landfill Avoided</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">Kitchen / Source</label>
              <input
                className="input-field"
                value={form.kitchen}
                onChange={(e) => setForm({ ...form, kitchen: e.target.value })}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="btn-ghost">Cancel</button>
            <button type="submit" className="btn-primary">Save Record</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
