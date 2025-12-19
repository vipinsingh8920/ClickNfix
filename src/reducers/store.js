import { configureStore } from '@reduxjs/toolkit';
import allReducers from './index';

export const store = configureStore({
  reducer: allReducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
