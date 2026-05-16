import { Product } from "@/types/product";
import ProductCard from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/shared/Loader";
import EmptyState from "@/components/shared/EmptyState";
import "./ProductGrid.scss";

interface Props {
  products: Product[];
  loading?: boolean;
}

export default function ProductGrid({ products, loading }: Props) {
  if (loading) {
    return (
      <div className="product-grid">
        <div className="grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try adjusting your filters or search terms."
        actionLabel="Clear filters"
        actionHref="/products"
      />
    );
  }

  return (
    <div className="product-grid">
      <p className="results">
        {products.length} {products.length === 1 ? "product" : "products"}
      </p>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
