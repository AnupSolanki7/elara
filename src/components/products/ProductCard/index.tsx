"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Star } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";
import { useAppDispatch, useAppSelector, selectWishlistIds } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";
import { formatCurrency, getDiscountPercent } from "@/utils/formatCurrency";
import "./ProductCard.scss";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);
  const displayPrice = product.discountPrice ?? product.price;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    const item: CartItem = {
      id: `${product.id}-${product.colors[0]?.name}-${product.sizes[0]}`,
      productId: product.id,
      name: product.name,
      price: displayPrice,
      image: product.images[0],
      quantity: 1,
      color: product.colors[0]?.name ?? "",
      size: product.sizes[0] ?? "",
      stock: product.stock,
    };
    dispatch(addToCart(item));
    toast.success("Added to cart", { description: product.name });
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    dispatch(toggleWishlist(product.id));
    toast(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  }

  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="imageWrapper">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="image"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {product.tags && product.tags.length > 0 && (
          <div className="badges">
            {product.tags.map((tag) => (
              <span key={tag} className={`badge ${tag}`}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <button
          className={`wishlistBtn ${isWishlisted ? "wishlisted" : ""}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          <Heart size={15} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        <div className="actions">
          <button
            className="addBtn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? "Out of stock" : "Add to bag"}
          </button>
        </div>
      </div>

      <div className="body">
        <p className="category">{product.category}</p>
        <h3 className="name">{product.name}</h3>
        <div className="footer">
          <div className="prices">
            <span className="price">{formatCurrency(displayPrice)}</span>
            {product.discountPrice && (
              <span className="originalPrice">{formatCurrency(product.price)}</span>
            )}
          </div>
          <div className="rating">
            <Star size={12} className="star" fill="currentColor" />
            {product.rating}
          </div>
        </div>
      </div>
    </Link>
  );
}
