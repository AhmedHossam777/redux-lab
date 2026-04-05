import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const API_URL = "http://localhost:3000/products";

export interface Product {
  id: number;
  name: string;
  price: number;
  isAddedToCart: boolean;
}

export interface ProductState {
  data: Product[];
  status: "pending" | "loading" | "error" | "succeeded";
  error: string | null;
}

const initialState: ProductState = {
  data: [],
  status: "pending",
  error: null,
};

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      return rejectWithValue("Failed to fetch products");
    }

    const data: Product[] = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return rejectWithValue("Failed to fetch products");
  }
});

export const productsSlice = createSlice({
  name: "products",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.data = action.payload;
      state.error = null;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.status = "error";
      state.error = action.payload ?? "Failed to fetch products";
    });
  },
});

export default productsSlice.reducer;
