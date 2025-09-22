export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  brand: string;
  category: string;
  originalPrice: number;
  salePrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: ProductImage[];
  variants: ProductVariants;
  skus: ProductSku[];
  features: string[];
  sizeGuide: SizeGuide;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  type: 'image' | 'video';
}

export interface ProductVariants {
  colors: ColorVariant[];
  sizes: SizeVariant[];
}

export interface ColorVariant {
  id: string;
  name: string;
  hex: string;
  images: string[];
}

export interface SizeVariant {
  id: string;
  name: string;
  us: string;
  uk: string;
  eu: string;
}

export interface ProductSku {
  id: string;
  colorId: string;
  sizeId: string;
  stock: number;
  price: number;
}

export interface SizeGuide {
  title: string;
  description: string;
  chart: SizeChart[];
}

export interface SizeChart {
  us: string;
  uk: string;
  eu: string;
  cm: string;
}

export interface CartItem {
  id: string;
  productId: string;
  skuId: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

