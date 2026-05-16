"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useAppSelector, selectCartTotal } from "@/redux/hooks";
import { formatCurrency } from "@/utils/formatCurrency";
import { SHIPPING_THRESHOLD, SHIPPING_COST, TAX_RATE } from "@/utils/constants";
import "./CartSummary.scss";

export default function CartSummary() {
  const subtotal = useAppSelector(selectCartTotal);
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = subtotal + shipping + tax;

  return (
    <aside className="cart-summary">
      <h2 className="title">Order Summary</h2>

      <div className="lines">
        <div className="line">
          <span>Subtotal</span>
          <span className="lineValue">{formatCurrency(subtotal)}</span>
        </div>
        <div className="line">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="free">Free</span>
          ) : (
            <span className="lineValue">{formatCurrency(shipping)}</span>
          )}
        </div>
        <div className="line">
          <span>Estimated tax</span>
          <span className="lineValue">{formatCurrency(tax)}</span>
        </div>
      </div>

      <hr className="divider" />

      <div className="total">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>

      <Link href="/checkout">
        <button className="checkoutBtn">Proceed to Checkout</button>
      </Link>

      <Link href="/products" className="continueLink">
        Continue shopping
      </Link>

      <p className="note">
        <ShieldCheck size={14} /> Secure checkout · SSL encrypted
      </p>
    </aside>
  );
}
