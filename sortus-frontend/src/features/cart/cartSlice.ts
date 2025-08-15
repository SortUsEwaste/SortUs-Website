import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

export interface Tag {
  name: string;
}

export interface Product {
  product: any;
  _id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  points: number;
  tags: Tag[];
  isHighlighted: boolean;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  loading: boolean;
  error: string | null;
  message: string | null;
  productCartList: CartItem[];
}

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api/cart`;

const initialState: CartState = {
  loading: false,
  error: null,
  message: null,
  productCartList: [],
};

// 🚀 Add to Cart
export const addProductToCart = createAsyncThunk<
  CartItem,
  { productId: string; quantity: number; userId: string },
  { rejectValue: string }
>("cart/addProduct", async ({ productId, quantity, userId }, thunkAPI) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/add`,
      { productId, quantity, userId },
      { withCredentials: true }
    );
    return response.data;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.message || "Failed to add product to cart"
    );
  }
});

// 🚀 Fetch Cart (by userId)
export const fetchCart = createAsyncThunk<
  CartItem[],
  { userId: string },
  { rejectValue: string }
>("cart/fetch", async ({ userId }, thunkAPI) => {
  try {
    const response = await axios.get(`${API_BASE_URL}?userId=${userId}`, {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.message || "Failed to fetch cart"
    );
  }
});

// 🚀 Remove Product
export const removeProductFromCart = createAsyncThunk<
  string,
  { productId: string; userId: string },
  { rejectValue: string }
>("cart/removeProduct", async ({ productId, userId }, thunkAPI) => {
  try {
    await axios.delete(`${API_BASE_URL}/remove/${productId}?userId=${userId}`, {
      withCredentials: true,
    });
    return productId;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.message || "Failed to remove product"
    );
  }
});

// 🚀 Increment
export const incrementItem = createAsyncThunk<
  { productId: string },
  { productId: string; userId: string },
  { rejectValue: string }
>("cart/incrementItem", async ({ productId, userId }, thunkAPI) => {
  try {
    await axios.patch(
      `${API_BASE_URL}/increment/${productId}?userId=${userId}`,
      {},
      { withCredentials: true }
    );
    return { productId };
  } catch (error: any) {
    return thunkAPI.rejectWithValue("Failed to increment product quantity");
  }
});

// 🚀 Decrement
export const decrementItem = createAsyncThunk<
  { productId: string },
  { productId: string; userId: string },
  { rejectValue: string }
>("cart/decrementItem", async ({ productId, userId }, thunkAPI) => {
  try {
    await axios.patch(
      `${API_BASE_URL}/decrement/${productId}?userId=${userId}`,
      {},
      { withCredentials: true }
    );
    return { productId };
  } catch (error: any) {
    return thunkAPI.rejectWithValue("Failed to decrement product quantity");
  }
});

export const clearCartFromDB = createAsyncThunk(
  "cart/clearCartFromDB",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/cart/clear/${userId}`,
        {
          withCredentials: true,
        }
      );
      if (response) {
        return true;
      }
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to clear cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    clearMessage(state) {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProductToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(addProductToCart.fulfilled, (state, action) => {
        state.loading = false;
        const existingIndex = state.productCartList.findIndex(
          (item) => item._id === action.payload._id
        );
        if (existingIndex !== -1) {
          state.productCartList[existingIndex].quantity +=
            action.payload.quantity;
        } else {
          state.productCartList.push(action.payload);
        }
        state.message = "Product added to cart";
      })
      .addCase(addProductToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Add to cart failed";
      })

      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.productCartList = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch cart failed";
      })

      .addCase(removeProductFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeProductFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.productCartList = state.productCartList.filter(
          (item) => item._id !== action.payload
        );
        state.message = "Product removed from cart";
      })
      .addCase(removeProductFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Remove product failed";
      })

      .addCase(incrementItem.fulfilled, (state, action) => {
        const index = state.productCartList.findIndex(
          (item) => item._id === action.payload.productId
        );
        if (index !== -1 && state.productCartList[index].quantity < 5) {
          state.productCartList[index].quantity += 1;
        }
      })
      .addCase(clearCartFromDB.fulfilled, (state) => {
        state.productCartList = []; // optional UI clearing
      })
      .addCase(decrementItem.fulfilled, (state, action) => {
        const index = state.productCartList.findIndex(
          (item) => item._id === action.payload.productId
        );
        if (index !== -1 && state.productCartList[index].quantity > 1) {
          state.productCartList[index].quantity -= 1;
        }
      });
  },
});

export const { clearError, clearMessage } = cartSlice.actions;
export default cartSlice.reducer;
