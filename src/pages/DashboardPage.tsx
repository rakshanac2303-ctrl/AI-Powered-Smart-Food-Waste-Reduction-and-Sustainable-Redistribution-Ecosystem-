import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Leaf,
  Package,
  HeartHandshake,
  CloudOff,
  Recycle,
  ArrowRight,
  BellRing,
  Sparkles,
  Plus,
  Clock,
  Share2,
  BrainCircuit,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { MONTHLY_WASTE_TREND, WEEKLY_RECOVERY_DATA } from '../data/seedData';
import {
  categoryColor,
  computeExpiryStatus,
  expiryBadgeClasses,
  formatShortDate,
} from '../utils/helpers';
import { FoodCategory } from '../types';

export const DashboardPage: React.FC = () => {
  const { inventory, wasteRecords, surplusListings, ngoRequests, activities, alerts, processingBatches } = useApp();

  const stats = useMemo(() => {
    const totalMeals = inventory.reduce((s, i) => s + i.estimatedMeals, 0);
    const expiringCount = inventory.filter((i) => {
      const st = computeExpiryStatus(i);
      return st === 'Urgent' || st === 'Expiring Soon';
    }).length;
    const totalWasteKg = wasteRecords.reduce((s, w) => s + w.quantityKg, 0);
    const activeDonations = ngoRequests.filter((r) => r.status !== 'Rejected').length;
    const processedKg = processingBatches.reduce((s, b) => s + b.outputKg, 0);
    return { totalMeals, expiringCount, totalWasteKg, activeDonations, processedKg };
  }, [inventory, wasteRecords, ngoRequests, processingBatches]);

  const categoryData = useMemo(() => {
    const cats: FoodCategory[] = ['Indian Food', 'Fruits', 'Vegetables', 'Bakery & Dairy', 'Packaged & Raw'];
    return cats.map((cat) => ({
      name: cat,
      value: inventory.filter((i) => i.category === cat).length,
      color: categoryColor(cat),
    }));
  }, [inventory]);

  const recentInventory = inventory.slice(0, 6);
  const openAlerts = alerts.filter((a) => !a.resolved).slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Executive Control Center"
        icon={Sparkles}
        title="Food Sustainability Dashboard"
        description="Real-time overview of inventory health, AI waste reduction, live NGO donations, and circular processing recovery."
        actions={
          <>
            <Link to="/prediction" className="btn-secondary">
              <BrainCircuit className="h-4 w-4" />
              Run AI Forecast
            </Link>
            <Link to="/inventory" className="btn-primary">
              <Plus className="h-4 w-4" />
              Add Food Item
            </Link>
          </>
        }
      />

      {/* Food-Themed Glassmorphism KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Tracked Meal Capacity"
          value={stats.totalMeals.toLocaleString()}
          trend="+18.4%"
          subtitle={`${inventory.length} active food lots`}
          icon={Package}
          tone="emerald"
        />
        <StatCard
          title="Active NGO Donations"
          value={stats.activeDonations}
          trend="+24.1%"
          subtitle={`${surplusListings.filter((s) => s.status === 'Available').length} surplus ready`}
          icon={HeartHandshake}
          tone="teal"
        />
        <StatCard
          title="CO₂ Emissions Saved"
          value="9.65 T"
          trend="+31.2%"
          subtitle="This month vs baseline"
          icon={CloudOff}
          tone="sky"
        />
        <StatCard
          title="Upcycled Output"
          value={`${stats.processedKg} kg`}
          trend="-59% waste"
          subtitle={`${stats.expiringCount} lots expiring soon`}
          icon={Recycle}
          tone="amber"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Waste Reduction Area Chart */}
        <div className="lg:col-span-8 glass-card p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">
                Food Waste Reduction & Rescue Trend
              </h2>
              <p className="text-xs text-slate-500">Monthly kg rescued vs processed vs remaining waste (Jul – Dec)</p>
            </div>
            <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
              <Leaf className="h-3.5 w-3.5" />
              59% Waste Cut
            </span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_WASTE_TREND} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRescued" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradProcessed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradWaste" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #d1fae5',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Area type="monotone" dataKey="rescuedKg" name="Rescued (kg)" stroke="#059669" strokeWidth={2.5} fill="url(#gradRescued)" />
                <Area type="monotone" dataKey="processedKg" name="Processed (kg)" stroke="#0ea5e9" strokeWidth={2.2} fill="url(#gradProcessed)" />
                <Area type="monotone" dataKey="wasteKg" name="Waste (kg)" stroke="#f59e0b" strokeWidth={2.2} fill="url(#gradWaste)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Food Category Distribution Donut Chart */}
        <div className="lg:col-span-4 glass-card p-5 sm:p-6 flex flex-col">
          <div className="mb-3">
            <h2 className="font-display font-bold text-lg text-slate-900">Category Distribution</h2>
            <p className="text-xs text-slate-500">Tracked food lots across 5 primary groups</p>
          </div>
          <div className="h-[220px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={86}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="#fff" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="font-medium text-slate-700">{c.name}</span>
                </div>
                <span className="font-bold text-slate-900">{c.value} lots</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activities + Weekly Bar + Smart Alerts */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Recent Donation Activities with Food Photos */}
        <div className="lg:col-span-5 surface-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Recent Donation Activity</h2>
              <p className="text-xs text-slate-500">Live transfers with verified dish photos</p>
            </div>
            <Link to="/ngo-portal" className="text-xs font-bold text-emerald-700 hover:underline">
              NGO Portal
            </Link>
          </div>
          <div className="space-y-3">
            {activities.slice(0, 6).map((act) => (
              <div
                key={act.id}
                className="flex items-center gap-3.5 p-2.5 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/40 transition-all"
              >
                <SmartImage
                  src={act.image}
                  alt={act.title}
                  aspectClass="w-14 h-14"
                  containerClassName="w-14 h-14 rounded-xl shrink-0 shadow-sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{act.title}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{act.subtitle}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {act.quantityLabel}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {act.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Stack: Weekly Recovery Bar Chart + Alerts */}
        <div className="lg:col-span-7 space-y-5">
          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900">Weekly Recovery Breakdown</h2>
                <p className="text-xs text-slate-500">Redistributed vs processed vs residual waste (kg)</p>
              </div>
              <Link to="/analytics" className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1">
                Full Report <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_RECOVERY_DATA} margin={{ top: 5, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #d1fae5', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="redistributed" name="Redistributed" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="processed" name="Processed" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="waste" name="Waste" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Priority Alerts Strip */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BellRing className="h-4.5 w-4.5 text-rose-500" />
                <h3 className="font-display font-bold text-base text-slate-900">Priority Expiry & AI Alerts</h3>
              </div>
              <Link to="/alerts" className="text-xs font-bold text-emerald-700 hover:underline">
                View all alerts
              </Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {openAlerts.map((al) => (
                <Link
                  key={al.id}
                  to={al.actionRoute || '/alerts'}
                  className="group rounded-2xl bg-white border border-slate-100 hover:border-amber-200 p-3 transition-all hover:shadow-card flex items-start gap-3"
                >
                  <SmartImage
                    src={al.image}
                    alt={al.title}
                    aspectClass="w-12 h-12"
                    containerClassName="w-12 h-12 rounded-xl shrink-0"
                  />
                  <div className="min-w-0">
                    <span
                      className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-md mb-1 ${
                        al.severity === 'Critical'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {al.severity}
                    </span>
                    <p className="text-xs font-bold text-slate-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                      {al.foodName || al.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Food Inventory Gallery */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900">Recent Food Inventory</h2>
            <p className="text-xs text-slate-500">Fresh dishes and produce monitored across connected kitchens</p>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/redistribution" className="btn-secondary !py-2 !px-3.5 !text-xs">
              <Share2 className="h-3.5 w-3.5" /> Redistribution Hub
            </Link>
            <Link to="/inventory" className="btn-primary !py-2 !px-3.5 !text-xs">
              Manage All ({inventory.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {recentInventory.map((item) => {
            const st = computeExpiryStatus(item);
            return (
              <Link
                to="/inventory"
                key={item.id}
                className="group rounded-2xl overflow-hidden border border-slate-100 bg-white hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    aspectClass="aspect-[4/3]"
                    className="group-hover:scale-105"
                  />
                  <span className={`absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${expiryBadgeClasses(st)}`}>
                    {st}
                  </span>
                </div>
                <div className="p-3 flex-1 flex flex-col">
                  <p className="text-xs font-bold text-slate-900 line-clamp-1">{item.name}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    {item.quantity} {item.unit}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-auto pt-1.5">
                    Exp: {formatShortDate(item.expiryDate)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
