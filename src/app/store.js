import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../feature/order/fetchOrder";
import cartReducer from "../feature/order/cartSlice";
import wishlistReducer from "../feature/order/wishlistSlice";
export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});
