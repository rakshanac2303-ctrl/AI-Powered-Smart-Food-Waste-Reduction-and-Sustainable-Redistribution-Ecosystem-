import React from 'react';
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
  BarChart3,
  Download,
  Printer,
  CloudOff,
  Droplets,
  Trees,
  UtensilsCrossed,
  FileJson,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { MONTHLY_WASTE_TREND, REGION_IMPACT_DATA } from '../data/seedData';
import { IMG } from '../data/images';
import { categoryColor, exportToCSV, exportToJSON } from '../utils/helpers';
import { FoodCategory } from '../types';

export const AnalyticsPage: React.FC = () => {
  const { inventory, wasteRecords, pushToast } = useApp();

  const totalCo2SavedTonnes = (
    MONTHLY_WASTE_TREND.reduce((s, m) => s + m.co2SavedKg, 0) / 1000
  ).toFixed(1);
  const totalRescuedKg = MONTHLY_WASTE_TREND.reduce((s, m) => s + m.rescuedKg, 0);
  const waterSavedMillionL = ((totalRescuedKg * 1000) / 1_000_000).toFixed(1);
  const treesEquivalent = Math.round(Number(totalCo2SavedTonnes) * 46);

  const categoryBreakdown: { name: FoodCategory; count: number; meals: number; img: string; color: string }[] = [
    {
      name: 'Indian Food',
      count: inventory.filter((i) => i.category === 'Indian Food').length,
      meals: inventory.filter((i) => i.category === 'Indian Food').reduce((s, i) => s + i.estimatedMeals, 0),
      img: IMG.vegMeals,
      color: categoryColor('Indian Food'),
    },
    {
      name: 'Fruits',
      count: inventory.filter((i) => i.category === 'Fruits').length,
      meals: inventory.filter((i) => i.category === 'Fruits').reduce((s, i) => s + i.estimatedMeals, 0),
      img: IMG.apples,
      color: categoryColor('Fruits'),
    },
    {
      name: 'Vegetables',
      count: inventory.filter((i) => i.category === 'Vegetables').length,
      meals: inventory.filter((i) => i.category === 'Vegetables').reduce((s, i) => s + i.estimatedMeals, 0),
      img: IMG.carrots,
      color: categoryColor('Vegetables'),
    },
    {
      name: 'Bakery & Dairy',
      count: inventory.filter((i) => i.category === 'Bakery & Dairy').length,
      meals: inventory.filter((i) => i.category === 'Bakery & Dairy').reduce((s, i) => s + i.estimatedMeals, 0),
      img: IMG.bakery,
      color: categoryColor('Bakery & Dairy'),
    },
    {
      name: 'Packaged & Raw',
      count: inventory.filter((i) => i.category === 'Packaged & Raw').length,
      meals: inventory.filter((i) => i.category === 'Packaged & Raw').reduce((s, i) => s + i.estimatedMeals, 0),
      img: IMG.rawIngredients,
      color: categoryColor('Packaged & Raw'),
    },
  ];

  const handleExportCSV = () => {
    exportToCSV('annasetu-impact-report.csv', MONTHLY_WASTE_TREND);
    pushToast('Downloaded CSV sustainability report');
  };

  const handleExportJSON = () => {
    exportToJSON('annasetu-full-report.json', {
      generatedAt: new Date().toISOString(),
      monthlyTrend: MONTHLY_WASTE_TREND,
      regionImpact: REGION_IMPACT_DATA,
      inventoryCount: inventory.length,
      wasteRecordsCount: wasteRecords.length,
    });
    pushToast('Downloaded JSON analytics snapshot');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="ESG & Climate Intelligence"
        icon={BarChart3}
        title="Analytics & Sustainability Reports"
        description="Executive visual insights across food waste reduction, regional redistribution performance, category recovery, and environmental impact."
        actions={
          <div className="flex flex-wrap gap-2 no-print">
            <button onClick={handleExportCSV} className="btn-secondary">
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button onClick={handleExportJSON} className="btn-secondary">
              <FileJson className="h-4 w-4" /> JSON
            </button>
            <button onClick={() => window.print()} className="btn-primary">
              <Printer className="h-4 w-4" /> Print Report
            </button>
          </div>
        }
      />

      {/* Environmental Impact Hero KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="CO₂ Emissions Avoided" value={`${totalCo2SavedTonnes} T`} trend="+34%" subtitle="6-month cumulative" icon={CloudOff} tone="emerald" />
        <StatCard title="Water Conserved" value={`${waterSavedMillionL}M L`} trend="+28%" subtitle="Embedded farm water" icon={Droplets} tone="sky" />
        <StatCard title="Meals Rescued" value="42,320" trend="+41%" subtitle="Across 5 city clusters" icon={UtensilsCrossed} tone="amber" />
        <StatCard title="Trees Equivalent" value={treesEquivalent.toLocaleString()} subtitle="Carbon offset parity" icon={Trees} tone="teal" />
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 glass-card p-6">
          <h2 className="font-display font-bold text-lg text-slate-900">CO₂ Savings & Food Recovery Trajectory</h2>
          <p className="text-xs text-slate-500 mb-4">Cumulative climate impact (kg CO₂ avoided vs kg food rescued)</p>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_WASTE_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="co2SavedKg" name="CO₂ Saved (kg)" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#co2Grad)" />
                <Area type="monotone" dataKey="rescuedKg" name="Food Rescued (kg)" stroke="#10b981" strokeWidth={2.5} fill="url(#resGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 glass-card p-6">
          <h2 className="font-display font-bold text-lg text-slate-900">Meals Saved by Region</h2>
          <p className="text-xs text-slate-500 mb-4">Top-performing South India clusters</p>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGION_IMPACT_DATA} layout="vertical" margin={{ top: 5, right: 18, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="region" width={82} tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="meals" name="Meals Served" fill="#059669" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Visual Cards + Donut */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Food Category Impact Gallery</h2>
              <p className="text-xs text-slate-500">Tracked lots and estimated meals across all food types</p>
            </div>
            <Sparkles className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {categoryBreakdown.map((c) => (
              <div key={c.name} className="rounded-2xl overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-card-hover transition-all">
                <SmartImage src={c.img} alt={c.name} aspectClass="aspect-square" />
                <div className="p-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <p className="text-xs font-bold text-slate-900 truncate">{c.name}</p>
                  </div>
                  <p className="text-lg font-display font-extrabold text-slate-900 mt-1">{c.meals.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500">est. meals · {c.count} lots</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-6 flex flex-col">
          <h3 className="font-display font-bold text-lg text-slate-900">Meals Share by Category</h3>
          <p className="text-xs text-slate-500 mb-2">Relative meal volume contribution</p>
          <div className="h-[220px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryBreakdown} dataKey="meals" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={84} paddingAngle={3}>
                  {categoryBreakdown.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Environmental Banner */}
      <div className="rounded-3xl overflow-hidden relative shadow-card-hover">
        <SmartImage src={IMG.sustainableFarm} alt="Sustainable organic agriculture" aspectClass="aspect-[21/6] min-h-[190px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/75 to-emerald-900/35 p-6 sm:p-10 flex flex-col justify-center text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-lime-300">Circular Sustainability Score: 96 / 100</p>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1 max-w-xl">
            Every Rescued Meal Closes the Loop Between Farmers, Kitchens & Communities
          </h3>
          <p className="text-sm text-emerald-100 mt-2 max-w-lg">
            AnnaSetu AI aligns directly with UN SDG 2 (Zero Hunger) and UN SDG 12.3 (Halving Global Food Waste).
          </p>
        </div>
      </div>
    </div>
  );
};
