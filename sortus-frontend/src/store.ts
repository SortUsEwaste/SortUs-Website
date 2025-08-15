import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./features/product/productSlice";
import cartReducer from "./features/cart/cartSlice";
import orderReducer from "./features/order/orderSlice";
import forgotPasswordReducer from "./features/forgotPassword/forgotPasswordSlice";

const store = configureStore({
  reducer: {
    product: productReducer,
    forgotPassword: forgotPasswordReducer,
    cart: cartReducer,
    order: orderReducer,
  },
});

export { store };
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
