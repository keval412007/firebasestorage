import { configureStore } from "@reduxjs/toolkit";
import registryReducer from "../features/registry/registrySlice";

export const store = configureStore({
  reducer: {
    registryState: registryReducer,
  },
});