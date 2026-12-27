export type FoodCategory =
  | 'Indian Food'
  | 'Fruits'
  | 'Vegetables'
  | 'Bakery & Dairy'
  | 'Packaged & Raw';

export type ExpiryStatus = 'Fresh' | 'Expiring Soon' | 'Urgent' | 'Expired';

export type StorageCondition = 'Refrigerated' | 'Hot Holding' | 'Room Temp' | 'Cold Storage';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  subCategory: string;
  quantity: number;
  unit: string;
  prepDate: string;
  expiryDate: string;
  location: string;
  storage: StorageCondition;
  caloriesPerUnit?: number;
  estimatedMeals: number;
  image: string;
  fallbackImage?: string;
  notes?: string;
  sourceKitchen: string;
  statusOverride?: ExpiryStatus;
}

export interface WasteRecord {
  id: string;
  foodName: string;
  category: FoodCategory;
  wasteType: 'Leftover Rice' | 'Vegetable Trimmings' | 'Spoiled Fruits' | 'Prepared Meals' | 'Bakery Surplus' | 'Dairy Expiry';
  quantityKg: number;
  estimatedValueINR: number;
  co2Kg: number;
  date: string;
  reason: 'Overproduction' | 'Spoilage' | 'Plate Waste' | 'Storage Issue' | 'Cancelled Event';
  disposalMethod: 'Composted' | 'Biogas' | 'Animal Feed' | 'Processing Unit' | 'Landfill Avoided';
  kitchen: string;
  image: string;
  notes?: string;
}

export type RedistributionStatus = 'Available' | 'Requested' | 'Matched' | 'In Transit' | 'Delivered';

export interface SurplusListing {
  id: string;
  foodName: string;
  category: FoodCategory;
  quantity: string;
  quantityKg: number;
  servings: number;
  pickupLocation: string;
  donorName: string;
  distanceKm: number;
  preparedAt: string;
  expiresInHours: number;
  expiryLabel: string;
  status: RedistributionStatus;
  image: string;
  temperature: string;
  dietary: 'Vegetarian' | 'Vegan' | 'Mixed' | 'Dairy';
  requestedBy?: string;
  pickupTime?: string;
  contactPhone: string;
}

export type DonationDecision = 'Pending' | 'Accepted' | 'Rejected' | 'Volunteer Assigned' | 'In Transit' | 'Delivered';

export interface NgoDonationRequest {
  id: string;
  foodName: string;
  category: FoodCategory;
  quantity: string;
  servings: number;
  donorKitchen: string;
  pickupLocation: string;
  distanceKm: number;
  ngoName: string;
  beneficiaries: string;
  urgency: 'Critical' | 'High' | 'Standard';
  expiresInHours: number;
  requestedTime: string;
  status: DonationDecision;
  volunteerName?: string;
  vehicleId?: string;
  etaMinutes?: number;
  image: string;
  trackingHistory: { step: string; time: string; done: boolean; note: string }[];
}

export interface PartnerNgo {
  id: string;
  name: string;
  focus: string;
  city: string;
  mealsServedMonth: number;
  activeVolunteers: number;
  rating: number;
  image: string;
  verified: boolean;
  contact: string;
}

export type BatchStage = 'Intake' | 'Sorting' | 'Processing' | 'Packaging' | 'Completed';

export interface ProcessingBatch {
  id: string;
  inputMaterial: string;
  inputCategory: 'Fruits' | 'Vegetables' | 'Raw Materials' | 'Prepared Surplus' | 'By-Products';
  inputKg: number;
  outputProduct: string;
  outputKg: number;
  yieldPercent: number;
  stage: BatchStage;
  facilityLine: string;
  startedAt: string;
  etaCompletion: string;
  valueRecoveredINR: number;
  image: string;
}

export interface PredictionRecord {
  id: string;
  dishName: string;
  category: FoodCategory;
  mealSlot: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
  dayType: 'Weekday' | 'Weekend' | 'Festival / Event';
  weather: 'Sunny' | 'Rainy' | 'Mild';
  historicalDemandKg: number;
  predictedDemandKg: number;
  recommendedPrepKg: number;
  predictedSurplusKg: number;
  confidence: number;
  image: string;
  createdAt: string;
  recommendation: string;
}

export interface CommunityKitchen {
  id: string;
  name: string;
  type: 'Community Kitchen' | 'College Canteen' | 'Corporate Cafeteria' | 'Hotel Kitchen' | 'Temple Annadanam';
  city: string;
  address: string;
  dailyCapacityMeals: number;
  avgSurplusPercent: number;
  mealsSharedThisMonth: number;
  activeListings: number;
  status: 'Active' | 'High Surplus' | 'Pickup Scheduled';
  hygieneRating: number;
  manager: string;
  phone: string;
  image: string;
}

export interface VolunteerMember {
  id: string;
  name: string;
  role: 'Route Lead' | 'Cold-Van Driver' | 'Campus Volunteer' | 'Quality Inspector';
  zone: string;
  vehicle: string;
  insulatedBox: boolean;
  status: 'Available' | 'On Pickup' | 'Delivering' | 'Off Duty';
  completedPickups: number;
  kgRescued: number;
  rating: number;
  phone: string;
  image: string;
  currentTask?: string;
}

export interface SmartAlert {
  id: string;
  title: string;
  description: string;
  severity: 'Critical' | 'Warning' | 'Info' | 'Success';
  category: 'Expiry' | 'Surplus Match' | 'Waste Spike' | 'Logistics' | 'AI Forecast';
  timestamp: string;
  foodName?: string;
  quantity?: string;
  image: string;
  resolved: boolean;
  actionLabel?: string;
  actionRoute?: string;
}

export interface ActivityLog {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  type: 'donation' | 'inventory' | 'waste' | 'processing' | 'alert';
  quantityLabel: string;
  image: string;
}

export interface PlatformSettings {
  organizationName: string;
  region: string;
  contactEmail: string;
  contactPhone: string;
  expiryWarningHours: number;
  urgentThresholdHours: number;
  aiSensitivity: number; // 0-100
  autoMatchNgo: boolean;
  emailAlerts: boolean;
  smsAlerts: boolean;
  whatsappAlerts: boolean;
  monthlyWasteGoalKg: number;
  monthlyDonationGoalMeals: number;
}
