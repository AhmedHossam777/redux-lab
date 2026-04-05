import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../products/productSlice";

export interface SelectedProductState {
  product: Product | null;
}

const initialState: SelectedProductState = {
  product: null,
};

export const selectedProductSlice = createSlice({
  name: "selectedProduct",
  initialState,
  reducers: {
    selectProduct: (state, action: PayloadAction<Product>) => {
      state.product = action.payload;
    },
    clearSelectedProduct: (state) => {
      state.product = null;
    },
  },
});

export const { selectProduct, clearSelectedProduct } =
  selectedProductSlice.actions;

export default selectedProductSlice.reducer;
