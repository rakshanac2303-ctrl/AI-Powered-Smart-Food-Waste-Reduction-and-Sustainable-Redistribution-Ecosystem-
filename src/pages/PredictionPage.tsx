import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  BrainCircuit,
  Sparkles,
  TrendingUp,
  Scale,
  CheckCircle2,
  BookmarkPlus,
  CloudSun,
  CalendarDays,
  UtensilsCrossed,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { IMG } from '../data/images';
import { FoodCategory } from '../types';
import { categoryBadgeClasses } from '../utils/helpers';

const CATEGORY_CARDS: { category: FoodCategory; label: string; accuracy: string; img: string; avgSurplusCut: string }[] = [
  { category: 'Indian Food', label: 'Idli, Dosa, Biryani & Meals', accuracy: '95.4%', img: IMG.dosa, avgSurplusCut: '-42%' },
  { category: 'Fruits', label: 'Mangoes, Apples, Bananas', accuracy: '92.8%', img: IMG.mangoes, avgSurplusCut: '-36%' },
  { category: 'Vegetables', label: 'Tomatoes, Carrots, Greens', accuracy: '94.1%', img: IMG.carrots, avgSurplusCut: '-39%' },
  { category: 'Bakery & Dairy', label: 'Bread, Milk, Cakes & Curd', accuracy: '91.6%', img: IMG.bakery, avgSurplusCut: '-33%' },
  { category: 'Packaged & Raw', label: 'Grains, Lentils & Preserves', accuracy: '96.2%', img: IMG.rawIngredients, avgSurplusCut: '-29%' },
];

const DISH_OPTIONS: { name: string; category: FoodCategory; img: string; baseline: number }[] = [
  { name: 'Idli & Sambar Breakfast', category: 'Indian Food', img: IMG.idli, baseline: 92 },
  { name: 'Masala Dosa Platter', category: 'Indian Food', img: IMG.dosa, baseline: 78 },
  { name: 'Vegetable Biryani', category: 'Indian Food', img: IMG.biryani, baseline: 115 },
  { name: 'South Indian Rice & Veg Meals', category: 'Indian Food', img: IMG.vegMeals, baseline: 140 },
  { name: 'Chapati & Vegetable Curry', category: 'Indian Food', img: IMG.chapati, baseline: 84 },
  { name: 'Ghee Ven Pongal', category: 'Indian Food', img: IMG.pongal, baseline: 68 },
  { name: 'Fresh Fruits Bowl Mix', category: 'Fruits', img: IMG.fruitSurplus, baseline: 52 },
  { name: 'Farm Vegetables Prep Lot', category: 'Vegetables', img: IMG.tomatoes, baseline: 96 },
  { name: 'Artisan Bread & Milk Kit', category: 'Bakery & Dairy', img: IMG.bread, baseline: 64 },
];

const HOURLY_CURVE = [
  { slot: '7 AM', predicted: 85, actual: 82 },
  { slot: '9 AM', predicted: 112, actual: 108 },
  { slot: '12 PM', predicted: 178, actual: 172 },
  { slot: '2 PM', predicted: 132, actual: 129 },
  { slot: '5 PM', predicted: 74, actual: 76 },
  { slot: '8 PM', predicted: 146, actual: 142 },
];

