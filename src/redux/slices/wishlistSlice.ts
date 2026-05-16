import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WISHLIST_KEY } from "@/utils/constants";

interface WishlistState {
  ids: string[];
}

function loadWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
}

const initialState: WishlistState = { ids: [] };

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    hydrateWishlist(state) {
      state.ids = loadWishlist();
    },
    toggleWishlist(state, action: PayloadAction<string>) {
      const idx = state.ids.indexOf(action.payload);
      if (idx === -1) {
        state.ids.push(action.payload);
      } else {
        state.ids.splice(idx, 1);
      }
      saveWishlist(state.ids);
    },
  },
});

export const { hydrateWishlist, toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
