"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";
import { useAppDispatch, useAppSelector, selectWishlistIds } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import { toggleWishlist } from "@/redux/slices/wishlistSlice";
import { formatCurrency, getDiscountPercent } from "@/utils/formatCurrency";
import { products } from "@/data/products";
import ProductGallery from "@/components/products/ProductGallery";
import ProductGrid from "@/components/products/ProductGrid";
import SectionHeader from "@/components/shared/SectionHeader";
import "./product-detail.scss";

interface Props {
  product: Product;
}

export default function ProductDetailClient({ product }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);

  const displayPrice = product.discountPrice ?? product.price;
  const discount = product.discountPrice
    ? getDiscountPercent(product.price, product.discountPrice)
    : null;

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const filledStars = Math.round(product.rating);

  function handleAddToCart() {
    const item: CartItem = {
      id: `${product.id}-${selectedColor.name}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      price: displayPrice,
      image: product.images[0],
      quantity: 1,
      color: selectedColor.name,
      size: selectedSize,
      stock: product.stock,
    };
    dispatch(addToCart(item));
    toast.success("Added to bag", { description: `${product.name} — ${selectedSize}` });
  }

  function handleWishlist() {
    dispatch(toggleWishlist(product.id));
    toast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist");
  }

  return (
    <div className="product-detail">
      <nav className="breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products">Shop</Link>
        <ChevronRight size={14} />
        <Link href={`/products?category=${product.category}`}>{product.category}</Link>
        <ChevronRight size={14} />
        <span>{product.name}</span>
      </nav>

      <div className="layout">
        <ProductGallery images={product.images} name={product.name} />

        <div className="details">
          <p className="category">{product.category}</p>
          <h1 className="name">{product.name}</h1>

          <div className="ratingRow">
            <div className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill={i < filledStars ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="ratingText">{product.rating}</span>
            <span className="reviewCount">({product.reviewCount} reviews)</span>
          </div>

          <div className="priceRow">
            <span className="price">{formatCurrency(displayPrice)}</span>
            {product.discountPrice && (
              <>
                <span className="originalPrice">{formatCurrency(product.price)}</span>
                <span className="saveBadge">Save {discount}%</span>
              </>
            )}
          </div>

          <p className="description">{product.description}</p>

          <hr className="divider" />

          <div className="optionGroup">
            <p className="optionLabel">
              Color <span>— {selectedColor.name}</span>
            </p>
            <div className="colorOptions">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  className={`colorBtn ${selectedColor.name === color.name ? "selected" : ""}`}
                  style={{ background: color.hex }}
                  onClick={() => setSelectedColor(color)}
                  title={color.name}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          <div className="optionGroup">
            <p className="optionLabel">
              Size <span>— {selectedSize}</span>
            </p>
            <div className="sizeOptions">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`sizeBtn ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <p className={`stock ${product.stock <= 5 ? "low" : ""}`}>
            {product.stock === 0 ? (
              "Out of stock"
            ) : product.stock <= 5 ? (
              <>
                Only <strong>{product.stock} left</strong> in stock
              </>
            ) : (
              <>
                <strong>{product.stock}</strong> in stock
              </>
            )}
          </p>

          <div className="ctas">
            <button
              className="addBtn"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              Add to bag
            </button>
            <button
              className={`wishlistBtn ${isWishlisted ? "wishlisted" : ""}`}
              onClick={handleWishlist}
              aria-label="Toggle wishlist"
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related">
          <SectionHeader
            label="You may also like"
            title="Related Products"
            viewAllHref={`/products?category=${product.category}`}
          />
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}