export const PredictionPage: React.FC = () => {
  const { predictions, addPrediction } = useApp();

  const [selectedDish, setSelectedDish] = useState(DISH_OPTIONS[0].name);
  const [mealSlot, setMealSlot] = useState<'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner'>('Breakfast');
  const [dayType, setDayType] = useState<'Weekday' | 'Weekend' | 'Festival / Event'>('Weekday');
  const [weather, setWeather] = useState<'Sunny' | 'Rainy' | 'Mild'>('Sunny');
  const [expectedGuests, setExpectedGuests] = useState(320);

  const dishObj = DISH_OPTIONS.find((d) => d.name === selectedDish) || DISH_OPTIONS[0];

  const sim = useMemo(() => {
    const guestFactor = expectedGuests / 300;
    const dayFactor = dayType === 'Festival / Event' ? 1.28 : dayType === 'Weekend' ? 1.12 : 1.0;
    const weatherFactor = weather === 'Rainy' ? 0.86 : weather === 'Sunny' ? 1.04 : 1.0;
    const slotFactor = mealSlot === 'Lunch' ? 1.18 : mealSlot === 'Dinner' ? 1.08 : mealSlot === 'Snacks' ? 0.72 : 0.95;

    const historical = Math.round(dishObj.baseline * guestFactor);
    const predicted = Math.max(12, Math.round(dishObj.baseline * guestFactor * dayFactor * weatherFactor * slotFactor));
    const safetyBuffer = Math.max(2, Math.round(predicted * 0.05));
    const recommendedPrep = predicted + safetyBuffer;
    const unoptimizedPrep = Math.round(historical * 1.22);
    const predictedSurplus = safetyBuffer;
    const wastePreventedKg = Math.max(4, unoptimizedPrep - recommendedPrep);
    const confidence = Math.min(97, Math.max(87, 94 - (dayType === 'Festival / Event' ? 3 : 0) - (weather === 'Rainy' ? 1 : 0)));

    const recommendation =
      dayType === 'Festival / Event'
        ? `Surge expected (+${Math.round((dayFactor - 1) * 100)}%). Prepare ${recommendedPrep} kg in two staggered batches to keep surplus near ${predictedSurplus} kg.`
        : weather === 'Rainy'
        ? `Rainy weather reduces footfall (~14%). Lower batch prep to ${recommendedPrep} kg and divert surplus raw veggies early.`
        : `Optimal balance achieved: preparing ${recommendedPrep} kg prevents ~${wastePreventedKg} kg of overproduction vs traditional estimation.`;

    return {
      historical,
      predicted,
      recommendedPrep,
      predictedSurplus,
      unoptimizedPrep,
      wastePreventedKg,
      confidence,
      recommendation,
    };
  }, [dishObj, mealSlot, dayType, weather, expectedGuests]);

  const compareChart = [
    { metric: 'Traditional Prep', kg: sim.unoptimizedPrep },
    { metric: 'Historical Avg', kg: sim.historical },
    { metric: 'AI Demand', kg: sim.predicted },
    { metric: 'Recommended', kg: sim.recommendedPrep },
    { metric: 'Est. Surplus', kg: sim.predictedSurplus },
  ];

  const handleSave = () => {
    addPrediction({
      dishName: dishObj.name,
      category: dishObj.category,
      mealSlot,
      dayType,
      weather,
      historicalDemandKg: sim.historical,
      predictedDemandKg: sim.predicted,
      recommendedPrepKg: sim.recommendedPrep,
      predictedSurplusKg: sim.predictedSurplus,
      confidence: sim.confidence,
      image: dishObj.img,
      createdAt: 'Just now',
      recommendation: sim.recommendation,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="AI Forecasting Studio"
        icon={BrainCircuit}
        title="AI Food Demand & Surplus Prediction"
        description="Simulate meal demand using weather, crowd size, and event schedules to get exact preparation recommendations and eliminate overproduction."
        actions={
          <button onClick={handleSave} className="btn-primary">
            <BookmarkPlus className="h-4 w-4" />
            Save Forecast Snapshot
          </button>
        }
      />

      {/* Food Category Photos Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CATEGORY_CARDS.map((c) => (
          <div
            key={c.category}
            onClick={() => {
              const firstDish = DISH_OPTIONS.find((d) => d.category === c.category);
              if (firstDish) setSelectedDish(firstDish.name);
            }}
            className={`group cursor-pointer rounded-2xl overflow-hidden bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
              dishObj.category === c.category ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-slate-100'
            }`}
          >
            <div className="relative">
              <SmartImage src={c.img} alt={c.category} aspectClass="aspect-[16/10]" className="group-hover:scale-105" />
              <span className="absolute top-2.5 right-2.5 rounded-full bg-emerald-600/95 text-white px-2.5 py-0.5 text-[10px] font-bold">
                {c.accuracy} Acc
              </span>
            </div>
            <div className="p-3.5">
              <p className="font-display font-bold text-sm text-slate-900">{c.category}</p>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">{c.label}</p>
              <p className="text-xs font-bold text-emerald-700 mt-1.5">Avg surplus cut: {c.avgSurplusCut}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Simulator + Result Illustration */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Controls */}
        <div className="lg:col-span-5 glass-card p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white flex items-center justify-center shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Demand Simulator</h2>
              <p className="text-xs text-slate-500">Adjust variables to recompute AI output live</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <UtensilsCrossed className="h-3.5 w-3.5 text-emerald-600" /> Dish / Category Lot
              </label>
              <select
                value={selectedDish}
                onChange={(e) => setSelectedDish(e.target.value)}
                className="input-field"
              >
                {DISH_OPTIONS.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name} ({d.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Meal Slot</label>
                <select
                  value={mealSlot}
                  onChange={(e) => setMealSlot(e.target.value as typeof mealSlot)}
                  className="input-field"
                >
                  <option>Breakfast</option>
                  <option>Lunch</option>
                  <option>Snacks</option>
                  <option>Dinner</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-emerald-600" /> Day Type
                </label>
                <select
                  value={dayType}
                  onChange={(e) => setDayType(e.target.value as typeof dayType)}
                  className="input-field"
                >
                  <option>Weekday</option>
                  <option>Weekend</option>
                  <option>Festival / Event</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <CloudSun className="h-3.5 w-3.5 text-amber-500" /> Weather Forecast
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Sunny', 'Mild', 'Rainy'] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeather(w)}
                    className={`rounded-xl py-2.5 text-xs font-bold border transition-all ${
                      weather === w
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">Expected Headcount</label>
                <span className="text-sm font-extrabold text-emerald-700">{expectedGuests} diners</span>
              </div>
              <input
                type="range"
                min={100}
                max={800}
                step={20}
                value={expectedGuests}
                onChange={(e) => setExpectedGuests(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>100</span>
                <span>450</span>
                <span>800</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 p-4 text-white">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-100 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 text-lime-300" /> AI Action Insight ({sim.confidence}% Confidence)
            </div>
            <p className="text-sm mt-2 leading-relaxed">{sim.recommendation}</p>
          </div>
        </div>

        {/* Visual Output & Comparison Cards */}
        <div className="lg:col-span-7 space-y-5">
          {/* Hero Selected Dish Banner */}
          <div className="surface-card overflow-hidden grid sm:grid-cols-12">
            <div className="sm:col-span-5 relative">
              <SmartImage src={dishObj.img} alt={dishObj.name} aspectClass="aspect-[4/3] sm:h-full" containerClassName="h-full" />
              <span className="absolute top-3 left-3 badge-pill bg-white/95 text-emerald-800 shadow">
                {sim.confidence}% Match
              </span>
            </div>
            <div className="sm:col-span-7 p-5 flex flex-col justify-between">
              <div>
                <span className={`badge-pill !text-[10px] ${categoryBadgeClasses(dishObj.category)}`}>
                  {dishObj.category} · {mealSlot}
                </span>
                <h3 className="font-display font-extrabold text-xl text-slate-900 mt-2">{dishObj.name}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Scenario: {dayType} · {weather} · {expectedGuests} diners
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
                  <p className="text-[11px] font-semibold text-emerald-700">Recommended Prep</p>
                  <p className="font-display font-extrabold text-2xl text-emerald-900 mt-0.5">{sim.recommendedPrep} kg</p>
                </div>
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
                  <p className="text-[11px] font-semibold text-amber-700">Predicted Surplus</p>
                  <p className="font-display font-extrabold text-2xl text-amber-900 mt-0.5">{sim.predictedSurplus} kg</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Visual Comparison Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="surface-card p-4 border-l-4 border-l-sky-500">
              <p className="text-[11px] font-bold text-slate-500 uppercase">Predicted Demand</p>
              <p className="font-display font-extrabold text-2xl text-slate-900 mt-1">{sim.predicted} kg</p>
              <p className="text-[11px] text-sky-600 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" /> Live AI Estimate
              </p>
            </div>
            <div className="surface-card p-4 border-l-4 border-l-slate-400">
              <p className="text-[11px] font-bold text-slate-500 uppercase">Historical Avg</p>
              <p className="font-display font-extrabold text-2xl text-slate-900 mt-1">{sim.historical} kg</p>
              <p className="text-[11px] text-slate-500 font-semibold mt-1 flex items-center gap-1">
                <Scale className="h-3.5 w-3.5" /> Past 30 Days
              </p>
            </div>
            <div className="surface-card p-4 border-l-4 border-l-emerald-500">
              <p className="text-[11px] font-bold text-slate-500 uppercase">Waste Prevented</p>
              <p className="font-display font-extrabold text-2xl text-emerald-700 mt-1">{sim.wastePreventedKg} kg</p>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> Saved vs Legacy
              </p>
            </div>
          </div>

          {/* Comparison Bar Chart */}
          <div className="glass-card p-5">
            <h3 className="font-display font-bold text-base text-slate-900 mb-3">
              Quantity Comparison (kg)
            </h3>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareChart} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Bar dataKey="kg" name="Quantity (kg)" radius={[8, 8, 0, 0]} fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Hourly Accuracy Chart + Saved Forecast Cards */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 surface-card p-6">
          <h3 className="font-display font-bold text-lg text-slate-900">AI Prediction vs Actual</h3>
          <p className="text-xs text-slate-500 mb-4">Hourly meal demand accuracy (kg)</p>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HOURLY_CURVE} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="slot" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="predicted" name="AI Predicted" stroke="#059669" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="actual" name="Actual Consumed" stroke="#0ea5e9" strokeWidth={2.5} strokeDasharray="4 4" dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 surface-card p-6">
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Recent Prediction Results</h3>
          <p className="text-xs text-slate-500 mb-4">Saved forecasts with recommended prep & surplus metrics</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {predictions.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-2xl border border-slate-100 bg-emerald-50/30 p-3.5 flex gap-3 hover:border-emerald-200 transition-all">
                <SmartImage src={p.image} alt={p.dishName} aspectClass="w-16 h-16" containerClassName="w-16 h-16 rounded-xl shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 truncate">{p.dishName}</p>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full">
                      {p.confidence}%
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{p.mealSlot} · {p.dayType} · {p.weather}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-[11px] font-semibold">
                    <span className="text-emerald-700">Prep: {p.recommendedPrepKg} kg</span>
                    <span className="text-amber-700">Surplus: {p.predictedSurplusKg} kg</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
