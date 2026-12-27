import React, { useState } from 'react';
import {
  Settings,
  Save,
  RotateCcw,
  ShieldCheck,
  Bell,
  Sliders,
  Cpu,
  Wifi,
  Leaf,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { SEED_SETTINGS } from '../data/seedData';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useApp();
  const [form, setForm] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Ecosystem Configuration"
        icon={Settings}
        title="Settings & Organization Profile"
        description="Configure AI forecasting sensitivity, expiry alert thresholds, notification channels, sustainability targets, and connected IoT sensor status."
        actions={
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setForm(SEED_SETTINGS);
            }}
            className="btn-secondary"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </button>
        }
      />

      <form onSubmit={handleSave} className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-5">
          {/* Org Profile */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Leaf className="h-5 w-5" />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900">Organization Details</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Organization Name</label>
                <input
                  className="input-field"
                  value={form.organizationName}
                  onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Primary Region Cluster</label>
                <input
                  className="input-field"
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Operations Email</label>
                <input
                  type="email"
                  className="input-field"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Dispatch Hotline</label>
                <input
                  className="input-field"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* AI & Thresholds */}
          <div className="glass-card p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <Sliders className="h-5 w-5" />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900">AI Prediction & Expiry Thresholds</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Expiry Warning Window (Hours)</label>
                <input
                  type="number"
                  className="input-field"
                  value={form.expiryWarningHours}
                  onChange={(e) => setForm({ ...form, expiryWarningHours: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Urgent Pickup Threshold (Hours)</label>
                <input
                  type="number"
                  className="input-field"
                  value={form.urgentThresholdHours}
                  onChange={(e) => setForm({ ...form, urgentThresholdHours: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Monthly Waste Cap Goal (kg)</label>
                <input
                  type="number"
                  className="input-field"
                  value={form.monthlyWasteGoalKg}
                  onChange={(e) => setForm({ ...form, monthlyWasteGoalKg: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Monthly Donation Goal (meals)</label>
                <input
                  type="number"
                  className="input-field"
                  value={form.monthlyDonationGoalMeals}
                  onChange={(e) => setForm({ ...form, monthlyDonationGoalMeals: Number(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">AI Demand Sensitivity</label>
                <span className="text-sm font-extrabold text-emerald-700">{form.aiSensitivity}%</span>
              </div>
              <input
                type="range"
                min={40}
                max={100}
                value={form.aiSensitivity}
                onChange={(e) => setForm({ ...form, aiSensitivity: Number(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Bell className="h-5 w-5" />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900">Automation & Notifications</h2>
            </div>

            <div className="space-y-3">
              {[
                { key: 'autoMatchNgo' as const, title: 'Auto-Match Nearby NGOs', desc: 'Automatically alert closest verified food bank when hot meals enter urgent window.' },
                { key: 'emailAlerts' as const, title: 'Email Daily Digest', desc: 'Receive executive sustainability summaries and CO₂ savings logs.' },
                { key: 'smsAlerts' as const, title: 'SMS Dispatch Alerts', desc: 'Instant pickup route alerts for volunteer drivers.' },
                { key: 'whatsappAlerts' as const, title: 'WhatsApp Coordinator Sync', desc: 'Two-way acceptance reminders for partner community kitchens.' },
              ].map((t) => (
                <label
                  key={t.key}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 cursor-pointer transition-all"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.title}</p>
                    <p className="text-xs text-slate-500">{t.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={form[t.key]}
                    onChange={(e) => setForm({ ...form, [t.key]: e.target.checked })}
                    className="h-5 w-5 accent-emerald-600 rounded cursor-pointer shrink-0"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary !px-6 !py-3">
              <Save className="h-4 w-4" /> Save All Settings
            </button>
          </div>
        </div>

        {/* Right System Health Panel */}
        <div className="lg:col-span-4 space-y-5">
          <div className="surface-card p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5 text-emerald-600" />
              <h3 className="font-display font-bold text-base text-slate-900">AI & IoT Ecosystem Status</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Demand Forecast Engine v2.4', status: 'Healthy · 94.2%' },
                { label: 'Cold-Chain Temp Sensors', status: '18 / 18 Online' },
                { label: 'NGO Auto-Dispatch Webhook', status: 'Connected' },
                { label: 'Local Storage Persistence', status: 'Active' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs">
                  <span className="font-medium text-slate-700 flex items-center gap-2">
                    <Wifi className="h-3.5 w-3.5 text-emerald-600" />
                    {row.label}
                  </span>
                  <span className="font-bold text-emerald-700 whitespace-nowrap">{row.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-green-800 p-6 text-white shadow-lg">
            <ShieldCheck className="h-8 w-8 text-lime-300 mb-3" />
            <h3 className="font-display font-bold text-lg">Food Safety Compliance</h3>
            <p className="text-xs text-emerald-100 mt-2 leading-relaxed">
              Every redistribution batch captures preparation timestamp, insulated holding temperature, donor verification, and digital NGO handover proof.
            </p>
            <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
              <span>Compliance Score</span>
              <span className="text-lime-300">99.1%</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
