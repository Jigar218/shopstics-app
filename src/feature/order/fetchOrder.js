import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  isError: null,
  searchText: "",
};

export const fetchProduct = createAsyncThunk(
  "getProduct",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://698440f4885008c00db07d69.mockapi.io/products",
      );
      if (!response.ok) {
        return rejectWithValue("Failed to load Data");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const ProductSlice = createSlice({
  name: "productApp",
  initialState,
  reducers: {
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchProduct.pending, (state) => {
        state.loading = true;
        state.isError = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false;
        state.isError = action.payload;
      });
  },
});
export const { setSearchText } = ProductSlice.actions;
export default ProductSlice.reducer;
