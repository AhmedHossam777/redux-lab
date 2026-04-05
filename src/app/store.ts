import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productSlice";
import selectedProductReducer from "../features/product-details/productDetailsSlice";

export const store = configureStore({
  reducer: { productsReducer, selectedProductReducer },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
