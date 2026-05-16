"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { clearCart } from "@/redux/slices/cartSlice";
import { CheckoutFormData } from "@/types/cart";
import PaymentMethods from "@/components/checkout/PaymentMethods";
import "./CheckoutForm.scss";

const initialForm: CheckoutFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
  paymentMethod: "card",
};

export default function CheckoutForm() {
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  function set(field: keyof CheckoutFormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    dispatch(clearCart());
    router.push("/success");
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <section className="section">
        <h2 className="sectionTitle">Shipping Information</h2>

        <div className="row">
          <div className="field">
            <label className="label">First name</label>
            <input
              className="input"
              value={form.firstName}
              onChange={set("firstName")}
              placeholder="Jane"
              required
            />
          </div>
          <div className="field">
            <label className="label">Last name</label>
            <input
              className="input"
              value={form.lastName}
              onChange={set("lastName")}
              placeholder="Doe"
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              value={form.email}
              onChange={set("email")}
              placeholder="jane@example.com"
              required
            />
          </div>
          <div className="field">
            <label className="label">Phone</label>
            <input
              type="tel"
              className="input"
              value={form.phone}
              onChange={set("phone")}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>

        <div className="field">
          <label className="label">Address</label>
          <input
            className="input"
            value={form.address}
            onChange={set("address")}
            placeholder="123 Main Street, Apt 4B"
            required
          />
        </div>

        <div className="row">
          <div className="field">
            <label className="label">City</label>
            <input
              className="input"
              value={form.city}
              onChange={set("city")}
              placeholder="New York"
              required
            />
          </div>
          <div className="field">
            <label className="label">State</label>
            <input
              className="input"
              value={form.state}
              onChange={set("state")}
              placeholder="NY"
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label className="label">ZIP Code</label>
            <input
              className="input"
              value={form.zip}
              onChange={set("zip")}
              placeholder="10001"
              required
            />
          </div>
          <div className="field">
            <label className="label">Country</label>
            <select className="select" value={form.country} onChange={set("country")}>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>India</option>
            </select>
          </div>
        </div>
      </section>

      <PaymentMethods
        selected={form.paymentMethod}
        onChange={(v) => setForm((prev) => ({ ...prev, paymentMethod: v }))}
      />

      <button type="submit" className="submitBtn" disabled={submitting}>
        {submitting ? "Placing order…" : "Place Order"}
      </button>
    </form>
  );
}
