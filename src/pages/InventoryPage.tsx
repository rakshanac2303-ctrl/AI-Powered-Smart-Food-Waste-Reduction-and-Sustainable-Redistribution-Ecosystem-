import React, { useMemo, useState } from 'react';
import {
  Package,
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Calendar,
  MapPin,
  Thermometer,
  Utensils,
  Sparkles,
  Filter,
  ImageIcon,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { IMAGE_PRESETS, IMG } from '../data/images';
import { ExpiryStatus, FoodCategory, FoodItem, StorageCondition } from '../types';
import {
  categoryBadgeClasses,
  computeExpiryStatus,
  daysFromNowISO,
  expiryBadgeClasses,
  expirySoftClasses,
  formatShortDate,
} from '../utils/helpers';

const CATEGORIES: ('All' | FoodCategory)[] = [
  'All',
  'Indian Food',
  'Fruits',
  'Vegetables',
  'Bakery & Dairy',
  'Packaged & Raw',
];

const STATUS_FILTERS: ('All' | ExpiryStatus)[] = ['All', 'Fresh', 'Expiring Soon', 'Urgent', 'Expired'];

const EMPTY_FORM = {
  name: '',
  category: 'Indian Food' as FoodCategory,
  subCategory: 'South Indian Breakfast',
  quantity: 40,
  unit: 'kg',
  prepDate: daysFromNowISO(0),
  expiryDate: daysFromNowISO(2),
  location: 'Anna Nagar Central Kitchen',
  storage: 'Hot Holding' as StorageCondition,
  estimatedMeals: 120,
  image: IMG.idli as string,
  notes: '',
  sourceKitchen: 'Anna Nagar Central Kitchen',
};

export const InventoryPage: React.FC = () => {
  const { inventory, addFoodItem, updateFoodItem, deleteFoodItem } = useApp();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | FoodCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | ExpiryStatus>('All');

  const [viewingItem, setViewingItem] = useState<FoodItem | null>(null);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FoodItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    return inventory.filter((item) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchesCat = category === 'All' || item.category === category;
      const st = computeExpiryStatus(item);
      const matchesStatus = statusFilter === 'All' || st === statusFilter;
      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [inventory, search, category, statusFilter]);

  const counts = useMemo(() => {
    const out = { Fresh: 0, 'Expiring Soon': 0, Urgent: 0, Expired: 0 };
    inventory.forEach((i) => {
      out[computeExpiryStatus(i)]++;
    });
    return out;
  }, [inventory]);

  const openAdd = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setShowAddModal(true);
  };

  const openEdit = (item: FoodItem) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      category: item.category,
      subCategory: item.subCategory,
      quantity: item.quantity,
      unit: item.unit,
      prepDate: item.prepDate,
      expiryDate: item.expiryDate,
      location: item.location,
      storage: item.storage,
      estimatedMeals: item.estimatedMeals,
      image: item.image,
      notes: item.notes || '',
      sourceKitchen: item.sourceKitchen,
    });
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingItem) {
      updateFoodItem(editingItem.id, { ...form, quantity: Number(form.quantity), estimatedMeals: Number(form.estimatedMeals) });
    } else {
      addFoodItem({ ...form, quantity: Number(form.quantity), estimatedMeals: Number(form.estimatedMeals) });
    }
    setShowAddModal(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        badge="Smart Inventory Registry"
        icon={Package}
        title="Food Inventory Management"
        description="Browse, filter, add, edit, and track individual photographs of Indian dishes, fruits, vegetables, dairy, bakery, and packaged essentials."
        actions={
          <button onClick={openAdd} className="btn-primary">
            <Plus className="h-4 w-4" />
            Add Food Item
          </button>
        }
      />

      {/* Quick Status Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Fresh Stock', count: counts.Fresh, cls: 'from-emerald-500 to-green-600', filter: 'Fresh' as ExpiryStatus },
          { label: 'Expiring Soon', count: counts['Expiring Soon'], cls: 'from-amber-500 to-yellow-500', filter: 'Expiring Soon' as ExpiryStatus },
          { label: 'Urgent Priority', count: counts.Urgent, cls: 'from-orange-500 to-amber-600', filter: 'Urgent' as ExpiryStatus },
          { label: 'Expired (Route)', count: counts.Expired, cls: 'from-rose-500 to-red-600', filter: 'Expired' as ExpiryStatus },
        ].map((box) => (
          <button
            key={box.label}
            onClick={() => setStatusFilter(statusFilter === box.filter ? 'All' : box.filter)}
            className={`text-left rounded-2xl p-4 text-white bg-gradient-to-br ${box.cls} shadow-md transition-all hover:-translate-y-0.5 ${
              statusFilter === box.filter ? 'ring-4 ring-offset-2 ring-emerald-400' : ''
            }`}
          >
            <p className="text-xs font-semibold text-white/85">{box.label}</p>
            <p className="font-display font-extrabold text-2xl sm:text-3xl mt-1">{box.count}</p>
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="glass-card p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search idli, biryani, mangoes, tomatoes, milk, kitchen..."
              className="input-field !pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-emerald-600 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | ExpiryStatus)}
              className="input-field !w-auto min-w-[160px]"
            >
              {STATUS_FILTERS.map((st) => (
                <option key={st} value={st}>
                  Status: {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const catCount = cat === 'All' ? inventory.length : inventory.filter((i) => i.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {cat} <span className={`ml-1 ${active ? 'text-emerald-100' : 'text-slate-400'}`}>({catCount})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-slate-600 px-1">
        <p>
          Showing <span className="font-bold text-slate-900">{filtered.length}</span> of{' '}
          <span className="font-bold text-slate-900">{inventory.length}</span> food items
        </p>
        {(search || category !== 'All' || statusFilter !== 'All') && (
          <button
            onClick={() => {
              setSearch('');
              setCategory('All');
              setStatusFilter('All');
            }}
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Image Card Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <Package className="h-12 w-12 text-emerald-300 mx-auto mb-3" />
          <p className="font-display font-bold text-lg text-slate-800">No matching food items found</p>
          <p className="text-sm text-slate-500 mt-1">Try adjusting your search or add a new food batch.</p>
          <button onClick={openAdd} className="btn-primary mt-4">
            <Plus className="h-4 w-4" /> Add Food Item
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => {
            const st = computeExpiryStatus(item);
            return (
              <div
                key={item.id}
                className="group surface-card-hover overflow-hidden flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:scale-105"
                  />
                  <span className={`absolute top-3 left-3 badge-pill ${expiryBadgeClasses(st)}`}>
                    {st === 'Fresh' ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                    {st}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-900/75 backdrop-blur-md text-white px-2.5 py-0.5 text-[11px] font-bold">
                    {item.quantity} {item.unit}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className={`badge-pill !text-[10px] !py-0.5 !px-2 ${categoryBadgeClasses(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 truncate">
                      {item.storage}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-slate-900 mt-1 line-clamp-1 group-hover:text-emerald-700 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 truncate">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-[11px]">
                    <div>
                      <p className="text-slate-400 font-medium">Prep Date</p>
                      <p className="font-semibold text-slate-700">{formatShortDate(item.prepDate)}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-medium">Expiry Date</p>
                      <p className="font-bold text-slate-900">{formatShortDate(item.expiryDate)}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 mt-4 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => setViewingItem(item)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 py-2 text-xs font-semibold transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </button>
                    <button
                      onClick={() => openEdit(item)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 py-2 text-xs font-semibold transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 py-2 text-xs font-semibold transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODAL */}
      <Modal
        open={!!viewingItem}
        onClose={() => setViewingItem(null)}
        title={viewingItem?.name || ''}
        subtitle={viewingItem?.subCategory}
        size="lg"
      >
        {viewingItem && (() => {
          const st = computeExpiryStatus(viewingItem);
          return (
            <div className="space-y-5">
              <div className="rounded-2xl overflow-hidden shadow-md relative">
                <SmartImage src={viewingItem.image} alt={viewingItem.name} aspectClass="aspect-[16/9]" />
                <span className={`absolute top-4 left-4 badge-pill ${expiryBadgeClasses(st)}`}>{st}</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-3.5">
                  <p className="text-xs text-slate-500">Available Quantity</p>
                  <p className="font-display font-bold text-xl text-emerald-800 mt-0.5">
                    {viewingItem.quantity} {viewingItem.unit}
                  </p>
                </div>
                <div className="rounded-2xl bg-sky-50/60 border border-sky-100 p-3.5">
                  <p className="text-xs text-slate-500">Estimated Servings</p>
                  <p className="font-display font-bold text-xl text-sky-800 mt-0.5 flex items-center gap-1.5">
                    <Utensils className="h-4 w-4" /> {viewingItem.estimatedMeals} meals
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-emerald-600" />
                  <div>
                    <p className="text-[11px] text-slate-500">Prepared</p>
                    <p className="font-semibold text-slate-800">{formatShortDate(viewingItem.prepDate)}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-amber-600" />
                  <div>
                    <p className="text-[11px] text-slate-500">Expires</p>
                    <p className="font-semibold text-slate-800">{formatShortDate(viewingItem.expiryDate)}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                  <div>
                    <p className="text-[11px] text-slate-500">Storage Location</p>
                    <p className="font-semibold text-slate-800">{viewingItem.location}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 flex items-center gap-2.5">
                  <Thermometer className="h-4 w-4 text-sky-600" />
                  <div>
                    <p className="text-[11px] text-slate-500">Storage Mode</p>
                    <p className="font-semibold text-slate-800">{viewingItem.storage}</p>
                  </div>
                </div>
              </div>
              {viewingItem.notes && (
                <div className="rounded-2xl bg-white border border-slate-200 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Handling Notes</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{viewingItem.notes}</p>
                </div>
              )}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  onClick={() => {
                    const item = viewingItem;
                    setViewingItem(null);
                    openEdit(item);
                  }}
                  className="btn-secondary"
                >
                  <Pencil className="h-4 w-4" /> Edit Item
                </button>
                <button onClick={() => setViewingItem(null)} className="btn-primary">
                  Done
                </button>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* ADD / EDIT MODAL WITH LIVE IMAGE PREVIEW */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={editingItem ? 'Edit Food Item' : 'Add New Food Item'}
        subtitle="Select a verified food photograph preset or paste a custom image URL with instant preview."
        size="xl"
      >
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-6">
          {/* Left Preview Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-emerald-200 shadow-sm relative">
              <SmartImage src={form.image} alt={form.name || 'Food preview'} aspectClass="aspect-[4/3]" />
              <span className={`absolute top-3 left-3 badge-pill ${expirySoftClasses(computeExpiryStatus({ expiryDate: form.expiryDate }))}`}>
                <Sparkles className="h-3 w-3" /> Preview
              </span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <ImageIcon className="h-3.5 w-3.5 text-emerald-600" />
                Image URL
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/images/idli.jpg or https://..."
                className="input-field !text-xs"
              />
            </div>

            <div>
              <p className="text-xs font-bold text-slate-700 mb-2">Quick Food Photo Presets</p>
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
                {IMAGE_PRESETS.slice(0, 24).map((p) => (
                  <button
                    type="button"
                    key={p.label}
                    onClick={() => setForm({ ...form, image: p.url, category: p.category as FoodCategory })}
                    className={`group rounded-xl overflow-hidden border-2 transition-all ${
                      form.image === p.url ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-transparent hover:border-emerald-300'
                    }`}
                    title={p.label}
                  >
                    <SmartImage src={p.url} alt={p.label} aspectClass="aspect-square" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form Fields */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Food Item Name *</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Fresh Vegetable Biryani"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as FoodCategory })}
                  className="input-field"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sub-Category</label>
                <input
                  type="text"
                  value={form.subCategory}
                  onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Available Quantity</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Unit</label>
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="input-field"
                >
                  <option value="kg">kg</option>
                  <option value="plates">plates</option>
                  <option value="meals">meals</option>
                  <option value="liters">liters</option>
                  <option value="pcs">pcs</option>
                  <option value="loaves">loaves</option>
                  <option value="packs">packs</option>
                  <option value="jars">jars</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preparation Date</label>
                <input
                  type="date"
                  required
                  value={form.prepDate}
                  onChange={(e) => setForm({ ...form, prepDate: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date</label>
                <input
                  type="date"
                  required
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Storage Condition</label>
                <select
                  value={form.storage}
                  onChange={(e) => setForm({ ...form, storage: e.target.value as StorageCondition })}
                  className="input-field"
                >
                  <option value="Hot Holding">Hot Holding</option>
                  <option value="Refrigerated">Refrigerated</option>
                  <option value="Cold Storage">Cold Storage</option>
                  <option value="Room Temp">Room Temp</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Meals</label>
                <input
                  type="number"
                  min={0}
                  value={form.estimatedMeals}
                  onChange={(e) => setForm({ ...form, estimatedMeals: Number(e.target.value) })}
                  className="input-field"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Kitchen / Storage Location</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value, sourceKitchen: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional allergen, packaging, or pickup notes..."
                  className="input-field resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowAddModal(false)} className="btn-ghost">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingItem ? 'Save Changes' : 'Add to Inventory'}
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* DELETE CONFIRM */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Food Item?"
        subtitle="This removes the item from your live inventory."
        size="sm"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-rose-50 border border-rose-100">
              <SmartImage src={deleteTarget.image} alt={deleteTarget.name} aspectClass="w-16 h-16" containerClassName="w-16 h-16 rounded-xl shrink-0" />
              <div>
                <p className="font-bold text-slate-900">{deleteTarget.name}</p>
                <p className="text-xs text-slate-500">{deleteTarget.quantity} {deleteTarget.unit} · {deleteTarget.location}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button onClick={() => setDeleteTarget(null)} className="btn-ghost">Cancel</button>
              <button
                onClick={() => {
                  deleteFoodItem(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="btn-danger"
              >
                <Trash2 className="h-4 w-4" /> Confirm Delete
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
