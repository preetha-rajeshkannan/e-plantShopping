import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';

// Create Redux store
const store = configureStore({
  reducer: {
    cart: cartReducer, // cart slice
  },
});

export default store;