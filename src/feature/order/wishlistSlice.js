import { createSlice } from "@reduxjs/toolkit";

const WishlistStorage = () => {
  const data = localStorage.getItem("wishlist");
  return data ? JSON.parse(data) : [];
};

const saveWishlist = (wishlist) => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
};

const initialState = {
  wishlistItems: WishlistStorage(),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    wishlistCheck: (state, action) => {
      const product = action.payload;
      const exists = state.wishlistItems.find((item) => item.id === product.id);

      if (exists) {
        state.wishlistItems = state.wishlistItems.filter(
          (item) => item.id !== product.id,
        );
      } else {
        state.wishlistItems.push(product);
      }
      saveWishlist(state.wishlistItems);
    },

    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item.id !== action.payload,
      );
      saveWishlist(state.wishlistItems);
    },
  },
});

export const { wishlistCheck, removeFromWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
