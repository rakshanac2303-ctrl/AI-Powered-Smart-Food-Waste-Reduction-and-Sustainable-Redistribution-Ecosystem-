import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Factory,
  Plus,
  Recycle,
  ArrowRight,
  IndianRupee,
  TrendingUp,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { IMG } from '../data/images';
import { ProcessingBatch } from '../types';
import { formatINR } from '../utils/helpers';

const STAGE_PROGRESS: Record<ProcessingBatch['stage'], number> = {
  Intake: 20,
  Sorting: 40,
  Processing: 65,
  Packaging: 85,
  Completed: 100,
};

const SHOWCASE_CARDS = [
  { title: 'Surplus Fruits', desc: 'Mangoes, bananas & apples → jams & dehydrated crisps', img: IMG.mangoes },
  { title: 'Fresh Vegetables', desc: 'Tomatoes & carrots → sterilized purees & soup bases', img: IMG.tomatoes },
  { title: 'Raw Materials', desc: 'Grains, lentils & spices → fortified khichdi packs', img: IMG.rawIngredients },
  { title: 'Eco Processing Line', desc: 'Stainless-steel food-safe upcycling facility', img: IMG.processingUnit },
  { title: 'Reusable By-Products', desc: 'Vegetable peels → rich organic vermicompost soil', img: IMG.compostByproduct },
];

