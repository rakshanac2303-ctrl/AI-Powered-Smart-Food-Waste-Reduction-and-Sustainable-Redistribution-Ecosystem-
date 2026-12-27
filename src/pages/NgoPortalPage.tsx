import React, { useState } from 'react';
import {
  HeartHandshake,
  Check,
  X,
  Truck,
  MapPin,
  Clock,
  Star,
  Users,
  ShieldCheck,
  Navigation,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { IMG } from '../data/images';
import { NgoDonationRequest } from '../types';

export const NgoPortalPage: React.FC = () => {
  const { ngoRequests, partnerNgos, updateNgoDecision } = useApp();
  const [filter, setFilter] = useState<'All' | NgoDonationRequest['status']>('All');
  const [trackingTarget, setTrackingTarget] = useState<NgoDonationRequest | null>(null);

  const filtered = filter === 'All' ? ngoRequests : ngoRequests.filter((r) => r.status === filter);
  const liveTrackItem = trackingTarget
    ? ngoRequests.find((r) => r.id === trackingTarget.id) || trackingTarget
    : null;

  const pendingCount = ngoRequests.filter((r) => r.status === 'Pending').length;
  const deliveredCount = ngoRequests.filter((r) => r.status === 'Delivered').length;
  const totalMeals = ngoRequests.reduce((s, r) => s + r.servings, 0);

  const statusColor = (st: NgoDonationRequest['status']) => {
    switch (st) {
      case 'Pending':
        return 'bg-amber-500 text-white';
      case 'Accepted':
      case 'Volunteer Assigned':
        return 'bg-sky-500 text-white';
      case 'In Transit':
        return 'bg-violet-600 text-white';
      case 'Delivered':
        return 'bg-emerald-600 text-white';
      case 'Rejected':
        return 'bg-rose-500 text-white';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Partner Relief Workspace"
        icon={HeartHandshake}
        title="NGO Food Rescue Portal"
        description="Coordinate food bank acceptance, dispatch insulated volunteers, and track live donation handovers from kitchen to community shelter."
      />

      {/* Hero Photo Trio */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { img: IMG.foodDonation, title: 'Verified Food Banks', sub: 'Cold & dry storage ready' },
          { img: IMG.volunteers, title: 'Dedicated Volunteers', sub: '202 active responders' },
          { img: IMG.ngoTeam, title: 'Community Feeding Drives', sub: 'Daily hot meal distribution' },
        ].map((card) => (
          <div key={card.title} className="relative rounded-2xl overflow-hidden shadow-card group">
            <SmartImage src={card.img} alt={card.title} aspectClass="aspect-[16/9]" className="group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
              <p className="font-display font-bold text-base">{card.title}</p>
              <p className="text-xs text-emerald-200">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending Decisions" value={pendingCount} subtitle="Awaiting NGO confirmation" icon={Clock} tone="amber" />
        <StatCard title="Total Servings Queue" value={totalMeals.toLocaleString()} trend="+22%" subtitle="Active meal volume" icon={Users} tone="emerald" />
        <StatCard title="Deliveries Completed" value={deliveredCount} subtitle="Verified digital receipts" icon={CheckCircle2} tone="teal" />
        <StatCard title="Partner NGOs" value={partnerNgos.length} subtitle="FSSAI hygiene verified" icon={ShieldCheck} tone="sky" />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {(['All', 'Pending', 'Accepted', 'In Transit', 'Delivered', 'Rejected'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              filter === st
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Donation Cards with Accept / Reject / Track */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((req) => (
          <div key={req.id} className="group surface-card-hover overflow-hidden flex flex-col">
            <div className="relative">
              <SmartImage src={req.image} alt={req.foodName} aspectClass="aspect-[16/10]" className="group-hover:scale-105" />
              <span className={`absolute top-3 left-3 badge-pill ${statusColor(req.status)}`}>
                {req.status}
              </span>
              <span
                className={`absolute top-3 right-3 badge-pill ${
                  req.urgency === 'Critical'
                    ? 'bg-rose-600 text-white'
                    : req.urgency === 'High'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/95 text-slate-700'
                }`}
              >
                {req.urgency}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-display font-bold text-base text-slate-900 line-clamp-1">{req.foodName}</h3>
              <p className="text-xs font-semibold text-emerald-700 mt-0.5">{req.ngoName}</p>
              <p className="text-xs text-slate-500 mt-1">For: {req.beneficiaries}</p>

              <div className="mt-3 space-y-1.5 text-xs text-slate-600 bg-emerald-50/50 rounded-xl p-3 border border-emerald-100">
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{req.donorKitchen} · {req.distanceKm} km</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>Expires in {req.expiresInHours} hrs · Listed {req.requestedTime}</span>
                </p>
                {req.volunteerName && (
                  <p className="flex items-center gap-1.5 text-sky-700 font-semibold">
                    <Truck className="h-3.5 w-3.5 shrink-0" />
                    <span>{req.volunteerName} {req.etaMinutes ? `· ETA ${req.etaMinutes} min` : ''}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100">
                <button
                  disabled={req.status === 'Accepted' || req.status === 'Delivered' || req.status === 'In Transit'}
                  onClick={() => updateNgoDecision(req.id, 'Accepted', 'Karthik Subramanian')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white py-2 text-xs font-semibold transition-colors"
                >
                  <Check className="h-3.5 w-3.5" /> Accept
                </button>
                <button
                  disabled={req.status === 'Rejected' || req.status === 'Delivered'}
                  onClick={() => updateNgoDecision(req.id, 'Rejected')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 border border-rose-200 py-2 text-xs font-semibold transition-colors"
                >
                  <X className="h-3.5 w-3.5" /> Reject
                </button>
                <button
                  onClick={() => setTrackingTarget(req)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 py-2 text-xs font-semibold transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" /> Track
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Partner NGOs */}
      <div className="surface-card p-6">
        <h2 className="font-display font-bold text-lg text-slate-900 mb-1">Verified Partner NGO Directory</h2>
        <p className="text-xs text-slate-500 mb-5">Active food banks and shelters collaborating on AnnaSetu AI</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {partnerNgos.map((ngo) => (
            <div key={ngo.id} className="rounded-2xl overflow-hidden border border-slate-100 bg-white hover:shadow-card transition-all">
              <SmartImage src={ngo.image} alt={ngo.name} aspectClass="aspect-[16/10]" />
              <div className="p-4">
                <div className="flex items-center justify-between gap-1">
                  <p className="font-bold text-sm text-slate-900 truncate">{ngo.name}</p>
                  <span className="flex items-center gap-0.5 text-xs font-bold text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {ngo.rating}
                  </span>
                </div>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">{ngo.focus}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
                  <span>{ngo.city}</span>
                  <span className="font-bold text-slate-800">{ngo.mealsServedMonth.toLocaleString()} meals/mo</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Track Donation Modal */}
      <Modal
        open={!!liveTrackItem}
        onClose={() => setTrackingTarget(null)}
        title="Live Donation Tracking"
        subtitle={liveTrackItem?.foodName}
        size="md"
      >
        {liveTrackItem && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
              <SmartImage src={liveTrackItem.image} alt={liveTrackItem.foodName} aspectClass="w-16 h-16" containerClassName="w-16 h-16 rounded-xl shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-slate-900 truncate">{liveTrackItem.ngoName}</p>
                <p className="text-xs text-slate-600">{liveTrackItem.donorKitchen} → {liveTrackItem.beneficiaries}</p>
                <span className={`inline-block mt-1 badge-pill !py-0.5 !text-[10px] ${statusColor(liveTrackItem.status)}`}>
                  {liveTrackItem.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 pl-2">
              {liveTrackItem.trackingHistory.map((step, i) => (
                <div key={step.step} className="flex gap-3.5 relative">
                  {i < liveTrackItem.trackingHistory.length - 1 && (
                    <div className={`w-0.5 h-full absolute left-[11px] top-6 ${step.done ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                  )}
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 z-10 ${
                      step.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step.done ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px] font-bold">{i + 1}</span>}
                  </div>
                  <div className="pb-3 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm font-bold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.step}
                      </p>
                      <span className="text-[11px] text-slate-400 font-medium">{step.time}</span>
                    </div>
                    <p className="text-xs text-slate-500">{step.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex gap-2">
                {liveTrackItem.status === 'Pending' && (
                  <button
                    onClick={() => updateNgoDecision(liveTrackItem.id, 'Accepted', 'Divya Krishnan')}
                    className="btn-primary !py-2 !px-3.5 !text-xs"
                  >
                    Accept Now
                  </button>
                )}
                {liveTrackItem.status === 'Accepted' && (
                  <button
                    onClick={() => updateNgoDecision(liveTrackItem.id, 'In Transit')}
                    className="btn-primary !py-2 !px-3.5 !text-xs"
                  >
                    Mark In Transit
                  </button>
                )}
                {liveTrackItem.status === 'In Transit' && (
                  <button
                    onClick={() => updateNgoDecision(liveTrackItem.id, 'Delivered')}
                    className="btn-primary !py-2 !px-3.5 !text-xs"
                  >
                    Confirm Delivery
                  </button>
                )}
              </div>
              <button onClick={() => setTrackingTarget(null)} className="btn-ghost !py-2 !px-4 !text-xs">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
