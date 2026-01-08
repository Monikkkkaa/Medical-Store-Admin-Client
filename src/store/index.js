import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import userSlice from './slices/userSlice';
import medicineSlice from './slices/medicineSlice';
import orderSlice from './slices/orderSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    users: userSlice,
    medicines: medicineSlice,
    orders: orderSlice,
  },
});

export default store;