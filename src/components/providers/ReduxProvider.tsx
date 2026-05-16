"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { hydrateCart } from "@/redux/slices/cartSlice";
import { hydrateWishlist } from "@/redux/slices/wishlistSlice";

function Hydrator() {
  useEffect(() => {
    store.dispatch(hydrateCart());
    store.dispatch(hydrateWishlist());
  }, []);
  return null;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <Hydrator />
      {children}
    </Provider>
  );
}
