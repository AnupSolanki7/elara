import Link from "next/link";
import { CheckCircle, Package, Truck, RefreshCw } from "lucide-react";
import "./success.scss";

function generateOrderId() {
  return "ELA-" + Math.random().toString(36).substr(2, 8).toUpperCase();
}

const orderId = generateOrderId();

export default function SuccessPage() {
  return (
    <div className="success-page">
      <div className="icon">
        <CheckCircle size={40} />
      </div>

      <h1 className="title">Order Confirmed!</h1>
      <p className="subtitle">
        Thank you for your purchase. We've received your order and will send you a
        confirmation email shortly.
      </p>

      <div className="orderId">
        Order ID: <strong>{orderId}</strong>
      </div>

      <div className="actions">
        <Link href="/products" className="primaryBtn">
          Continue Shopping
        </Link>
        <Link href="/" className="secondaryBtn">
          Back to Home
        </Link>
      </div>

      <div className="perks">
        <div className="perk">
          <div className="perkIcon">
            <Package size={20} />
          </div>
          <p className="perkTitle">Order Processing</p>
          <p className="perkDesc">Usually 1–2 business days</p>
        </div>
        <div className="perk">
          <div className="perkIcon">
            <Truck size={20} />
          </div>
          <p className="perkTitle">Standard Delivery</p>
          <p className="perkDesc">3–5 business days</p>
        </div>
        <div className="perk">
          <div className="perkIcon">
            <RefreshCw size={20} />
          </div>
          <p className="perkTitle">Free Returns</p>
          <p className="perkDesc">30-day return window</p>
        </div>
      </div>
    </div>
  );
}