export const ProcessingUnitPage: React.FC = () => {
  const { processingBatches, advanceBatchStage, addProcessingBatch } = useApp();
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    inputMaterial: '',
    inputCategory: 'Fruits' as ProcessingBatch['inputCategory'],
    inputKg: 100,
    outputProduct: 'Organic Fruit Jam & Pulp Jars',
    facilityLine: 'Unit A — Fruit Preserves Line',
    image: IMG.mangoes as string,
  });

  const stats = useMemo(() => {
    const totalIn = processingBatches.reduce((s, b) => s + b.inputKg, 0);
    const totalOut = processingBatches.reduce((s, b) => s + b.outputKg, 0);
    const valueINR = processingBatches.reduce((s, b) => s + b.valueRecoveredINR, 0);
    const avgYield = processingBatches.length
      ? Math.round(processingBatches.reduce((s, b) => s + b.yieldPercent, 0) / processingBatches.length)
      : 0;
    return { totalIn, totalOut, valueINR, avgYield };
  }, [processingBatches]);

  const yieldChart = processingBatches.map((b) => ({
    name: b.outputProduct.split(' ').slice(0, 2).join(' '),
    input: b.inputKg,
    output: b.outputKg,
  }));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.inputMaterial.trim()) return;
    const yieldPct = form.inputCategory === 'By-Products' ? 58 : form.inputCategory === 'Raw Materials' ? 92 : 76;
    const outputKg = Math.round((Number(form.inputKg) * yieldPct) / 100);
    addProcessingBatch({
      inputMaterial: form.inputMaterial,
      inputCategory: form.inputCategory,
      inputKg: Number(form.inputKg),
      outputProduct: form.outputProduct,
      outputKg,
      yieldPercent: yieldPct,
      stage: 'Intake',
      facilityLine: form.facilityLine,
      startedAt: 'Just now',
      etaCompletion: 'Today, 06:30 PM',
      valueRecoveredINR: outputKg * 190,
      image: form.image,
    });
    setShowAdd(false);
    setForm({ ...form, inputMaterial: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Circular Bio-Economy"
        icon={Factory}
        title="Food Processing & Upcycling Unit"
        description="Transform surplus fruits, vegetables, raw materials, and organic trimmings into high-value jams, purees, nutrition mixes, and farm-ready compost."
        actions={
          <button onClick={() => setShowAdd(true)} className="btn-primary">
            <Plus className="h-4 w-4" />
            New Processing Batch
          </button>
        }
      />

      {/* Processing Unit Hero Banner */}
      <div className="rounded-3xl overflow-hidden relative shadow-card-hover min-h-[240px]">
        <SmartImage src={IMG.processingUnit} alt="Modern sustainable food processing facility" aspectClass="aspect-[21/7] min-h-[240px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/60 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold mb-2">
            <Recycle className="h-3.5 w-3.5 text-lime-300" /> 5 Active Upcycling Lines
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl max-w-xl">
            From Surplus Produce to Shelf-Stable Value & Zero-Waste Soil
          </h2>
          <p className="text-sm text-emerald-100 mt-1 max-w-lg">
            Every kilogram unfit for immediate donation is recovered for nutrition or regenerative agriculture.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Input Surplus Intake" value={`${stats.totalIn} kg`} trend="+14.8%" subtitle="Across 5 lines" icon={Layers} tone="emerald" />
        <StatCard title="Upcycled Output" value={`${stats.totalOut} kg`} subtitle="Ready-to-ship goods" icon={Recycle} tone="teal" />
        <StatCard title="Average Yield Efficiency" value={`${stats.avgYield}%`} trend="+5.2%" subtitle="vs last quarter" icon={TrendingUp} tone="sky" />
        <StatCard title="Value Recovered" value={formatINR(stats.valueINR)} subtitle="Economic circularity" icon={IndianRupee} tone="amber" />
      </div>

      {/* 5 Category Material Photographs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {SHOWCASE_CARDS.map((c) => (
          <div key={c.title} className="group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
            <SmartImage src={c.img} alt={c.title} aspectClass="aspect-[4/3]" className="group-hover:scale-105" />
            <div className="p-3.5">
              <p className="font-display font-bold text-sm text-slate-900">{c.title}</p>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Active Batches + Yield Chart */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-slate-900">Active Upcycling Batches</h2>
            <span className="text-xs font-semibold text-emerald-700">{processingBatches.length} total runs</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {processingBatches.map((batch) => {
              const pct = STAGE_PROGRESS[batch.stage];
              return (
                <div key={batch.id} className="surface-card overflow-hidden flex flex-col">
                  <div className="flex gap-3.5 p-4">
                    <SmartImage src={batch.image} alt={batch.inputMaterial} aspectClass="w-20 h-20" containerClassName="w-20 h-20 rounded-2xl shrink-0" />
                    <div className="min-w-0 flex-1">
                      <span className="badge-pill !text-[10px] !py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {batch.inputCategory}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900 truncate mt-1">{batch.inputMaterial}</h3>
                      <p className="text-xs text-slate-500 truncate">→ {batch.outputProduct}</p>
                      <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                        {batch.inputKg} kg in · {batch.outputKg} kg out ({batch.yieldPercent}% yield)
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 space-y-2.5 mt-auto">
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="font-bold text-slate-700">Stage: {batch.stage}</span>
                        <span className="text-slate-500">{batch.etaCompletion}</span>
                      </div>
                      <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-800">{formatINR(batch.valueRecoveredINR)}</span>
                      {batch.stage === 'Completed' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                          <CheckCircle2 className="h-4 w-4" /> Completed
                        </span>
                      ) : (
                        <button
                          onClick={() => advanceBatchStage(batch.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-1.5 text-xs font-semibold transition-colors"
                        >
                          Advance Stage <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="glass-card p-5">
            <h3 className="font-display font-bold text-base text-slate-900">Input vs Output Yield (kg)</h3>
            <p className="text-xs text-slate-500 mb-4">Recovery efficiency per batch</p>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldChart} margin={{ top: 5, right: 5, left: -16, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} angle={-20} textAnchor="end" interval={0} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Bar dataKey="input" name="Input kg" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="output" name="Output kg" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="surface-card overflow-hidden">
            <SmartImage src={IMG.processed} alt="Jarred fruit preserves and processed food products" aspectClass="aspect-[16/9]" />
            <div className="p-4">
              <p className="font-display font-bold text-base text-slate-900">Ready Upcycled Goods</p>
              <p className="text-xs text-slate-500 mt-1">
                Organic fruit preserves, dehydrated snacks, tomato puree, and compost bags distributed back to partner farms and community pantries.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Batch Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Launch New Processing Batch" subtitle="Route surplus ingredients into circular production." size="md">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-emerald-100">
            <SmartImage src={form.image} alt="Input material preview" aspectClass="aspect-[16/7]" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">Input Material *</label>
              <input
                required
                className="input-field"
                value={form.inputMaterial}
                onChange={(e) => setForm({ ...form, inputMaterial: e.target.value })}
                placeholder="e.g., Surplus Ripe Bananas Lot"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Category</label>
              <select
                className="input-field"
                value={form.inputCategory}
                onChange={(e) => {
                  const val = e.target.value as ProcessingBatch['inputCategory'];
                  const imgMap = {
                    Fruits: IMG.mangoes,
                    Vegetables: IMG.tomatoes,
                    'Raw Materials': IMG.rawIngredients,
                    'Prepared Surplus': IMG.leftoverRice,
                    'By-Products': IMG.compostByproduct,
                  };
                  setForm({ ...form, inputCategory: val, image: imgMap[val] });
                }}
              >
                <option>Fruits</option>
                <option>Vegetables</option>
                <option>Raw Materials</option>
                <option>Prepared Surplus</option>
                <option>By-Products</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Input Weight (kg)</label>
              <input
                type="number"
                min={10}
                required
                className="input-field"
                value={form.inputKg}
                onChange={(e) => setForm({ ...form, inputKg: Number(e.target.value) })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">Target Output Product</label>
              <input
                required
                className="input-field"
                value={form.outputProduct}
                onChange={(e) => setForm({ ...form, outputProduct: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">Facility Line</label>
              <select
                className="input-field"
                value={form.facilityLine}
                onChange={(e) => setForm({ ...form, facilityLine: e.target.value })}
              >
                <option>Unit A — Fruit Preserves Line</option>
                <option>Unit B — Sauce & Puree Line</option>
                <option>Unit C — Bio-Compost Chamber</option>
                <option>Unit D — Dry Nutrition Line</option>
                <option>Unit E — Upcycle Reactor</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="btn-ghost">Cancel</button>
            <button type="submit" className="btn-primary">Start Batch</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
