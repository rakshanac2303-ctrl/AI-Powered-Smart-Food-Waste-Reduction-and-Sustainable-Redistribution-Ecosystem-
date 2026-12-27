import React, { useState } from 'react';
import {
  Share2,
  MapPin,
  Clock,
  Users,
  Thermometer,
  Phone,
  Eye,
  HeartHandshake,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { IMG } from '../data/images';
import { SurplusListing } from '../types';
import { categoryBadgeClasses } from '../utils/helpers';

export const RedistributionPage: React.FC = () => {
  const { surplusListings, requestDonation } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<SurplusListing | null>(null);
  const [reqTarget, setReqTarget] = useState<SurplusListing | null>(null);
  const [ngoName, setNgoName] = useState('Akshaya Hope Foundation');
  const [pickupTime, setPickupTime] = useState('06:30 PM');

  const filtered = surplusListings.filter((s) => {
    const matchStatus = statusFilter === 'All' || s.status === statusFilter;
    const q = search.toLowerCase().trim();
    const matchSearch =
      !q ||
      s.foodName.toLowerCase().includes(q) ||
      s.pickupLocation.toLowerCase().includes(q) ||
      s.donorName.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleConfirmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqTarget) return;
    requestDonation(reqTarget.id, ngoName, pickupTime);
    setReqTarget(null);
  };

  const statusPill = (st: SurplusListing['status']) => {
    switch (st) {
      case 'Available':
        return 'bg-emerald-500 text-white';
      case 'Requested':
        return 'bg-amber-500 text-white';
      case 'Matched':
        return 'bg-sky-500 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Live Surplus Marketplace"
        icon={Share2}
        title="Surplus Food Redistribution"
        description="Discover safe, temperature-verified surplus Indian meals, fruits, vegetables, and bakery items ready for immediate pickup and community donation."
      />

      {/* Community Kitchens & Distribution Banner */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 rounded-3xl overflow-hidden relative shadow-card-hover min-h-[220px]">
          <SmartImage
            src={IMG.communityKitchen}
            alt="Community kitchen volunteers serving fresh meals"
            aspectClass="w-full h-full min-h-[220px]"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/60 to-transparent flex flex-col justify-end p-6 text-white">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/30 border border-emerald-300/40 px-3 py-1 text-[11px] font-bold mb-2">
              <HeartHandshake className="h-3.5 w-3.5" /> Active Redistribution Network
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl max-w-lg">
              {surplusListings.reduce((s, l) => s + l.servings, 0).toLocaleString()} Fresh Meals Ready Across Connected Kitchens
            </h2>
            <p className="text-sm text-emerald-100 mt-1 max-w-md">
              Direct pickup scheduling connects donors to NGOs in under 28 minutes.
            </p>
          </div>
        </div>
        <div className="lg:col-span-4 rounded-3xl overflow-hidden relative shadow-card min-h-[220px]">
          <SmartImage
            src={IMG.foodDistribution}
            alt="Volunteers distributing food boxes"
            aspectClass="w-full h-full min-h-[220px]"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-5 text-white">
            <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">Verified Transfers</p>
            <p className="font-display font-bold text-xl mt-0.5">100% Cold/Hot Box Safe</p>
            <p className="text-xs text-slate-200 mt-1">All listings pass hygiene & expiry checks.</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dish, donor kitchen, or pickup area..."
            className="input-field !pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Available', 'Requested', 'Matched'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === st
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Photographic Surplus Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div key={item.id} className="group surface-card-hover overflow-hidden flex flex-col">
            <div className="relative">
              <SmartImage src={item.image} alt={item.foodName} aspectClass="aspect-[16/10]" className="group-hover:scale-105" />
              <span className={`absolute top-3 left-3 badge-pill ${statusPill(item.status)}`}>
                {item.status}
              </span>
              <span className="absolute top-3 right-3 rounded-full bg-slate-900/75 text-white px-2.5 py-0.5 text-[11px] font-bold">
                {item.distanceKm} km
              </span>
              <span className="absolute bottom-2.5 left-3 rounded-full bg-white/95 backdrop-blur-md text-emerald-800 px-2.5 py-0.5 text-[11px] font-bold shadow">
                {item.servings} meals
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`badge-pill !text-[10px] !py-0.5 ${categoryBadgeClasses(item.category)}`}>
                  {item.category}
                </span>
                <span className="text-[10px] font-semibold text-emerald-700">{item.dietary}</span>
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 line-clamp-1 mt-1">
                {item.foodName}
              </h3>
              <p className="text-xs font-semibold text-emerald-700 mt-0.5">{item.quantity}</p>

              <div className="space-y-1.5 mt-3 text-xs text-slate-600">
                <p className="flex items-center gap-1.5 truncate">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">{item.pickupLocation}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="font-medium text-amber-700">{item.expiryLabel}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Thermometer className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                  <span>{item.temperature}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setSelected(item)}
                  className="btn-ghost !py-2 !px-3 !text-xs"
                >
                  <Eye className="h-3.5 w-3.5" /> Details
                </button>
                <button
                  disabled={item.status !== 'Available'}
                  onClick={() => setReqTarget(item)}
                  className="btn-primary !py-2 !px-3 !text-xs"
                >
                  {item.status === 'Available' ? 'Request' : item.status}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.foodName || ''}
        subtitle={selected?.donorName}
        size="md"
      >
        {selected && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow">
              <SmartImage src={selected.image} alt={selected.foodName} aspectClass="aspect-[16/9]" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-[11px] text-slate-500">Quantity</p>
                <p className="font-bold text-emerald-900">{selected.quantity}</p>
              </div>
              <div className="rounded-xl bg-sky-50 p-3">
                <p className="text-[11px] text-slate-500">Servings</p>
                <p className="font-bold text-sky-900 flex items-center gap-1"><Users className="h-4 w-4" /> {selected.servings} meals</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 col-span-2 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-[11px] text-slate-500">Pickup Location</p>
                  <p className="font-semibold text-slate-800">{selected.pickupLocation} ({selected.distanceKm} km away)</p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Prepared</p>
                <p className="font-semibold text-slate-800">{selected.preparedAt}</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <p className="text-[11px] text-amber-700">Expiry Window</p>
                <p className="font-bold text-amber-900">{selected.expiryLabel}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 col-span-2 flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600" />
                <span className="font-semibold text-slate-800">Donor Contact: {selected.contactPhone}</span>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button onClick={() => setSelected(null)} className="btn-ghost">Close</button>
              {selected.status === 'Available' && (
                <button
                  onClick={() => {
                    const target = selected;
                    setSelected(null);
                    setReqTarget(target);
                  }}
                  className="btn-primary"
                >
                  Request Donation
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Request Donation Modal */}
      <Modal
        open={!!reqTarget}
        onClose={() => setReqTarget(null)}
        title="Request Food Donation"
        subtitle="Creates a live pickup request inside the NGO Portal."
        size="sm"
      >
        {reqTarget && (
          <form onSubmit={handleConfirmRequest} className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
              <SmartImage src={reqTarget.image} alt={reqTarget.foodName} aspectClass="w-16 h-16" containerClassName="w-16 h-16 rounded-xl shrink-0" />
              <div>
                <p className="font-bold text-slate-900 text-sm">{reqTarget.foodName}</p>
                <p className="text-xs text-emerald-700 font-semibold">{reqTarget.servings} meals · {reqTarget.donorName}</p>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Recipient NGO / Shelter</label>
              <select className="input-field" value={ngoName} onChange={(e) => setNgoName(e.target.value)}>
                <option>Akshaya Hope Foundation</option>
                <option>SevaBhojan Community Kitchen</option>
                <option>Grace Food Bank</option>
                <option>Udhavum Hands Trust</option>
                <option>Aarambam Relief Network</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Preferred Pickup Time</label>
              <input
                type="text"
                required
                className="input-field"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                placeholder="e.g., 06:30 PM"
              />
            </div>
            <div className="flex justify-end gap-2.5">
              <button type="button" onClick={() => setReqTarget(null)} className="btn-ghost">Cancel</button>
              <button type="submit" className="btn-primary">
                <CheckCircle2 className="h-4 w-4" /> Confirm Request
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
