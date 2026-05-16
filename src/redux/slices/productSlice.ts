import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductFilters, SortOption } from "@/types/product";
import { PRICE_RANGE_MAX } from "@/utils/constants";

const initialState: ProductFilters = {
  search: "",
  category: "all",
  priceRange: [0, PRICE_RANGE_MAX],
  sort: "relevance",
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceRange = action.payload;
    },
    setSort(state, action: PayloadAction<SortOption>) {
      state.sort = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setCategory, setPriceRange, setSort, resetFilters } =
  productSlice.actions;
export default productSlice.reducer;
