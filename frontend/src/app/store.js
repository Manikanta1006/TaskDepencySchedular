import { configureStore } from "@reduxjs/toolkit";
import toposliceReducer from "../features/Result/ResultSlice";
 
export const store = configureStore({
  reducer: {
    topo: toposliceReducer,
  },
});

export default store;
