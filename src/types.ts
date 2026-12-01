export interface MaterialOption {
  id: string;
  name: string;
  colorHex: string;
  badge?: string;
  priceModifier: number; // in cents
}

export interface CustomizationSchema {
  supportsEngraving?: boolean;
  maxVerseChars?: number;
  supportsLed?: boolean;
  ledColorOptions?: string[];
  materials?: string[];
}

export interface TrinityProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // in cents (e.g. 149900 = ₹1,499.00)
  image_url: string;
  images: string[];
  categories: string[];
  is_available: boolean;
  size_details: string;
  rating: number;
  reviewCount: number;
  customization_schema: CustomizationSchema;
}

export interface PlaqueCustomization {
  isPlaqueMaker?: boolean;
  frameSize: '10x10' | '15x15';
  frameColor: 'black' | 'white' | 'brown' | 'red';
  backgroundTheme: 'mountain' | 'sun' | 'night';
  backgroundColor: 'black' | 'white' | 'brown' | 'red';
  customText: string;
  textColor: 'black' | 'white' | 'brown' | 'red';
  fontFamily: string;
  material?: string;
  verseText?: string;
  dedicationName?: string;
  ledColor?: string;
}

export interface CartItem {
  id: string;
  product: TrinityProduct;
  quantity: number;
  customization: PlaqueCustomization | {
    material: string;
    verseText?: string;
    dedicationName?: string;
    ledColor?: string;
    [key: string]: any;
  };
  totalUnitPrice: number; // in cents
}

