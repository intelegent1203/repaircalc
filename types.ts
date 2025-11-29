
export interface MaterialAd {
  id: string;
  title: string;
  price: number;
  currency: string;
  image: string;
  sellerName: string;
  phone: string;
  category: string;
  location: string;
  description: string;
}

export interface MasterProfile {
  id: string;
  name: string;
  specialization: string;
  experience: number; // in years
  rating: number;
  image: string;
  phone: string;
  priceStart: string;
  location: string;     // Added
  description: string;  // Added
}

export interface CostBreakdownItem {
  item: string;
  cost: number;
}

export interface MaterialQuantity {
  name: string;
  amount: number;
  unit: string;
}

export interface CalculationResult {
  totalCost: number;
  materialsCost: number;
  laborCost: number;
  breakdown: CostBreakdownItem[];
  materialList: MaterialQuantity[]; // Added specific material quantities
  currency: string;
  advice: string;
}

export enum ViewState {
  HOME = 'HOME',
  MATERIALS = 'MATERIALS',
  MASTERS = 'MASTERS',
  CALCULATOR = 'CALCULATOR',
  POST_AD = 'POST_AD'
}
