"use client";

import Image from "next/image";
import { useAppSelector, selectCartItems } from "@/redux/hooks";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CartSummary from "@/components/cart/CartSummary";
import { formatCurrency } from "@/utils/formatCurrency";
import "./checkout.scss";

export default function CheckoutPage() {
  const items = useAppSelector(selectCartItems);

  return (
    <div className="checkout-page">
      <h1 className="title">Checkout</h1>

      <div className="layout">
        <CheckoutForm />

        <div className="sidebar">
          <div className="orderItems">
            <p className="orderTitle">Your Order</p>
            {items.map((item) => (
              <div key={item.id} className="orderItem">
                <div className="orderImg">
                  <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} sizes="56px" />
                </div>
                <div className="orderMeta">
                  <p className="orderName">{item.name}</p>
                  <p className="orderSub">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="orderPrice">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <CartSummary />
        </div>
      </div>
    </div>
  );
}
