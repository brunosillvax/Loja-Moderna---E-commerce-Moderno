export interface GameDetails {
  cvLevel?: number;
  completion?: number;
  magicItems?: number;
  skins?: number;
  landscapes?: number;
  trophies?: number;
  level?: number;
  hypercharges?: number;
  evolutions?: number;
  elites?: number;
  strength?: number;
  clean?: boolean;
  mythics?: number;
  power?: number;
  season?: number;
  pet?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images?: string[]; // Múltiplas imagens
  video?: string;
  videos?: string[]; // Múltiplos vídeos
  category: string;
  inStock: boolean;
  featured?: boolean;
  gameDetails?: GameDetails;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
}
