import React, { useState } from 'react';
import {
  ChefHat,
  MapPin,
  Star,
  UtensilsCrossed,
  Phone,
  Search,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { CommunityKitchen } from '../types';

export const KitchensPage: React.FC = () => {
  const { kitchens } = useApp();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('All');
  const [selected, setSelected] = useState<CommunityKitchen | null>(null);

  const cities = ['All', ...Array.from(new Set(kitchens.map((k) => k.city)))];

  const filtered = kitchens.filter((k) => {
    const matchCity = city === 'All' || k.city === city;
    const q = search.toLowerCase().trim();
    const matchQ = !q || k.name.toLowerCase().includes(q) || k.type.toLowerCase().includes(q) || k.city.toLowerCase().includes(q);
    return matchCity && matchQ;
  });

  const totalCap = kitchens.reduce((s, k) => s + k.dailyCapacityMeals, 0);
  const totalShared = kitchens.reduce((s, k) => s + k.mealsSharedThisMonth, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Partner Kitchen Network"
        icon={ChefHat}
        title="Community Kitchens & Donor Hubs"
        description="Monitor connected community kitchens, temple annadanam halls, college canteens, hotels, and corporate cafeterias supplying safe daily meals."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Active Kitchen Hubs" value={kitchens.length} subtitle="Hygiene audited" icon={ChefHat} tone="emerald" />
        <StatCard title="Daily Meal Capacity" value={totalCap.toLocaleString()} subtitle="Across 4 cities" icon={UtensilsCrossed} tone="teal" />
        <StatCard title="Meals Shared This Month" value={totalShared.toLocaleString()} trend="+26%" subtitle="Zero waste goal" icon={CheckCircle2} tone="sky" />
        <StatCard title="High Surplus Alerts" value={kitchens.filter((k) => k.status === 'High Surplus').length} subtitle="Priority pickup" icon={AlertCircle} tone="amber" />
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search kitchen name, type, or city..."
            className="input-field !pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                city === c ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((k) => (
          <div key={k.id} className="group surface-card-hover overflow-hidden flex flex-col">
            <div className="relative">
              <SmartImage src={k.image} alt={k.name} aspectClass="aspect-[16/10]" className="group-hover:scale-105" />
              <span
                className={`absolute top-3 left-3 badge-pill ${
                  k.status === 'High Surplus'
                    ? 'bg-amber-500 text-white'
                    : k.status === 'Pickup Scheduled'
                    ? 'bg-sky-500 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {k.status}
              </span>
              <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-slate-800 flex items-center gap-1 shadow">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {k.hygieneRating}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">{k.type}</span>
              <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">{k.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                {k.address}, {k.city}
              </p>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
                <div className="rounded-xl bg-emerald-50/70 p-2">
                  <p className="font-bold text-sm text-emerald-900">{k.dailyCapacityMeals}</p>
                  <p className="text-[10px] text-slate-500">Meals/Day</p>
                </div>
                <div className="rounded-xl bg-amber-50/70 p-2">
                  <p className="font-bold text-sm text-amber-800">{k.avgSurplusPercent}%</p>
                  <p className="text-[10px] text-slate-500">Surplus Avg</p>
                </div>
                <div className="rounded-xl bg-sky-50/70 p-2">
                  <p className="font-bold text-sm text-sky-900">{k.mealsSharedThisMonth.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500">Shared/Mo</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-600 font-medium truncate">{k.manager}</span>
                <button onClick={() => setSelected(k)} className="btn-secondary !py-1.5 !px-3.5 !text-xs">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} subtitle={selected?.type} size="md">
        {selected && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow">
              <SmartImage src={selected.image} alt={selected.name} aspectClass="aspect-[16/9]" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Manager</p>
                <p className="font-bold text-slate-900">{selected.manager}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Contact</p>
                <p className="font-bold text-slate-900 flex items-center gap-1"><Phone className="h-3.5 w-3.5 text-emerald-600" /> {selected.phone}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 col-span-2">
                <p className="text-[11px] text-emerald-700">Address</p>
                <p className="font-semibold text-emerald-950">{selected.address}, {selected.city}</p>
              </div>
            </div>
            <div className="flex justify-end">
              <button onClick={() => setSelected(null)} className="btn-primary">Done</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
