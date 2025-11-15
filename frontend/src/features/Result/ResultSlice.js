import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getalltopos = createAsyncThunk(
  "topo/getTopoOrder",
  async () => {
     const res = await axios.get("http://localhost:5000/api/result/getresult");
    return res.data;
  }
);

const resultSlice = createSlice({
  name: "Res",
  initialState: {
    Result: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getalltopos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getalltopos.fulfilled, (state, action) => {
        state.loading = false;

        console.log(action.payload,"aaaaaaaa")
        
        state.Result = action.payload
      })
      .addCase(getalltopos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

const reusltReducer = resultSlice.reducer
export default reusltReducer