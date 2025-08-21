import { createSlice } from "@reduxjs/toolkit";
import { add } from "lodash";

const reservationInitialStateGlobal = {
  total_fare_global: 0,
  total_fare_discount_global: 0,
  vehicleDetailsGlobal: {},
  fareBreakUpDetailsGlobal: {},
};

const reservationSliceGlobal = createSlice({
  name: "reservetionSlcieGlobal",
  initialState: reservationInitialStateGlobal,
  reducers: {
    addTotalFareGlobal: (state, action) => {
      state.total_fare_global = action.payload.total_fare_global;
    },
    addTotalFareAfterDiscountGlobal: (state, action) => {
      state.total_fare_discount_global =
        action.payload.total_fare_discount_global;
    },

    addVehicleDetailsGlobal: (state, action) => {
      state.vehicleDetailsGlobal = action.payload.vehicleDetailsGlobal;
    },

    addFareBreakUpDetailsGlobal: (state, action) => {
      state.fareBreakUpDetailsGlobal = action.payload.fareBreakUpDetailsGlobal;
    },

    resetReservationGlobal: () => {
      return reservationInitialStateGlobal;
    },
  },
});

export const {
  addTotalFareGlobal,
  addTotalFareAfterDiscountGlobal,
  addVehicleDetailsGlobal,
  addFareBreakUpDetailsGlobal,
} = reservationSliceGlobal.actions;

export default reservationSliceGlobal.reducer;
