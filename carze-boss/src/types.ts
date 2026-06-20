export interface Beat {
  id: string;
  title: string;
  genre: 'TRAP' | 'REGGAETON' | 'DRILL';
  bpm: number;
  key: string;
  price: number;
  originalPrice?: number;
  image: string;
  audioUrl: string; // We can use high-quality synth audio or standard royalty-free loops
}

export interface LicenseOption {
  id: 'basica' | 'premium' | 'ilimitada' | 'exclusiva';
  name: string;
  price: number;
  features: string[];
  unavailableFeatures?: string[];
  popular?: boolean;
}

export interface CartItem {
  beat: Beat;
  license: LicenseOption;
}
