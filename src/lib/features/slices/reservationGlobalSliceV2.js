import { getPercentAmountWithCeil } from "@/utils/util";
import { createSlice } from "@reduxjs/toolkit";

const reservationStateGlobalV2 = {
  baseFareGlobal: 0,
  backendTotalFare: 0,
  totalChargeWithoutTaxGlobal: 0,
  tax: 0, // 5 PERCENT TAX ON BASE FARE
  sellerDiscountGlobal: 0, // TOTAL DISCOUNT
  grandTotalPayAmount: 0, // GRAND TOTAL ( BASE FARE + TAX +  INCLUSION  + DRIVER CHARGE + CHOOSE EXTRA )
  discountedTotalPayAmount: 0, // TOTAL DISCOUNT AMOUNT
  inclusionsInCarInventoryGlobal: [],
  chooseExtraGlobal: [],
  appliedCouponsGlobal: [],
};

const reservationGlobalSliceV2 = createSlice({
  name: "reservationGlobalSliceV2",
  initialState: reservationStateGlobalV2,
  reducers: {
    setBaseFareGlobal: (state, action) => {
      const { basefare } = action.payload || {};
      state.baseFareGlobal = basefare;
    },
    setSellerDiscountGlobal: (state, action) => {
      const { sellerDiscount } = action.payload || {};
      state.baseFareGlobal = sellerDiscount;
    },
    setBackendTotalFare: (state, action) => {
      const { backendTotalFare = 0 } = action.payload;

      state.backendTotalFare = backendTotalFare;
    },

    setDiscountedTotalPayAmount: (state, action) => {
      const { appliedCouponsGlobal } = state || {};

      const chooseExtraTotal = state.chooseExtraGlobal.reduce(
        (acc, curr) => acc + curr.price.daily || 0,
        0
      );

      const { backendTotalFare } = state || {};
      let totalAmount = chooseExtraTotal + backendTotalFare;

      if (appliedCouponsGlobal.length > 0) {
        const { codePercentage } = appliedCouponsGlobal[0];

        let discountedAmount = getPercentAmountWithCeil(
          totalAmount,
          codePercentage
        );
        totalAmount = totalAmount - discountedAmount;
        state.sellerDiscountGlobal = discountedAmount;
      }
      state.discountedTotalPayAmount = totalAmount;
    },
    setGrandTotalPayAmountGlobal: (state, action) => {
      const { discountedTotalPayAmount } = state;
      // const chooseExtraTotal = state.chooseExtraGlobal.reduce(
      //   (acc, curr) => acc + curr.price.daily || 0,
      //   0
      // );

      // const { backendTotalFate } = state || {};

      // const totalAmount = chooseExtraTotal + backendTotalFate;
      state.grandTotalPayAmount = discountedTotalPayAmount;
    },

    setChooseExtraGlobal: (state, action) => {
      const { chooseExtraEl } = action.payload || {};

      const index = state.chooseExtraGlobal.findIndex(
        (item) => item.id === chooseExtraEl.id
      );

      if (index !== -1) {
        state.chooseExtraGlobal.splice(index, 1);
      } else {
        state.chooseExtraGlobal.push(chooseExtraEl);
      }
    },
    setAppliedCouponsGlobal: (state, action) => {
      const { couponItem } = action.payload;

      let appliedCouponslenght = state.appliedCouponsGlobal;

      if (appliedCouponslenght.length === 0) {
        state.appliedCouponsGlobal.push(couponItem);
      }
    },
    resetInitialStateThirdPageGLobal: () => reservationStateGlobalV2,
  },
});

export const {
  setBaseFareGlobal,
  setSellerDiscountGlobal,
  setChooseExtraGlobal,
  setBackendTotalFare,
  setAppliedCouponsGlobal,
  setGrandTotalPayAmountGlobal,
  setDiscountedTotalPayAmount,
  resetInitialStateThirdPageGLobal,
} = reservationGlobalSliceV2.actions;

export default reservationGlobalSliceV2.reducer;
