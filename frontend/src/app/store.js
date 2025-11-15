import { configureStore } from "@reduxjs/toolkit";
import toposliceReducer from "../features/InputSlice/inputSlice";
import reusltReducer from "../features/Result/ResultSlice";
  
export const store = configureStore({
  reducer: {
    topo: toposliceReducer,
    result:reusltReducer
  },
});

export default store;
