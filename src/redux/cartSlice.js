import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // { [id]: { id, name, price, image, quantity } }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const plant = action.payload;
      const existing = state.items[plant.id];
      if (existing) return; // from product page, only once
      state.items[plant.id] = { ...plant, quantity: 1 };
    },
    increaseQty(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      }
    },
    decreaseQty(state, action) {
      const id = action.payload;
      if (!state.items[id]) return;
      if (state.items[id].quantity === 1) {
        delete state.items[id];
      } else {
        state.items[id].quantity -= 1;
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      delete state.items[id];
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

export default cartSlice.reducer;
