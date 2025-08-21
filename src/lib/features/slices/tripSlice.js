import { createSlice } from "@reduxjs/toolkit";

const tripSlice = createSlice({
  name: "trip",
  initialState: {
    tripCode: 2,
  },
  reducers: {
    setTripCode: (state, action) => {
      // console.log(action.payload);
      state.tripCode = action.payload; // Update the tripCode
    },
    clearTripCode: (state) => {
      state.tripCode = null; // Reset tripCode to null
    },
  },
});

export const { setTripCode, clearTripCode } = tripSlice.actions;

export default tripSlice.reducer;