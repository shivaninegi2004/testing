import { createSlice } from "@reduxjs/toolkit";

const reservationInitialState = {
  countryName: "India",
  search_id: "",
  partnername: "wti", // auto-generated, default: "Unknown"
  start_time: "", // Date object
  end_time: "", // Date object
  platform_fee: 0,
  booking_gst: 0,
  one_way_distance: 0,
  distance: 0,
  flags: ["B2C"], // array of search IDs

  vehicle_details: {
    sku_id: "",
    type: "",
    subcategory: "",
    combustion_type: "",
    model: "",
    carrier: true,
    make_year_type: "",
    make_year: "",
  },
  source: {},
  destination: {},
  stopovers: [],
  trip_type_details: {},
  paid: false, // updated when booking is completed
  passenger: "", // ObjectId reference to 'chauffer payments'
  extrasSelected: [], // Array of ObjectId references to 'master extras'
  total_fare: 0, // from payment API
  total_fare_after_discount: 0, // from payment API
  amount_to_be_collected: 0, // from payment API
  cancelled_by: null,
  cancellation_reason: null,
  canceltime: null, // Date object
  inclusion_charges: [],
  apply_coupon: {
    appliedCoupons: [],
    discountAmount: 0,
    totalActualBookingAmount: 0,
    errorMessage: "",
    successMessage: "",
    isaPaymentDisabled: false,
  },
  tax: 5,
  base_fare: 0,
};

const reservationSlice = createSlice({
  name: "reservetionSlcie",
  initialState: reservationInitialState,
  reducers: {
    addStartTime: (state, action) => {
      state.start_time = action.payload;
    },
    addEndTime: (state, action) => {
      state.end_time = action.payload;
    },

    addVehicleDetail: (state, action) => {
      const {
        sku_id,
        type,
        subcategory,
        combustion_type,
        model,
        carrier,
        make_year_type,
        make_year,
      } = action.payload;

      state.vehicle_details.sku_id = sku_id;
      state.vehicle_details.type = type;
      state.vehicle_details.subcategory = subcategory;
      state.vehicle_details.combustion_type = combustion_type;
      state.vehicle_details.model = model;
      state.vehicle_details.carrier = carrier;
      state.vehicle_details.make_year_type = make_year_type;
      state.vehicle_details.make_year = make_year;
    },

    addSource: (state, action) => {
      const { sourceTitle, lat, lng, sourceCity } = action.payload;

      state.source.address = sourceTitle;
      state.source.latitude = lat;
      state.source.longitude = lng;
      state.source.city = sourceCity;
    },
    addDestination: (state, action) => {
      const { destinationTitle, destinationCity, lat, lng } = action.payload;

      state.destination.address = destinationTitle;
      state.destination.latitude = lat;
      state.destination.longitude = lng;
      state.destination.city = destinationCity;
    },

    addTripTypeDetail: (state, action) => {
      const { trip_type, basic_trip_type, airport_type } = action.payload;

      state.trip_type_details.basic_trip_type = trip_type; //outstation , airport
      state.trip_type_details.trip_type = basic_trip_type; //oneway, round local
      state.trip_type_details.airport_type = airport_type; //pick, drop, none
    },

    addDistance: (state, action) => {
      // console.log(action.payload, "addDistance");

      state.distance = action.payload;
    },
    addOneDistance: (state, action) => {
      // console.log(action.payload, "addDistance");

      state.one_way_distance = action.payload;
    },

    stopovers: (state, action) => {
      state.stopovers = [];
    },
    addBaseFare: (state, action) => {
      // console.log(action.payload , "addBaseFare")
      state.base_fare = action.payload;
    },
    addInclusion: (state, action) => {
      // console.log(action.payload , "addInclusion")
      state.inclusion_charges = [...action.payload];
    },
    addExtraSelected: (state, action) => {
      state.extrasSelected = [...action.payload];
    },
    applyCoupon: (state, action) => {
      if (state.apply_coupon?.appliedCoupons.length == 0) {
        state.apply_coupon?.appliedCoupons?.push(action.payload.coupon);
      } else {
        state.apply_coupon = { appliedCoupons: [] };
        state.apply_coupon.appliedCoupons.push(action.payload.coupon);
      }
    },
    removeCoupon: (state, action) => {
      state.apply_coupon.appliedCoupons = [];
    },
    addTotoalFare: (state, action) => {
      // console.log(action.payload, "addTotoalFare");

      state.total_fare = action.payload;
    },

    addTotalFareAfterDiscount: (state, action) => {
    
      state.total_fare_after_discount = action.payload;
    },

    addCouponErrorMessage: (state, action) => {
      // state.apply_coupon?.errorMessage = action.payload

      state.apply_coupon.errorMessage = action.payload;
    },
    addDiscountAmount: (state, action) => {
      state.apply_coupon.discountAmount = action.payload.amount;
    },
    addCouponSuccessMessage: (state, action) => {
      // state.apply_coupon?.errorMessage = action.payload

      // console.log(action.payload, "action.payload");

      state.apply_coupon.successMessage = action.payload;
    },

    addIsAPaymentDisabled: (state, action) => {
      state.isaPaymentDisabled = action.payload.value;
    },
    addTotalActualbookingAmount: (state, action) => {
      state.apply_coupon.totalActualBookingAmount =
        action.payload.totalActualBookingAmount;
    },
    resetReservation: () => {
   
      return reservationInitialState},
  },
});

export const {
  addStartTime,
  addEndTime,
  addVehicleDetail,
  addTripTypeDetail,
  addSource,
  addDestination,
  addBaseFare,
  addDistance,
  addOneDistance,
  addInclusion,
  addExtraSelected,
  applyCoupon,
  addTotoalFare,
  addTotalFareAfterDiscount,
  addCouponErrorMessage,
  addDiscountAmount,
  addIsAPaymentDisabled,
  removeCoupon,
  addCouponSuccessMessage,
  addTotalActualbookingAmount,
  resetReservation,
} = reservationSlice.actions;

export default reservationSlice.reducer;
