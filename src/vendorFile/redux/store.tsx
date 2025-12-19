import { configureStore, combineReducers } from '@reduxjs/toolkit';

import userReducer from './reducer';
import imageUploadReducer from './ImageUploadReducer';

const rootReducer = combineReducers({
  user: userReducer,
  image_upload: imageUploadReducer,
});

export const reduxStore = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type AppDispatch = typeof reduxStore.dispatch;
export type RootState = ReturnType<typeof reduxStore.getState>;
