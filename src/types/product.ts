export interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  isFeatured: boolean;
  cardBg?: string;
  tags?: string[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type SortOption = "relevance" | "price-asc" | "price-desc" | "rating" | "newest";

export interface ProductFilters {
  search: string;
  category: string;
  priceRange: [number, number];
  sort: SortOption;
}
