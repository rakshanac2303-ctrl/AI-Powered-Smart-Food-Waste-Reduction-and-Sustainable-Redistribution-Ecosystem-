// Verified high-resolution local food & sustainability photographs
// Stored in /public/images/ for instant loading, zero broken links, and offline hackathon demos.

const BASE_URL = import.meta.env.BASE_URL || '/';

export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  if (normalizedBase !== '/' && path.startsWith(normalizedBase)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export const IMG = {
  // Indian Food
  idli: assetUrl('images/idli.jpg'),
  dosa: assetUrl('images/dosa.jpg'),
  sambar: assetUrl('images/sambar.jpg'),
  chutney: assetUrl('images/chutney.jpg'),
  vegMeals: assetUrl('images/veg-meals.jpg'),
  biryani: assetUrl('images/biryani.jpg'),
  chapati: assetUrl('images/chapati.jpg'),
  parotta: assetUrl('images/parotta.jpg'),
  vegCurry: assetUrl('images/veg-curry.jpg'),
  pongal: assetUrl('images/pongal.jpg'),
  poori: assetUrl('images/poori.jpg'),
  curdRice: assetUrl('images/curd-rice.jpg'),
  lemonRice: assetUrl('images/lemon-rice.jpg'),

  // Fruits
  apples: assetUrl('images/apples.jpg'),
  bananas: assetUrl('images/bananas.jpg'),
  oranges: assetUrl('images/oranges.jpg'),
  mangoes: assetUrl('images/mangoes.jpg'),
  grapes: assetUrl('images/grapes.jpg'),
  watermelons: assetUrl('images/watermelons.jpg'),
  papayas: assetUrl('images/papayas.jpg'),

  // Vegetables
  tomatoes: assetUrl('images/tomatoes.jpg'),
  potatoes: assetUrl('images/potatoes.jpg'),
  onions: assetUrl('images/onions.jpg'),
  carrots: assetUrl('images/carrots.jpg'),
  cabbage: assetUrl('images/cabbage.jpg'),
  spinach: assetUrl('images/spinach.jpg'),
  beans: assetUrl('images/beans.jpg'),

  // Other Food
  bread: assetUrl('images/bread.jpg'),
  cakes: assetUrl('images/cakes.jpg'),
  milk: assetUrl('images/milk.jpg'),
  dairy: assetUrl('images/dairy.jpg'),
  bakery: assetUrl('images/bakery.jpg'),
  packaged: assetUrl('images/packaged.jpg'),
  processed: assetUrl('images/processed.jpg'),
  rawIngredients: assetUrl('images/raw-ingredients.jpg'),

  // Scenes & Ecosystem
  heroFood: assetUrl('images/hero-food.jpg'),
  communityKitchen: assetUrl('images/community-kitchen.jpg'),
  foodDonation: assetUrl('images/food-donation.jpg'),
  foodDistribution: assetUrl('images/food-distribution.jpg'),
  leftoverRice: assetUrl('images/leftover-rice.jpg'),
  vegetableWaste: assetUrl('images/vegetable-waste.jpg'),
  fruitSurplus: assetUrl('images/fruit-surplus.jpg'),
  preparedMeals: assetUrl('images/prepared-meals.jpg'),
  processingUnit: assetUrl('images/processing-unit.jpg'),
  compostByproduct: assetUrl('images/compost-byproduct.jpg'),
  volunteers: assetUrl('images/volunteers.jpg'),
  canteenHall: assetUrl('images/canteen-hall.jpg'),
  sustainableFarm: assetUrl('images/sustainable-farm.jpg'),
  deliveryVan: assetUrl('images/delivery-van.jpg'),
  ngoTeam: assetUrl('images/ngo-team.jpg'),
} as const;

export const IMAGE_PRESETS: { label: string; category: string; url: string }[] = [
  { label: 'Idli', category: 'Indian Food', url: IMG.idli },
  { label: 'Masala Dosa', category: 'Indian Food', url: IMG.dosa },
  { label: 'Sambar', category: 'Indian Food', url: IMG.sambar },
  { label: 'Coconut Chutney', category: 'Indian Food', url: IMG.chutney },
  { label: 'Rice & Veg Meals', category: 'Indian Food', url: IMG.vegMeals },
  { label: 'Biryani', category: 'Indian Food', url: IMG.biryani },
  { label: 'Chapati', category: 'Indian Food', url: IMG.chapati },
  { label: 'Parotta', category: 'Indian Food', url: IMG.parotta },
  { label: 'Vegetable Curry', category: 'Indian Food', url: IMG.vegCurry },
  { label: 'Ven Pongal', category: 'Indian Food', url: IMG.pongal },
  { label: 'Poori Masala', category: 'Indian Food', url: IMG.poori },
  { label: 'Curd Rice', category: 'Indian Food', url: IMG.curdRice },
  { label: 'Lemon Rice', category: 'Indian Food', url: IMG.lemonRice },
  { label: 'Apples', category: 'Fruits', url: IMG.apples },
  { label: 'Bananas', category: 'Fruits', url: IMG.bananas },
  { label: 'Oranges', category: 'Fruits', url: IMG.oranges },
  { label: 'Mangoes', category: 'Fruits', url: IMG.mangoes },
  { label: 'Grapes', category: 'Fruits', url: IMG.grapes },
  { label: 'Watermelons', category: 'Fruits', url: IMG.watermelons },
  { label: 'Papayas', category: 'Fruits', url: IMG.papayas },
  { label: 'Tomatoes', category: 'Vegetables', url: IMG.tomatoes },
  { label: 'Potatoes', category: 'Vegetables', url: IMG.potatoes },
  { label: 'Onions', category: 'Vegetables', url: IMG.onions },
  { label: 'Carrots', category: 'Vegetables', url: IMG.carrots },
  { label: 'Cabbage', category: 'Vegetables', url: IMG.cabbage },
  { label: 'Spinach', category: 'Vegetables', url: IMG.spinach },
  { label: 'Green Beans', category: 'Vegetables', url: IMG.beans },
  { label: 'Bread', category: 'Bakery & Dairy', url: IMG.bread },
  { label: 'Cakes', category: 'Bakery & Dairy', url: IMG.cakes },
  { label: 'Milk', category: 'Bakery & Dairy', url: IMG.milk },
  { label: 'Dairy Products', category: 'Bakery & Dairy', url: IMG.dairy },
  { label: 'Bakery Products', category: 'Bakery & Dairy', url: IMG.bakery },
  { label: 'Packaged Food', category: 'Packaged & Raw', url: IMG.packaged },
  { label: 'Processed Food', category: 'Packaged & Raw', url: IMG.processed },
  { label: 'Raw Ingredients', category: 'Packaged & Raw', url: IMG.rawIngredients },
];
