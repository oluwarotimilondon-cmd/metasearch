export type TravelType = 'flight' | 'hotel' | 'transport';

export interface TravelResult {
  id: string;
  type: TravelType;
  title: string;
  provider: string;
  price: number;
  currency: string;
  rating?: number;
  reviews?: number;
  image: string;
  details: string[];
  tags: string[];
  location?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  stops?: number;
}

export interface Currency {
  code: string;
  symbol: string;
  rate: number; // Rate relative to USD
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.79 },
  { code: 'NGN', symbol: '₦', rate: 1500 },
  { code: 'INR', symbol: '₹', rate: 83 },
  { code: 'JPY', symbol: '¥', rate: 150 },
];

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'yo', name: 'Yorùbá', flag: '🇳🇬' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];
