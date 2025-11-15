import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getTopoOrder = createAsyncThunk(
  "topo/getTopoOrder",
  async (graphData) => {
    console.log(graphData,"gggggggg")
    const res = await axios.post("http://localhost:5000/topological-sort", graphData);
    return res.data;
  }
);

const topoSlice = createSlice({
  name: "topo",
  initialState: {
    order: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTopoOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTopoOrder.fulfilled, (state, action) => {
        state.loading = false;

        state.order = action.payload.order;
      })
      .addCase(getTopoOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

const toposliceReducer = topoSlice.reducer
export default toposliceReducer
