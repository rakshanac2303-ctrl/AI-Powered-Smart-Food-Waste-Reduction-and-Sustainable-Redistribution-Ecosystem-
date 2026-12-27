import React, { useState } from 'react';
import {
  Truck,
  Star,
  MapPin,
  ShieldCheck,
  Phone,
  CheckCircle2,
  Send,
  Users,
  Scale,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { VolunteerMember } from '../types';

export const VolunteersPage: React.FC = () => {
  const { volunteers, dispatchVolunteer, markVolunteerAvailable } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | VolunteerMember['status']>('All');
  const [dispatchTarget, setDispatchTarget] = useState<VolunteerMember | null>(null);
  const [taskInput, setTaskInput] = useState('Pickup 45 kg Veg Biryani → Akshaya Hope Shelter');

  const filtered = statusFilter === 'All' ? volunteers : volunteers.filter((v) => v.status === statusFilter);
  const totalRescued = volunteers.reduce((s, v) => s + v.kgRescued, 0);
  const availableCount = volunteers.filter((v) => v.status === 'Available').length;

  const badgeCls = (st: VolunteerMember['status']) => {
    switch (st) {
      case 'Available':
        return 'bg-emerald-500 text-white';
      case 'On Pickup':
        return 'bg-amber-500 text-white';
      case 'Delivering':
        return 'bg-sky-500 text-white';
      default:
        return 'bg-slate-500 text-white';
    }
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispatchTarget) return;
    dispatchVolunteer(dispatchTarget.id, taskInput);
    setDispatchTarget(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Green Logistics Network"
        icon={Truck}
        title="Volunteers & Cold-Chain Fleet"
        description="Coordinate electric vans, insulated bikes, quality inspectors, and trained food rescue volunteers ensuring zero-spoilage last-mile delivery."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Active Volunteers" value={volunteers.length} subtitle="Background verified" icon={Users} tone="emerald" />
        <StatCard title="Ready for Dispatch" value={availableCount} subtitle="Insulated boxes stocked" icon={CheckCircle2} tone="teal" />
        <StatCard title="Total Food Rescued" value={`${(totalRescued / 1000).toFixed(1)} T`} trend="+19%" subtitle="Cumulative fleet kg" icon={Scale} tone="sky" />
        <StatCard title="On-Time Delivery" value="97.4%" subtitle="Average 28 min SLA" icon={ShieldCheck} tone="amber" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['All', 'Available', 'On Pickup', 'Delivering'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              statusFilter === st ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((v) => (
          <div key={v.id} className="group surface-card-hover overflow-hidden flex flex-col">
            <div className="relative">
              <SmartImage src={v.image} alt={v.name} aspectClass="aspect-[16/9]" className="group-hover:scale-105" />
              <span className={`absolute top-3 left-3 badge-pill ${badgeCls(v.status)}`}>{v.status}</span>
              <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-slate-800 flex items-center gap-1 shadow">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {v.rating}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">{v.role}</span>
              <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">{v.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {v.zone}
              </p>
              <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-sky-500 shrink-0" /> {v.vehicle}
              </p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" /> {v.phone}
              </p>

              {v.currentTask && (
                <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200/80 p-2.5 text-xs font-medium text-amber-900">
                  Active: {v.currentTask}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
                <div className="rounded-xl bg-emerald-50/70 p-2">
                  <p className="font-bold text-sm text-emerald-900">{v.completedPickups}</p>
                  <p className="text-[10px] text-slate-500">Pickups Done</p>
                </div>
                <div className="rounded-xl bg-sky-50/70 p-2">
                  <p className="font-bold text-sm text-sky-900">{v.kgRescued.toLocaleString()} kg</p>
                  <p className="text-[10px] text-slate-500">Rescued</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                {v.status === 'Available' ? (
                  <button
                    onClick={() => setDispatchTarget(v)}
                    className="btn-primary w-full !py-2 !text-xs"
                  >
                    <Send className="h-3.5 w-3.5" /> Assign Pickup Route
                  </button>
                ) : (
                  <button
                    onClick={() => markVolunteerAvailable(v.id)}
                    className="btn-secondary w-full !py-2 !text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Complete & Mark Available
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!dispatchTarget} onClose={() => setDispatchTarget(null)} title={`Dispatch ${dispatchTarget?.name || ''}`} subtitle="Send live route assignment notification." size="sm">
        <form onSubmit={handleDispatch} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Assignment Details</label>
            <textarea
              required
              rows={3}
              className="input-field resize-none"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2.5">
            <button type="button" onClick={() => setDispatchTarget(null)} className="btn-ghost">Cancel</button>
            <button type="submit" className="btn-primary"><Send className="h-4 w-4" /> Dispatch Now</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
