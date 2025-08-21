import { getPercentAmount, getPercentAmountWithCeil } from "@/utils/util";
import { createSlice } from "@reduxjs/toolkit";

const reservationStateIndiaV2 = {
  baseFareIndia: 0,
  tax: 0, // 5 PERCENT TAX ON BASE FARE
  sellerDiscountIndia: 0, // TOTAL DISCOUNT
  totalChargeWithoutTax: 0,
  grandTotalPayAmount: 0,
  discountedTotalPayAmount: 0,
  inclusionsInCarInventoryIndia: [],
  chooseExtraIndia: [],
  driverCharge: 0,
  appliedCoupons: [],
};

const reservationIndiaSliceV2 = createSlice({
  name: "reservationIndiaSliceV2",
  initialState: reservationStateIndiaV2,
  reducers: {
    setBaseFareIndia: (state, action) => {
      const { basefare } = action.payload || {};
      state.baseFareIndia = basefare;
    },
    setSellerDiscountIndia: (state, action) => {
      const { sellerDiscount } = action.payload || {};
      state.sellerDiscountIndia = sellerDiscount;
    },

    setTaxIndia: (state, action) => {
      let totalChargeWithoutTaxTemp = state.totalChargeWithoutTax;
      const taxOnBase = getPercentAmountWithCeil(totalChargeWithoutTaxTemp, 5);
      state.tax = taxOnBase;
    },

    setTotalChargeWithoutCharge: (state, action) => {
      // NOTE 1 : grandTotalPayAmount IS TOTAL WITHOUT ANY DISOUNT =====================
      // NOTE 2 : grandTotalPayAmount IS TOTAL BASEFARE , TAX (5%) , INCLUSIONS , CHOOSE EXTRA =====================

      const {
        baseFareIndia,
        inclusionsInCarInventoryIndia,
        chooseExtraIndia,
        driverCharge,
        appliedCoupons,
      } = state;

      const safeInclusions = JSON.parse(
        JSON.stringify(inclusionsInCarInventoryIndia || [])
      );

      const inclusionsTotal = safeInclusions.reduce(
        (acc, item) => acc + (item.amount || 0),
        0
      );

      const chooseExtraTotal = chooseExtraIndia.reduce(
        (acc, curr) => acc + curr.price.daily || 0,
        0
      );

      console.log(
        "baseFareIndia =>",
        baseFareIndia,
        "inclusionsTotal =>",
        inclusionsTotal,
        "chooseExtraTotal =>",
        chooseExtraTotal,
        "driverCharge =>",
        driverCharge
      );
      let totalAmount =
        baseFareIndia + inclusionsTotal + chooseExtraTotal + driverCharge;

      if ( Array.isArray(appliedCoupons) && appliedCoupons?.length > 0) {
        const { codePercentage } = appliedCoupons[0];

        let discountedAmount = getPercentAmountWithCeil(
          totalAmount,
          codePercentage
        );

        console.log(discountedAmount, "discountedAmount73");
        totalAmount = totalAmount - discountedAmount;
        console.log(totalAmount, "totalAmount85");
        state.sellerDiscountIndia = discountedAmount;
        console.log(totalAmount, "totalAmount87");
      }

      state.totalChargeWithoutTax = totalAmount;
    },

    setDriverCharge: (state, action) => {
      const { driverCharge } = action.payload;
      state.driverCharge = driverCharge;
    },

    setGrandTotalPayAmount: (state, action) => {
      const { tax, totalChargeWithoutTax } = state;
      let totalAmount = totalChargeWithoutTax + tax;
      state.grandTotalPayAmount = totalAmount;
    },

    setInclusionsInCarInventoryIndia: (state, action) => {
      const { inclusionsCharges } = action.payload || {};
      state.inclusionsInCarInventoryIndia = inclusionsCharges;
    },

    setChooseExtraIndia: (state, action) => {
      const { chooseExtraEl } = action.payload || {};

      const index = state.chooseExtraIndia.findIndex(
        (item) => item.id === chooseExtraEl.id
      );

      if (index !== -1) {
        state.chooseExtraIndia.splice(index, 1);
      } else {
        state.chooseExtraIndia.push(chooseExtraEl);
      }
    },

    setAppliedCoupons: (state, action) => {
      const { couponItem } = action.payload;

      let appliedCouponslenght = state?.appliedCoupons;

      if (appliedCouponslenght?.length === 0) {
        state.appliedCoupons.push(couponItem);
      }
      // state.appliedCoupons =[];
    },

    resetInitialStateThirdPage: (state, action) => {
      state.baseFareIndia = 0;
      state.tax = 0; // 5 PERCENT TAX ON BASE FARE
      state.sellerDiscountIndia = 0;
      state.grandTotalPayAmount = 0;
      state.discountedTotalPayAmount = 0;
      state.inclusionsInCarInventoryIndia = [];
      state.chooseExtraIndia = [];
      state.driverCharge = 0;
      state.appliedCoupons = [];
    },
  },
});

export const {
  setBaseFareIndia,
  setSellerDiscountIndia,
  setTotalChargeWithoutCharge,
  setGrandTotalPayAmount,
  setTaxIndia,
  setDriverCharge,
  setInclusionsInCarInventoryIndia,
  setChooseExtraIndia,
  resetInitialStateThirdPage,
  setAppliedCoupons,
} = reservationIndiaSliceV2.actions;

export default reservationIndiaSliceV2.reducer;
