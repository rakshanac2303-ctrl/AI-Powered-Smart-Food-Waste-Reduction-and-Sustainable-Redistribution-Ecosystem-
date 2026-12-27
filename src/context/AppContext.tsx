import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ActivityLog,
  BatchStage,
  CommunityKitchen,
  DonationDecision,
  FoodItem,
  NgoDonationRequest,
  PartnerNgo,
  PlatformSettings,
  PredictionRecord,
  ProcessingBatch,
  SmartAlert,
  SurplusListing,
  VolunteerMember,
  WasteRecord,
} from '../types';
import {
  SEED_ACTIVITIES,
  SEED_ALERTS,
  SEED_INVENTORY,
  SEED_KITCHENS,
  SEED_NGO_REQUESTS,
  SEED_PARTNER_NGOS,
  SEED_PREDICTIONS,
  SEED_PROCESSING_BATCHES,
  SEED_SETTINGS,
  SEED_SURPLUS_LISTINGS,
  SEED_VOLUNTEERS,
  SEED_WASTE_RECORDS,
} from '../data/seedData';
import { uid } from '../utils/helpers';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextValue {
  inventory: FoodItem[];
  wasteRecords: WasteRecord[];
  surplusListings: SurplusListing[];
  ngoRequests: NgoDonationRequest[];
  partnerNgos: PartnerNgo[];
  processingBatches: ProcessingBatch[];
  predictions: PredictionRecord[];
  kitchens: CommunityKitchen[];
  volunteers: VolunteerMember[];
  alerts: SmartAlert[];
  activities: ActivityLog[];
  settings: PlatformSettings;
  toasts: ToastMessage[];

  addFoodItem: (item: Omit<FoodItem, 'id'>) => void;
  updateFoodItem: (id: string, updates: Partial<FoodItem>) => void;
  deleteFoodItem: (id: string) => void;

  addWasteRecord: (record: Omit<WasteRecord, 'id'>) => void;
  deleteWasteRecord: (id: string) => void;

  requestDonation: (id: string, requestedBy: string, pickupTime: string) => void;
  addSurplusListing: (listing: Omit<SurplusListing, 'id'>) => void;

  updateNgoDecision: (id: string, status: DonationDecision, volunteerName?: string) => void;

  advanceBatchStage: (id: string) => void;
  addProcessingBatch: (batch: Omit<ProcessingBatch, 'id'>) => void;

  addPrediction: (pred: Omit<PredictionRecord, 'id'>) => void;

  dispatchVolunteer: (volunteerId: string, task: string) => void;
  markVolunteerAvailable: (volunteerId: string) => void;

  toggleAlertResolved: (id: string) => void;
  dismissAlert: (id: string) => void;
  resolveAllAlerts: () => void;

  updateSettings: (updates: Partial<PlatformSettings>) => void;
  resetDemoData: () => void;

  pushToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'annasetu_eco_state_v1';

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadPersisted<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const STAGE_ORDER: BatchStage[] = ['Intake', 'Sorting', 'Processing', 'Packaging', 'Completed'];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [inventory, setInventory] = useState<FoodItem[]>(() => loadPersisted('inventory', SEED_INVENTORY));
  const [wasteRecords, setWasteRecords] = useState<WasteRecord[]>(() => loadPersisted('waste', SEED_WASTE_RECORDS));
  const [surplusListings, setSurplusListings] = useState<SurplusListing[]>(() =>
    loadPersisted('surplus', SEED_SURPLUS_LISTINGS)
  );
  const [ngoRequests, setNgoRequests] = useState<NgoDonationRequest[]>(() =>
    loadPersisted('ngo', SEED_NGO_REQUESTS)
  );
  const [partnerNgos] = useState<PartnerNgo[]>(SEED_PARTNER_NGOS);
  const [processingBatches, setProcessingBatches] = useState<ProcessingBatch[]>(() =>
    loadPersisted('processing', SEED_PROCESSING_BATCHES)
  );
  const [predictions, setPredictions] = useState<PredictionRecord[]>(() =>
    loadPersisted('predictions', SEED_PREDICTIONS)
  );
  const [kitchens] = useState<CommunityKitchen[]>(SEED_KITCHENS);
  const [volunteers, setVolunteers] = useState<VolunteerMember[]>(() =>
    loadPersisted('volunteers', SEED_VOLUNTEERS)
  );
  const [alerts, setAlerts] = useState<SmartAlert[]>(() => loadPersisted('alerts', SEED_ALERTS));
  const [activities, setActivities] = useState<ActivityLog[]>(() => loadPersisted('activities', SEED_ACTIVITIES));
  const [settings, setSettings] = useState<PlatformSettings>(() => loadPersisted('settings', SEED_SETTINGS));
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_inventory`, JSON.stringify(inventory));
      localStorage.setItem(`${STORAGE_KEY}_waste`, JSON.stringify(wasteRecords));
      localStorage.setItem(`${STORAGE_KEY}_surplus`, JSON.stringify(surplusListings));
      localStorage.setItem(`${STORAGE_KEY}_ngo`, JSON.stringify(ngoRequests));
      localStorage.setItem(`${STORAGE_KEY}_processing`, JSON.stringify(processingBatches));
      localStorage.setItem(`${STORAGE_KEY}_predictions`, JSON.stringify(predictions));
      localStorage.setItem(`${STORAGE_KEY}_volunteers`, JSON.stringify(volunteers));
      localStorage.setItem(`${STORAGE_KEY}_alerts`, JSON.stringify(alerts));
      localStorage.setItem(`${STORAGE_KEY}_activities`, JSON.stringify(activities));
      localStorage.setItem(`${STORAGE_KEY}_settings`, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [
    inventory,
    wasteRecords,
    surplusListings,
    ngoRequests,
    processingBatches,
    predictions,
    volunteers,
    alerts,
    activities,
    settings,
  ]);

  const pushToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = uid('toast');
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const prependActivity = useCallback((entry: Omit<ActivityLog, 'id' | 'time'>) => {
    setActivities((prev) => [{ ...entry, id: uid('act'), time: 'Just now' }, ...prev.slice(0, 14)]);
  }, []);

  const addFoodItem = useCallback(
    (item: Omit<FoodItem, 'id'>) => {
      const newItem: FoodItem = { ...item, id: uid('inv') };
      setInventory((prev) => [newItem, ...prev]);
      prependActivity({
        title: `Added ${item.name}`,
        subtitle: `${item.category} · ${item.sourceKitchen}`,
        type: 'inventory',
        quantityLabel: `${item.quantity} ${item.unit}`,
        image: item.image,
      });
      pushToast(`Added "${item.name}" to food inventory`);
    },
    [prependActivity, pushToast]
  );

  const updateFoodItem = useCallback(
    (id: string, updates: Partial<FoodItem>) => {
      setInventory((prev) => prev.map((it) => (it.id === id ? { ...it, ...updates } : it)));
      pushToast('Inventory item updated successfully');
    },
    [pushToast]
  );

  const deleteFoodItem = useCallback(
    (id: string) => {
      setInventory((prev) => {
        const target = prev.find((i) => i.id === id);
        if (target) pushToast(`Removed "${target.name}" from inventory`, 'info');
        return prev.filter((it) => it.id !== id);
      });
    },
    [pushToast]
  );

  const addWasteRecord = useCallback(
    (record: Omit<WasteRecord, 'id'>) => {
      const newRec: WasteRecord = { ...record, id: uid('wst') };
      setWasteRecords((prev) => [newRec, ...prev]);
      prependActivity({
        title: `Waste Logged: ${record.foodName}`,
        subtitle: `${record.reason} · ${record.disposalMethod}`,
        type: 'waste',
        quantityLabel: `${record.quantityKg} kg`,
        image: record.image,
      });
      pushToast(`Waste record saved (${record.quantityKg} kg routed to ${record.disposalMethod})`);
    },
    [prependActivity, pushToast]
  );

  const deleteWasteRecord = useCallback(
    (id: string) => {
      setWasteRecords((prev) => prev.filter((r) => r.id !== id));
      pushToast('Waste record deleted', 'info');
    },
    [pushToast]
  );

  const requestDonation = useCallback(
    (id: string, requestedBy: string, pickupTime: string) => {
      const listing = surplusListings.find((s) => s.id === id);
      setSurplusListings((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, status: 'Requested', requestedBy, pickupTime } : s
        )
      );
      if (listing) {
        const newReq: NgoDonationRequest = {
          id: uid('ngo-req'),
          foodName: listing.foodName,
          category: listing.category,
          quantity: listing.quantity,
          servings: listing.servings,
          donorKitchen: listing.donorName,
          pickupLocation: listing.pickupLocation,
          distanceKm: listing.distanceKm,
          ngoName: requestedBy,
          beneficiaries: 'Community Meal Center',
          urgency: listing.expiresInHours <= 4 ? 'Critical' : 'High',
          expiresInHours: listing.expiresInHours,
          requestedTime: 'Just now',
          status: 'Pending',
          image: listing.image,
          trackingHistory: [
            { step: 'Surplus Verified & Listed', time: listing.preparedAt, done: true, note: listing.temperature },
            { step: 'NGO Acceptance', time: 'Pending', done: false, note: `Requested by ${requestedBy}` },
            { step: 'Volunteer Assigned', time: '—', done: false, note: `Target pickup ${pickupTime}` },
            { step: 'In Transit', time: '—', done: false, note: '—' },
            { step: 'Delivered & Signed', time: '—', done: false, note: '—' },
          ],
        };
        setNgoRequests((prev) => [newReq, ...prev]);
        prependActivity({
          title: `Donation Requested: ${listing.foodName}`,
          subtitle: `${requestedBy} · Pickup at ${pickupTime}`,
          type: 'donation',
          quantityLabel: `${listing.servings} meals`,
          image: listing.image,
        });
        pushToast(`Donation requested for "${listing.foodName}" — added to NGO Portal!`);
      }
    },
    [surplusListings, prependActivity, pushToast]
  );

  const addSurplusListing = useCallback(
    (listing: Omit<SurplusListing, 'id'>) => {
      setSurplusListings((prev) => [{ ...listing, id: uid('sur') }, ...prev]);
      pushToast(`Listed "${listing.foodName}" for surplus redistribution`);
    },
    [pushToast]
  );

  const updateNgoDecision = useCallback(
    (id: string, status: DonationDecision, volunteerName?: string) => {
      const timeNow = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      setNgoRequests((prev) =>
        prev.map((req) => {
          if (req.id !== id) return req;
          const updatedHistory = req.trackingHistory.map((h, idx) => {
            if (status === 'Accepted' && idx === 1) return { ...h, done: true, time: timeNow, note: `Accepted by ${req.ngoName}` };
            if (status === 'Accepted' && idx === 2 && volunteerName) return { ...h, done: true, time: timeNow, note: `${volunteerName} assigned` };
            if (status === 'Volunteer Assigned' && idx <= 2) return { ...h, done: true, time: h.done ? h.time : timeNow };
            if (status === 'In Transit' && idx <= 3) return { ...h, done: true, time: h.done ? h.time : timeNow };
            if (status === 'Delivered' && idx <= 4) return { ...h, done: true, time: h.done ? h.time : timeNow };
            if (status === 'Rejected' && idx === 1) return { ...h, done: false, time: timeNow, note: 'Declined — routed to next NGO' };
            return h;
          });
          return {
            ...req,
            status,
            volunteerName: volunteerName || req.volunteerName || (status === 'Accepted' ? 'Arjun Venkatesh' : undefined),
            etaMinutes: status === 'Delivered' ? 0 : status === 'In Transit' ? 12 : req.etaMinutes ?? 22,
            trackingHistory: updatedHistory,
          };
        })
      );
      const target = ngoRequests.find((r) => r.id === id);
      if (target) {
        prependActivity({
          title: `NGO ${status}: ${target.foodName}`,
          subtitle: `${target.ngoName} · ${target.donorKitchen}`,
          type: 'donation',
          quantityLabel: `${target.servings} meals`,
          image: target.image,
        });
      }
      pushToast(
        status === 'Rejected'
          ? 'Donation declined and re-queued for next partner NGO'
          : `Donation status updated to "${status}"`,
        status === 'Rejected' ? 'warning' : 'success'
      );
    },
    [ngoRequests, prependActivity, pushToast]
  );

  const advanceBatchStage = useCallback(
    (id: string) => {
      setProcessingBatches((prev) =>
        prev.map((batch) => {
          if (batch.id !== id) return batch;
          const idx = STAGE_ORDER.indexOf(batch.stage);
          const nextStage = idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : 'Completed';
          pushToast(`Batch "${batch.inputMaterial}" moved to ${nextStage}`);
          return {
            ...batch,
            stage: nextStage,
            etaCompletion: nextStage === 'Completed' ? 'Ready for Dispatch' : batch.etaCompletion,
          };
        })
      );
    },
    [pushToast]
  );

  const addProcessingBatch = useCallback(
    (batch: Omit<ProcessingBatch, 'id'>) => {
      setProcessingBatches((prev) => [{ ...batch, id: uid('proc') }, ...prev]);
      prependActivity({
        title: `New Processing Batch: ${batch.outputProduct}`,
        subtitle: `${batch.inputKg} kg input → ${batch.facilityLine}`,
        type: 'processing',
        quantityLabel: `${batch.inputKg} kg`,
        image: batch.image,
      });
      pushToast(`Started processing batch for ${batch.outputProduct}`);
    },
    [prependActivity, pushToast]
  );

  const addPrediction = useCallback(
    (pred: Omit<PredictionRecord, 'id'>) => {
      setPredictions((prev) => [{ ...pred, id: uid('pred') }, ...prev]);
      pushToast(`Saved AI forecast for ${pred.dishName}`);
    },
    [pushToast]
  );

  const dispatchVolunteer = useCallback(
    (volunteerId: string, task: string) => {
      setVolunteers((prev) =>
        prev.map((v) =>
          v.id === volunteerId ? { ...v, status: 'On Pickup', currentTask: task } : v
        )
      );
      pushToast('Volunteer dispatched with route notification');
    },
    [pushToast]
  );

  const markVolunteerAvailable = useCallback(
    (volunteerId: string) => {
      setVolunteers((prev) =>
        prev.map((v) =>
          v.id === volunteerId
            ? { ...v, status: 'Available', currentTask: undefined, completedPickups: v.completedPickups + 1, kgRescued: v.kgRescued + 38 }
            : v
        )
      );
      pushToast('Pickup completed! Volunteer is now available');
    },
    [pushToast]
  );

  const toggleAlertResolved = useCallback(
    (id: string) => {
      setAlerts((prev) =>
        prev.map((a) => (a.id === id ? { ...a, resolved: !a.resolved } : a))
      );
      pushToast('Alert status updated', 'info');
    },
    [pushToast]
  );

  const dismissAlert = useCallback(
    (id: string) => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
      pushToast('Alert dismissed', 'info');
    },
    [pushToast]
  );

  const resolveAllAlerts = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, resolved: true })));
    pushToast('All smart alerts marked as resolved');
  }, [pushToast]);

  const updateSettings = useCallback(
    (updates: Partial<PlatformSettings>) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      pushToast('Platform settings saved');
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    setInventory(SEED_INVENTORY);
    setWasteRecords(SEED_WASTE_RECORDS);
    setSurplusListings(SEED_SURPLUS_LISTINGS);
    setNgoRequests(SEED_NGO_REQUESTS);
    setProcessingBatches(SEED_PROCESSING_BATCHES);
    setPredictions(SEED_PREDICTIONS);
    setVolunteers(SEED_VOLUNTEERS);
    setAlerts(SEED_ALERTS);
    setActivities(SEED_ACTIVITIES);
    setSettings(SEED_SETTINGS);
    pushToast('Demo dataset restored to fresh defaults', 'info');
  }, [pushToast]);

  return (
    <AppContext.Provider
      value={{
        inventory,
        wasteRecords,
        surplusListings,
        ngoRequests,
        partnerNgos,
        processingBatches,
        predictions,
        kitchens,
        volunteers,
        alerts,
        activities,
        settings,
        toasts,
        addFoodItem,
        updateFoodItem,
        deleteFoodItem,
        addWasteRecord,
        deleteWasteRecord,
        requestDonation,
        addSurplusListing,
        updateNgoDecision,
        advanceBatchStage,
        addProcessingBatch,
        addPrediction,
        dispatchVolunteer,
        markVolunteerAvailable,
        toggleAlertResolved,
        dismissAlert,
        resolveAllAlerts,
        updateSettings,
        resetDemoData,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
