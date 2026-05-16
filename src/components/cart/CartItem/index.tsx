"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types/cart";
import { useAppDispatch } from "@/redux/hooks";
import { removeFromCart, updateQuantity } from "@/redux/slices/cartSlice";
import { formatCurrency } from "@/utils/formatCurrency";
import "./CartItem.scss";

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const dispatch = useAppDispatch();

  return (
    <div className="cart-item">
      <div className="imageWrap">
        <Image src={item.image} alt={item.name} fill className="image" sizes="88px" />
      </div>

      <div className="body">
        <div className="top">
          <h3 className="name">{item.name}</h3>
          <button
            className="removeBtn"
            onClick={() => dispatch(removeFromCart(item.id))}
            aria-label="Remove item"
          >
            <Trash2 size={15} />
          </button>
        </div>

        <div className="meta">
          {item.color && (
            <span className="metaItem">
              Color: <span>{item.color}</span>
            </span>
          )}
          {item.size && (
            <span className="metaItem">
              Size: <span>{item.size}</span>
            </span>
          )}
        </div>

        <div className="bottom">
          <span className="price">{formatCurrency(item.price * item.quantity)}</span>

          <div className="qty">
            <button
              className="qtyBtn"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
              disabled={item.quantity <= 1}
              aria-label="Decrease"
            >
              −
            </button>
            <span className="qtyNum">{item.quantity}</span>
            <button
              className="qtyBtn"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
              disabled={item.quantity >= item.stock}
              aria-label="Increase"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
