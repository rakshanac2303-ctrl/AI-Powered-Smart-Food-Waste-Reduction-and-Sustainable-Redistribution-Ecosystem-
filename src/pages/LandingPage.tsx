import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Share2,
  HeartHandshake,
  Factory,
  BarChart3,
  ShieldCheck,
  Droplets,
  CloudOff,
  UtensilsCrossed,
  AlertTriangle,
  CheckCircle2,
  ChefHat,
  Truck,
  BellRing,
  Package,
  Trash2,
  LayoutDashboard,
  Settings,
} from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { IMG } from '../data/images';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const { inventory, surplusListings, partnerNgos } = useApp();

  const totalMealsAvailable = inventory.reduce((sum, i) => sum + i.estimatedMeals, 0);

  const features = [
    {
      title: 'AI Demand & Surplus Forecasting',
      desc: 'Predict exact kitchen demand using weather, day type, event schedules, and historical meal patterns to cut overproduction by up to 42%.',
      image: IMG.idli,
      route: '/prediction',
      icon: BrainCircuit,
      tag: '94.2% Accuracy',
    },
    {
      title: 'Live Smart Food Inventory',
      desc: 'Track Indian meals, fresh fruits, vegetables, dairy, and bakery lots with color-coded expiry alerts, cold-chain tags, and one-click actions.',
      image: IMG.tomatoes,
      route: '/inventory',
      icon: Package,
      tag: `${inventory.length} Tracked Lots`,
    },
    {
      title: 'Instant Surplus Redistribution',
      desc: 'Match safe, freshly cooked surplus meals and wholesale produce with verified community kitchens and shelters within minutes.',
      image: IMG.biryani,
      route: '/redistribution',
      icon: Share2,
      tag: `${surplusListings.length} Active Drops`,
    },
    {
      title: 'NGO Partner & Tracking Portal',
      desc: 'Coordinate donation acceptance, volunteer pickup dispatch, live temperature compliance, and end-to-end delivery proof.',
      image: IMG.foodDonation,
      route: '/ngo-portal',
      icon: HeartHandshake,
      tag: `${partnerNgos.length}+ Verified NGOs`,
    },
    {
      title: 'Circular Processing & Upcycling',
      desc: 'Route surplus fruits, vegetable trimmings, and day-old grains to jam making, dehydration, puree lines, and nutrient-rich vermicompost.',
      image: IMG.processingUnit,
      route: '/processing-unit',
      icon: Factory,
      tag: 'Zero Landfill',
    },
    {
      title: 'Impact Analytics & ESG Reports',
      desc: 'Visualize CO₂ emissions prevented, liters of water conserved, meals served, and export hackathon-ready sustainability reports.',
      image: IMG.sustainableFarm,
      route: '/analytics',
      icon: BarChart3,
      tag: 'Live Telemetry',
    },
  ];

  const foodShowcase = [
    { name: 'Idli & Sambar', tag: 'South Indian', img: IMG.idli },
    { name: 'Masala Dosa', tag: 'Breakfast', img: IMG.dosa },
    { name: 'Veg Biryani', tag: 'Rice Dish', img: IMG.biryani },
    { name: 'Rice & Veg Meals', tag: 'Thali', img: IMG.vegMeals },
    { name: 'Alphonso Mangoes', tag: 'Fresh Fruit', img: IMG.mangoes },
    { name: 'Red Apples', tag: 'Orchard', img: IMG.apples },
    { name: 'Farm Tomatoes', tag: 'Vegetable', img: IMG.tomatoes },
    { name: 'Artisan Bread', tag: 'Bakery', img: IMG.bread },
  ];

  const allModules = [
    { name: 'Landing Overview', path: '/', icon: Leaf },
    { name: 'Executive Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Food Inventory', path: '/inventory', icon: Package },
    { name: 'AI Food Prediction', path: '/prediction', icon: BrainCircuit },
    { name: 'Waste Tracking', path: '/waste-tracking', icon: Trash2 },
    { name: 'Redistribution Hub', path: '/redistribution', icon: Share2 },
    { name: 'NGO Portal', path: '/ngo-portal', icon: HeartHandshake },
    { name: 'Processing Unit', path: '/processing-unit', icon: Factory },
    { name: 'Analytics & Reports', path: '/analytics', icon: BarChart3 },
    { name: 'Community Kitchens', path: '/kitchens', icon: ChefHat },
    { name: 'Volunteers & Fleet', path: '/volunteers', icon: Truck },
    { name: 'Smart Expiry Alerts', path: '/alerts', icon: BellRing },
    { name: 'Settings & Profile', path: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f7fbf8] text-slate-800">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-emerald-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                AnnaSetu <span className="text-emerald-600">AI</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#awareness" className="hover:text-emerald-700 transition-colors">Awareness</a>
            <a href="#features" className="hover:text-emerald-700 transition-colors">Platform</a>
            <a href="#community" className="hover:text-emerald-700 transition-colors">Community</a>
            <a href="#modules" className="hover:text-emerald-700 transition-colors">All 13 Pages</a>
            <Link to="/inventory" className="hover:text-emerald-700 transition-colors">Inventory</Link>
            <Link to="/redistribution" className="hover:text-emerald-700 transition-colors">Donate</Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/ngo-portal" className="hidden sm:inline-flex btn-secondary !py-2 !px-4 !text-xs">
              NGO Portal
            </Link>
            <Link to="/dashboard" className="btn-primary !py-2 !px-4 !text-xs">
              Launch Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-900" />
        <div className="absolute inset-0 opacity-35">
          <SmartImage
            src={IMG.heroFood}
            alt="Fresh organic vegetables, fruits, and sustainable food redistribution"
            aspectClass="w-full h-full"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
            eager
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/92 via-emerald-950/78 to-emerald-900/45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs font-semibold text-emerald-100">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>AI-Powered Food Sustainability & Redistribution Ecosystem</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
              Turn Surplus Food Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-lime-200 to-amber-200">
                Shared Nourishment
              </span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 max-w-2xl leading-relaxed">
              Predict kitchen demand with AI, monitor fresh Indian meals, fruits, and vegetables in real time,
              redistribute safe surplus to verified NGOs in minutes, and upcycle remnants into compost and nutrition packs.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-emerald-900 shadow-xl hover:bg-emerald-50 transition-all hover:-translate-y-0.5"
              >
                Explore Live Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/redistribution"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/25 backdrop-blur-md border border-emerald-300/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-500/40 transition-all"
              >
                <HeartHandshake className="h-4 w-4 text-emerald-200" />
                Browse Surplus Food
              </Link>
            </div>

            {/* Hero Mini Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">42,320+</p>
                <p className="text-xs text-emerald-200/90 mt-0.5">Meals Redistributed</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-lime-200">94.2%</p>
                <p className="text-xs text-emerald-200/90 mt-0.5">AI Forecast Accuracy</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-amber-200">41.6 T</p>
                <p className="text-xs text-emerald-200/90 mt-0.5">CO₂ Avoided</p>
              </div>
            </div>
          </div>

          {/* Right Floating Food Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/30 bg-white/10 backdrop-blur-md p-2 animate-float">
              <SmartImage
                src={IMG.heroFood}
                alt="Colorful fresh vegetables and fruits prepared for sustainable distribution"
                aspectClass="aspect-[4/3]"
                containerClassName="rounded-2xl"
                eager
              />
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 text-slate-800 shadow-lg flex items-center gap-2.5">
                  <SmartImage
                    src={IMG.idli}
                    alt="Steamed idli and sambar"
                    aspectClass="w-11 h-11"
                    containerClassName="w-11 h-11 rounded-xl shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">140 Idli Plates</p>
                    <p className="text-[10px] font-semibold text-emerald-600">Matched · 1.8 km</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 text-slate-800 shadow-lg flex items-center gap-2.5">
                  <SmartImage
                    src={IMG.biryani}
                    alt="Fresh vegetable biryani"
                    aspectClass="w-11 h-11"
                    containerClassName="w-11 h-11 rounded-xl shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">Veg Biryani Lot</p>
                    <p className="text-[10px] font-semibold text-amber-600">120 Meals Ready</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE FOOD GALLERY STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="glass-card-strong p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3 px-1">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Live Tracked Food Categories ({totalMealsAvailable.toLocaleString()} Estimated Meals in System)
            </p>
            <Link to="/inventory" className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1">
              View all items <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {foodShowcase.map((item) => (
              <Link
                to="/inventory"
                key={item.name}
                className="group rounded-2xl overflow-hidden border border-emerald-100/80 bg-white hover:shadow-card-hover transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <SmartImage
                    src={item.img}
                    alt={item.name}
                    aspectClass="aspect-square"
                    className="group-hover:scale-110"
                  />
                </div>
                <div className="p-2 text-center">
                  <p className="text-[11px] font-bold text-slate-800 truncate">{item.name}</p>
                  <p className="text-[10px] text-emerald-600 font-medium">{item.tag}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD WASTE AWARENESS SECTION */}
      <section id="awareness" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden shadow-card-hover border border-white">
                <SmartImage src={IMG.vegetableWaste} alt="Food waste awareness and organic vegetables" aspectClass="aspect-[4/5]" />
              </div>
              <div className="rounded-2xl bg-emerald-700 text-white p-5 shadow-lg">
                <CloudOff className="h-6 w-6 text-lime-300 mb-2" />
                <p className="font-display font-extrabold text-2xl">8–10%</p>
                <p className="text-xs text-emerald-100 mt-1">
                  of global greenhouse gas emissions originate from food that is wasted every year.
                </p>
              </div>
            </div>
            <div className="space-y-4 pt-6">
              <div className="rounded-2xl bg-amber-50 border border-amber-200/80 p-5 shadow-card">
                <AlertTriangle className="h-6 w-6 text-amber-600 mb-2" />
                <p className="font-display font-extrabold text-2xl text-slate-900">68M+ Tons</p>
                <p className="text-xs text-slate-600 mt-1">
                  Annual food wasted in India alone while millions seek nutritious daily meals.
                </p>
              </div>
              <div className="rounded-3xl overflow-hidden shadow-card-hover border border-white">
                <SmartImage src={IMG.fruitSurplus} alt="Ripe surplus fruits ready for rescue" aspectClass="aspect-[4/5]" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-200 px-3.5 py-1 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              Why Smart Redistribution Matters
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              One-Third of All Food Produced Is Lost Before Reaching a Plate
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Every wasted plate of rice, basket of tomatoes, or unsold tray of idlis represents wasted farmer labor,
              clean groundwater, energy, and avoidable methane emissions. AnnaSetu AI bridges the gap between
              surplus-heavy kitchens and hunger-facing communities with real-time intelligence.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: UtensilsCrossed, title: 'Prevent Overproduction', text: 'AI demand curves right-size breakfast, lunch, and event cooking before waste happens.', color: 'text-emerald-600 bg-emerald-50' },
                { icon: Droplets, title: 'Save Precious Water', text: 'Every 1 kg of rescued cooked meals saves ~1,000 liters of embedded agricultural water.', color: 'text-sky-600 bg-sky-50' },
                { icon: ShieldCheck, title: 'Verified Safe Transfers', text: 'Temperature checks, preparation timestamps, and FSSAI-inspired hygiene logs.', color: 'text-teal-600 bg-teal-50' },
                { icon: Factory, title: 'Closed-Loop Processing', text: 'Unfit-for-donation produce transforms into fruit jams, purees, and organic compost.', color: 'text-violet-600 bg-violet-50' },
              ].map((item) => (
                <div key={item.title} className="surface-card p-4 flex gap-3.5">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS WITH REAL IMAGES */}
      <section id="features" className="bg-gradient-to-b from-white via-emerald-50/40 to-white py-20 border-y border-emerald-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Complete Food-Tech Platform
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              End-to-End Sustainability Powered by AI
            </h2>
            <p className="text-slate-600 mt-3">
              From smart kitchen forecasting to last-mile NGO delivery and circular food upcycling.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  to={f.route}
                  key={f.title}
                  className="group surface-card-hover overflow-hidden flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <SmartImage
                      src={f.image}
                      alt={f.title}
                      aspectClass="aspect-[16/10]"
                      className="group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-emerald-800 shadow-sm">
                      {f.tag}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {f.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">{f.desc}</p>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                      <span>Open module</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY KITCHENS & FOOD DONATION SECTION */}
      <section id="community" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <HeartHandshake className="h-3.5 w-3.5" />
              Community Impact in Action
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Connecting Kitchens, Volunteers & Food Banks Seamlessly
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Our real-time network unites temple annadanam trusts, college canteens, hotels, and corporate cafeterias
              with verified community kitchens and electric cold-box delivery fleets.
            </p>
            <ul className="space-y-3">
              {[
                'Average 28-minute pickup-to-NGO matching time',
                'Dedicated insulated crates for South Indian hot meals & fresh produce',
                'Live beneficiary tracking and digital handover receipts',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/kitchens" className="btn-primary">
                Explore Community Kitchens
              </Link>
              <Link to="/volunteers" className="btn-secondary">
                Meet Volunteer Fleet
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden shadow-card-hover sm:col-span-2 relative group">
              <SmartImage
                src={IMG.communityKitchen}
                alt="Volunteers serving fresh meals in a modern community kitchen"
                aspectClass="aspect-[16/8]"
                className="group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Community Kitchen Network</p>
                  <p className="font-display font-bold text-xl mt-0.5">Daily nutritious hot meals reaching shelters on time</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card relative group">
              <SmartImage src={IMG.foodDonation} alt="Food bank donation boxes organized for distribution" aspectClass="aspect-[4/3]" className="group-hover:scale-105" />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow">
                <p className="text-xs font-bold text-slate-900">Verified Food Banks</p>
                <p className="text-[11px] text-emerald-700 font-medium">53 active redistribution hubs</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card relative group">
              <SmartImage src={IMG.foodDistribution} alt="Volunteers distributing fresh food packages" aspectClass="aspect-[4/3]" className="group-hover:scale-105" />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow">
                <p className="text-xs font-bold text-slate-900">Volunteer Food Drives</p>
                <p className="text-[11px] text-emerald-700 font-medium">200+ trained eco-volunteers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL 13 MODULES DIRECTORY */}
      <section id="modules" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-green-900 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Complete Ecosystem Architecture</p>
                <h2 className="font-display font-extrabold text-3xl mt-1">Explore All 13 Interactive Pages</h2>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-emerald-900 px-5 py-2.5 text-sm font-bold hover:bg-emerald-50 transition-colors shrink-0"
              >
                Open Full App <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {allModules.map((m, i) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={m.path}
                    to={m.path}
                    className="group rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md p-4 transition-all duration-200 hover:-translate-y-0.5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-emerald-300 group-hover:text-white transition-colors" />
                      <span className="text-[10px] font-bold text-emerald-200/70">#{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{m.name}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <Leaf className="h-4 w-4" />
            </div>
            <span className="font-display font-bold text-slate-900">AnnaSetu AI</span>
            <span>· Smart Food Sustainability Platform</span>
          </div>
          <p className="text-xs">Built for National-Level Hackathon Demonstration · 100% Responsive · All 13 Pages Live</p>
        </div>
      </footer>
    </div>
  );
};
