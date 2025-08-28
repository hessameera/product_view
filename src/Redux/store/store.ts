import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { apiSlice } from "../appSlices";
export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
