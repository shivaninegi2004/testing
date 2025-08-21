import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  routeInventoryObject: null,
};

const globalFinalReservation = createSlice({
  name: "globalFinalReservation",
  initialState: initialState,
  reducers: {
    addGlobalReservationData: (state, action) => {
      state.routeInventoryObject = action.payload;
    },
    clearAddGlobalReservationData: () => initialState,
  },
});

export const { addGlobalReservationData, clearAddGlobalReservationData } =
globalFinalReservation.actions;

export default globalFinalReservation.reducer;
