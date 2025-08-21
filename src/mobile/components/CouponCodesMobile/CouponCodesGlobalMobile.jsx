import { applyCoupon } from "@/lib/features/slices/reservationSlice";
import { addTotalFareAfterDiscountGlobal } from "@/lib/features/slices/reservationSliceGlobal";
import { userTypeMap } from "@/utils/searchEngineMap";
import { getSumOfChooseExtra, getSumOfInclusions } from "@/utils/util";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const CouponCodesGlobalMobile = (props) => {
  const { couponCode } = props;
  const [applyCoupunState, setApplyCoupunState] = useState("");
  const { userDetails } = useSelector((store) => store.userFormReducer);
  const { tripCode, source, destination } = useSelector(
    (store) => store.cabsSliceReducer
  );

  const { multiplier } = useSelector((store) => store.currencyReducer);
  const { userType } = userDetails || {};

  const { inclusion_charges, total_fare, extrasSelected, apply_coupon } =
    useSelector((store) => store.reservationReducer);

  const {
    fareBreakUpDetailsGlobal,
    vehicleDetailsGlobal,
    total_fare_discount_global,
    total_fare_global,
  } = useSelector((store) => store.reservationSliceGlobal);

  const dispatch = useDispatch();

  let grandExtraFare = useMemo(() => {
    return getSumOfChooseExtra(extrasSelected, 1);
  }, [extrasSelected]);


  const makeApplyCouponCodeApi = async (userDetails) => {
    const endPoint = "/global/app/v1/couponCodes/couponFinalValidation";
    const body = {
      userID: userDetails.userObjId,
      couponID:
        apply_coupon.appliedCoupons.length > 0
          ? apply_coupon.appliedCoupons[0]._id
          : null,
      // totalAmount: grandTotalFare,
      totalAmount: total_fare_global + grandExtraFare,

      sourceLocation: source && source.sourceCity,
      destinationLocation:
        (destination && destination?.destinationCity) || null,
      serviceType: getFilteredExtrasId(extrasSelected).length
        ? getFilteredExtrasId(extrasSelected)
        : null,
      bankName: null,
      userType: userDetails.userType, // IF USER IS LOGGED IN USERTYPE FROM USER OR CUSTOMER
      bookingDateTime: `${getDateFormatToSend(new Date())} ${getTimeInHHMM(
        new Date()
      )}:00`,
      appliedCoupon: 1,
      payNow: 0,
      tripType: Number(tripCode),
      vehicleType: "vehicleType",
    };

    try {
      const res = await axiosInstance.post(endPoint, body);
      if (res.status == 200) {
        const { message, newTotalAmount, errorCode, discountAmount } = res.data;
        if (errorCode == 0) {
          dispatch(addDiscountAmount({ amount: discountAmount }));
          dispatch(addCouponSuccessMessage(message));
          dispatch(addIsAPaymentDisabled({ value: false }));
          dispatch(
            addTotalFareAfterDiscountGlobal({
              total_fare_discount_global: newTotalAmount,
            })
          );
        } else {
          dispatch(addDiscountAmount({ amount: discountAmount }));
          dispatch(addTotoalFare(newTotalAmount));
          dispatch(addCouponErrorMessage(message));
          dispatch(addIsAPaymentDisabled({ value: true }));
          dispatch(addCouponErrorMessage(message));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userType === userTypeMap.TRAVEL_AGENT) {
      dispatch(applyCoupon({ coupon: couponCode[0] }));
      setApplyCoupunState(couponCode[0]?.codeName);
      return;
    }

    if (userType != userTypeMap.TRAVEL_AGENT) {
    }
  }, [couponCode]);

  useEffect(() => {
    // if (
    //   apply_coupon.appliedCoupons.length > 0 &&
    //   apply_coupon.appliedCoupons[0]?.codePercentage &&
    //   userType == userTypeMap.TRAVEL_AGENT
    // ) {
    //   let selectedCouponPercentage =
    //     apply_coupon.appliedCoupons[0]?.codePercentage;
    //   let discountAmount =
    //     total_fare +
    //     grandExtraFare -
    //     ((total_fare + grandExtraFare) * selectedCouponPercentage) / 100;

    //   dispatch(addTotalFareAfterDiscount(discountAmount));
    //   return;
    // }

    // if (
    //   apply_coupon.appliedCoupons.length > 0 &&
    //   userType != userTypeMap.TRAVEL_AGENT
    // ) {
    //   makeApplyCouponCodeApi(userDetails);
    //   setApplyCoupunState(apply_coupon?.appliedCoupons[0]?.codeName);
    // }

    // if (apply_coupon.appliedCoupons.length == 0) {
    //   dispatch(addTotalFareAfterDiscount(total_fare + grandExtraFare));
    // }

    // IF LOGGED IN USER IS TRAVEL AGENT AND COUPON IS APPLIED TOTAL FARE IS AFTER DISCOUNT

    if (
      userType == userTypeMap.TRAVEL_AGENT &&
      apply_coupon.appliedCoupons.length > 0
    ) {
      let selectedCouponPercentage =
        apply_coupon.appliedCoupons[0]?.codePercentage;

      // OLD
      // let discountAmount =
      //   total_fare_global +
      //   grandExtraFare -
      //   ((total_fare_global + grandExtraFare) * selectedCouponPercentage) / 100;

      let discountAmount =
        total_fare_global +
        grandExtraFare -
        ((total_fare_global + grandExtraFare) * selectedCouponPercentage) / 100;

      dispatch(
        addTotalFareAfterDiscountGlobal({
          total_fare_discount_global: discountAmount,
        })
      );

      return;
    }

    // IF LOGGED IN USER IS NOT TRAVEL AGENT AND COUPON IS APPLIED TOTAL FARE IS AFTER DISCOUNT
    if (
      userType != userTypeMap.TRAVEL_AGENT &&
      apply_coupon.appliedCoupons.length > 0
    ) {
      makeApplyCouponCodeApi(userDetails);
      setApplyCoupunState(apply_coupon?.appliedCoupons[0]?.codeName);
    }

    // IF LOGGED IN USER IS NOT TRAVEL AGENT AND COUPON IS NOT APPLIED TOTAL FARE IS AFTER DISCOUNT
    if (
      userType != userTypeMap.TRAVEL_AGENT &&
      apply_coupon.appliedCoupons.length == 0
    ) {
      dispatch(
        addTotalFareAfterDiscountGlobal({
          total_fare_discount_global: total_fare_global + grandExtraFare,
        })
      );
    }
  }, [apply_coupon, grandExtraFare]);

  // useEffect(() => {
  //   if (userDetails.userType === userTypeMap.TRAVEL_AGENT) {
  //     dispatch(applyCoupon({ coupon: couponCode[0] }));
  //   }
  // }, [couponCode]);

  // useEffect(() => {
  //   if (apply_coupon.appliedCoupons.length > 0) {
  //     let discounteAmount =
  //       (apply_coupon.appliedCoupons[0]?.codePercentage * grandTotalFare) / 100;

  //     let discountedPrice = total_fare - discounteAmount;

  //     dispatch(addTotalFareAfterDiscount(discountedPrice));
  //   } else {
  //     dispatch(addTotalFareAfterDiscount(total_fare));
  //   }
  // }, [apply_coupon, extrasSelected, total_fare]);

  const applyCouponCode = (coupon) => {
    dispatch(applyCoupon({ coupon: coupon }));
  };

  const removeCouponCode = () => {
    dispatch(removeCoupon());
    dispatch(addDiscountAmount({ amount: 0 }));
    // dispatch(addTotoalFare(grandTotalFare));
    dispatch(addTotoalFare(total_fare + grandExtraFare));

    dispatch(addCouponSuccessMessage(""));
    dispatch(addCouponErrorMessage(""));
    dispatch(addIsAPaymentDisabled({ value: false }));
    setApplyCoupunState("");
  };

  const isRemoveCouponButtonVisible = () => {
    if (userDetails.userType != userTypeMap.TRAVEL_AGENT) {
      return true;
    }
    return false;
  };

  return <></>;
};

export default CouponCodesGlobalMobile;
