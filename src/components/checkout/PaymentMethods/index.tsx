"use client";

import { CheckoutFormData } from "@/types/cart";
import "./PaymentMethods.scss";

type PaymentMethod = CheckoutFormData["paymentMethod"];

const methods: { id: PaymentMethod; name: string; desc: string }[] = [
  { id: "card", name: "Credit / Debit Card", desc: "Visa, Mastercard, Amex" },
  { id: "upi", name: "UPI", desc: "Pay via Google Pay, PhonePe, etc." },
  { id: "cod", name: "Cash on Delivery", desc: "Pay when you receive your order" },
];

interface Props {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export default function PaymentMethods({ selected, onChange }: Props) {
  return (
    <section className="payment-methods">
      <h2 className="title">Payment Method</h2>

      <div className="options">
        {methods.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`option ${selected === m.id ? "selected" : ""}`}
            onClick={() => onChange(m.id)}
          >
            <div className="radio">
              {selected === m.id && <div className="radioDot" />}
            </div>
            <div className="optionLabel">
              <span className="optionName">{m.name}</span>
              <span className="optionDesc">{m.desc}</span>
            </div>
          </button>
        ))}
      </div>

      {selected === "card" && (
        <div className="cardFields">
          <input className="input" placeholder="Card number" maxLength={19} />
          <input className="input half" placeholder="MM / YY" maxLength={7} />
          <input className="input half" placeholder="CVV" maxLength={4} type="password" />
        </div>
      )}

      {selected === "upi" && (
        <input className="input" placeholder="Enter UPI ID (e.g. name@upi)" />
      )}
    </section>
  );
}
