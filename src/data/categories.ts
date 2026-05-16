export interface Category {
  id: string;
  label: string;
  count: number;
}

export const categories: Category[] = [
  { id: "all", label: "All", count: 0 },
  { id: "clothing", label: "Clothing", count: 7 },
  { id: "accessories", label: "Accessories", count: 2 },
  { id: "footwear", label: "Footwear", count: 2 },
  { id: "home", label: "Home", count: 2 },
];

export const collections = [
  {
    id: "col-001",
    title: "The Summer Edit",
    subtitle: "Lightweight essentials for warm days",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&fit=crop&q=80",
    bg: "#F7E9D8",
    href: "/products?category=clothing",
  },
  {
    id: "col-002",
    title: "Carry All Day",
    subtitle: "Bags built for the everyday",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&fit=crop&q=80",
    bg: "#E4EDD6",
    href: "/products?category=accessories",
  },
  {
    id: "col-003",
    title: "At Home",
    subtitle: "Objects that earn their place",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&fit=crop&q=80",
    bg: "#D6E8F2",
    href: "/products?category=home",
  },
];
