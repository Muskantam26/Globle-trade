import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import leadReducer from './leadSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    lead: leadReducer,
  },
});
