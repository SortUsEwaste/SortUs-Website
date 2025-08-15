import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
interface Product {
  _id: string;
  name: string;
  images: { name: string }[];
  points: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Address {
  address: string;
  landmark: string;
  state: string;
  city: string;
  pincode: string;
}

interface Order {
  _id: string;
  items: OrderItem[];
  totalPoints: number;
  deliverySlot: string;
  address: Address;
  notes?: string;
  status: string;
  createdAt: string;
}

interface OrderState {
  orders: Order[];
  selectedOrder: Order | null;
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: OrderState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null,
  success: false,
};

const API_URL = `${import.meta.env.VITE_API_URL}/api/orders`;

// 🔄 Create Order
export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (orderData: any, { rejectWithValue }) => {
    try {
      const res = await axios.post(API_URL, orderData, {
        withCredentials: true,
      });
      return res.data.order;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create order"
      );
    }
  }
);

// 📥 Fetch User Orders
export const fetchUserOrders = createAsyncThunk(
  "orders/fetchUserOrders",
  async (userId: string, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/user/${userId}`, {
        withCredentials: true,
      });
      return res.data.orders as Order[];
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch orders"
      );
    }
  }
);

// 📄 Fetch One Order
export const fetchOrderById = createAsyncThunk(
  "orders/fetchOrderById",
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/${id}`, {
        withCredentials: true,
      });
      return res.data.order;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Order not found");
    }
  }
);

// ✏️ Update Order
export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async (
    { id, updatedData }: { id: string; updatedData: any },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updatedData, {
        withCredentials: true,
      });
      return res.data.order;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update order"
      );
    }
  }
);

// ❌ Delete Order
export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
      return id;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete order"
      );
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.selectedOrder = null;
    },
    clearCart: (state) => {
      state.orders = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.unshift(action.payload);
        state.success = true;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch Orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch One Order
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.orders = state.orders.map((o) =>
          o._id === action.payload._id ? action.payload : o
        );
        if (
          state.selectedOrder &&
          state.selectedOrder._id === action.payload._id
        ) {
          state.selectedOrder = action.payload;
        }
      })

      // Delete
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((o) => o._id !== action.payload);
        if (state.selectedOrder?._id === action.payload) {
          state.selectedOrder = null;
        }
      });
  },
});

export const { clearOrderState, clearCart } = orderSlice.actions;
export default orderSlice.reducer;
