import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  subtotal: 0,
  shipping: 0,
  handlingCharge: 0,
  total: 0,
  address: null,
};
const finalAmount = (state) => {
  const { cartItems } = state;

  const cartSubtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  state.subtotal = cartSubtotal;
  state.shipping = 40;
  state.handlingCharge = 10;
  state.total = cartSubtotal + state.shipping + state.handlingCharge;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.cartItems.find(
        (item) => item.id === product.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({ ...product, quantity: 1 });
      }
      finalAmount(state);
    },

    incrementQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item && item.quantity < item.stock) {
        item.quantity += 1;
      }

      finalAmount(state);
    },

    decrementQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
      finalAmount(state);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);
      finalAmount(state);
    },
    addressInfo: (state, action) => {
      state.address = action.payload;
    },
    cartEmpty: (state) => {
      state.cartItems = [];
      state.subtotal = 0;
      state.total = 0;
      state.shipping = 0;
      state.handlingCharge = 0;
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  addressInfo,
  cartEmpty,
} = cartSlice.actions;

export default cartSlice.reducer;
