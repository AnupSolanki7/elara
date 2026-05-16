"use client";

import { useAppDispatch, useAppSelector, selectCartItems, selectCartCount } from "@/redux/hooks";
import { clearCart } from "@/redux/slices/cartSlice";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import EmptyState from "@/components/shared/EmptyState";
import { ShoppingBag } from "lucide-react";
import "./cart.scss";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);

  if (items.length === 0) {
    return (
      <div style={{ paddingTop: "4rem", paddingBottom: "8rem" }}>
        <EmptyState
          title="Your bag is empty"
          description="Looks like you haven't added anything yet. Discover our curated collection."
          actionLabel="Start shopping"
          actionHref="/products"
          icon={<ShoppingBag size={24} />}
        />
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="header">
        <div>
          <h1 className="title">Your Bag</h1>
          <p className="count">{count} {count === 1 ? "item" : "items"}</p>
        </div>
        <button className="clearBtn" onClick={() => dispatch(clearCart())}>
          Clear all
        </button>
      </div>

      <div className="layout">
        <div className="items">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <CartSummary />
      </div>
    </div>
  );
}
