export const SITE_NAME = "Elara";
export const SITE_TAGLINE = "Curated fashion & lifestyle essentials";

export const SHIPPING_THRESHOLD = 150;
export const SHIPPING_COST = 12;
export const TAX_RATE = 0.08;

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
] as const;

export const PRICE_RANGE_MAX = 500;

export const CART_KEY = "elara_cart";
export const WISHLIST_KEY = "elara_wishlist";
