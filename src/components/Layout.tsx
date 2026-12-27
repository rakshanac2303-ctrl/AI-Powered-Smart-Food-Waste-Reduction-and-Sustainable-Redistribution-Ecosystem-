import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Leaf,
  LayoutDashboard,
  Package,
  BrainCircuit,
  Trash2,
  Share2,
  HeartHandshake,
  Factory,
  BarChart3,
  ChefHat,
  Truck,
  BellRing,
  Settings,
  Home,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface NavItem {
  label: string;
  path: string;
  icon: React.FC<{ className?: string }>;
  group: string;
  badgeKey?: 'alerts' | 'ngo' | 'surplus';
}

export const ALL_NAV_ITEMS: NavItem[] = [
  { label: 'Home Overview', path: '/', icon: Home, group: 'Platform' },
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, group: 'Platform' },
  { label: 'Food Inventory', path: '/inventory', icon: Package, group: 'Food Operations' },
  { label: 'AI Food Prediction', path: '/prediction', icon: BrainCircuit, group: 'Food Operations' },
  { label: 'Waste Tracking', path: '/waste-tracking', icon: Trash2, group: 'Food Operations' },
  { label: 'Redistribution', path: '/redistribution', icon: Share2, group: 'Redistribution', badgeKey: 'surplus' },
  { label: 'NGO Portal', path: '/ngo-portal', icon: HeartHandshake, group: 'Redistribution', badgeKey: 'ngo' },
  { label: 'Processing Unit', path: '/processing-unit', icon: Factory, group: 'Redistribution' },
  { label: 'Analytics & Reports', path: '/analytics', icon: BarChart3, group: 'Ecosystem & Impact' },
  { label: 'Community Kitchens', path: '/kitchens', icon: ChefHat, group: 'Ecosystem & Impact' },
  { label: 'Volunteers & Fleet', path: '/volunteers', icon: Truck, group: 'Ecosystem & Impact' },
  { label: 'Smart Alerts', path: '/alerts', icon: BellRing, group: 'System', badgeKey: 'alerts' },
  { label: 'Settings & Profile', path: '/settings', icon: Settings, group: 'System' },
];

const GROUPS = ['Platform', 'Food Operations', 'Redistribution', 'Ecosystem & Impact', 'System'];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const location = useLocation();
  const { alerts, ngoRequests, surplusListings } = useApp();

  const unreadAlerts = alerts.filter((a) => !a.resolved).length;
  const pendingNgo = ngoRequests.filter((r) => r.status === 'Pending').length;
  const availableSurplus = surplusListings.filter((s) => s.status === 'Available').length;

  const badgeCount = (key?: NavItem['badgeKey']) => {
    if (key === 'alerts') return unreadAlerts;
    if (key === 'ngo') return pendingNgo;
    if (key === 'surplus') return availableSurplus;
    return 0;
  };

  const filteredItems = navSearch.trim()
    ? ALL_NAV_ITEMS.filter((it) => it.label.toLowerCase().includes(navSearch.toLowerCase()))
    : ALL_NAV_ITEMS;

  const currentNav = ALL_NAV_ITEMS.find((it) => it.path === location.pathname);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white/95 backdrop-blur-xl border-r border-emerald-100/80">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-emerald-100/70">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setSidebarOpen(false)}>
          <div className="relative h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 flex items-center justify-center text-white shadow-lg shadow-emerald-600/25 transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-amber-400 border-2 border-white" />
          </div>
          <div>
            <p className="font-display font-extrabold text-lg text-slate-900 leading-none tracking-tight">
              AnnaSetu <span className="text-emerald-600">AI</span>
            </p>
            <p className="text-[11px] font-medium text-emerald-700/80 mt-0.5">
              Zero-Waste Ecosystem
            </p>
          </div>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-emerald-50"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Filter */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Jump to page..."
            className="w-full rounded-xl bg-emerald-50/70 border border-emerald-100 pl-9 pr-3 py-2 text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        {GROUPS.map((group) => {
          const groupItems = filteredItems.filter((it) => it.group === group);
          if (!groupItems.length) return null;
          return (
            <div key={group}>
              <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {group}
              </p>
              <div className="space-y-0.5">
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  const count = badgeCount(item.badgeKey);
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20'
                            : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-800'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-110 ${
                                isActive ? 'text-white' : 'text-emerald-600/80'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {count > 0 && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                isActive
                                  ? 'bg-white/25 text-white'
                                  : item.badgeKey === 'alerts'
                                  ? 'bg-rose-100 text-rose-700'
                                  : item.badgeKey === 'ngo'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {count}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Eco Card */}
      <div className="p-4 border-t border-emerald-100/70">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/10" />
          <div className="absolute -left-3 -bottom-6 h-16 w-16 rounded-full bg-emerald-400/20" />
          <div className="relative">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Live AI Active
            </div>
            <p className="mt-2 text-sm font-bold font-display">13 Connected Hubs</p>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-relaxed">
              94.2% prediction accuracy reducing daily food surplus across kitchens.
            </p>
            <Link
              to="/prediction"
              onClick={() => setSidebarOpen(false)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-amber-200 transition-colors"
            >
              Run Forecast <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Glass Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-xl border-b border-emerald-100/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden h-10 w-10 rounded-xl border border-emerald-200/80 bg-white flex items-center justify-center text-emerald-700 hover:bg-emerald-50 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span>AnnaSetu AI</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-emerald-700 font-semibold truncate">
                  {currentNav?.group || 'Ecosystem'}
                </span>
              </div>
              <p className="font-display font-bold text-slate-900 text-sm sm:text-base truncate">
                {currentNav?.label || 'Dashboard'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>AI Monitoring Live</span>
            </div>

            <Link
              to="/alerts"
              className="relative h-10 w-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all"
              title="Smart Expiry Alerts"
            >
              <BellRing className="h-[18px] w-[18px]" />
              {unreadAlerts > 0 && (
                <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {unreadAlerts}
                </span>
              )}
            </Link>

            <Link
              to="/redistribution"
              className="hidden sm:inline-flex btn-primary !py-2 !px-4 !text-xs"
            >
              <Share2 className="h-3.5 w-3.5" />
              Donate Surplus
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        {/* Compact Footer */}
        <footer className="border-t border-emerald-100/80 bg-white/60 px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 no-print">
          <div className="flex items-center gap-2">
            <Leaf className="h-3.5 w-3.5 text-emerald-600" />
            <span className="font-semibold text-slate-700">AnnaSetu AI</span>
            <span>· Smart Food Waste Reduction & Sustainable Redistribution Ecosystem</span>
          </div>
          <span>All 13 modules operational · Hackathon Edition 2026</span>
        </footer>
      </div>
    </div>
  );
};
