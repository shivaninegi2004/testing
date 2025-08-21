import {
  addCouponErrorMessage,
  addCouponSuccessMessage,
  addDiscountAmount,
  addIsAPaymentDisabled,
  addTotalFareAfterDiscount,
  addTotoalFare,
  applyCoupon,
  removeCoupon,
} from "@/lib/features/slices/reservationSlice";
import { addTotalFareAfterDiscountGlobal } from "@/lib/features/slices/reservationSliceGlobal";
import axiosInstance from "@/service/axiosInstance";
import { userTypeMap } from "@/utils/searchEngineMap";
import {
  getDateFormatToSend,
  getFilteredExtrasId,
  getPercentAmount,
  getSumOfChooseExtra,
  getSumOfInclusions,
  getTimeInHHMM,
} from "@/utils/util";
import React, { use, useEffect, useMemo, useRef, useState } from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { ImCancelCircle } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";

const CouponCodeGlobal = (props) => {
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

  return (
    <>
      {couponCode.length > 0 && (
        <div className="flex flex-col gap-3 text-[16px] px-[6%] w-full">
          <div className="font-semibold text-[#000000]">Enter Coupon Code</div>
          <div className="flex-col w-full">
            <div className="flex font-semibold rounded-[12px] border border-[#B9B9B9] justify-between items-center py-3 px-2 my-2">
              <input
                type="text"
                placeholder="Enter offer code"
                value={applyCoupunState}
                onChange={(e) => {}}
                className=" text-[#343434] placeholder:text-[#B6B6B6] focus:outline-none w-[80%] pl-2"
              />{" "}
              <React.Fragment>
                {isRemoveCouponButtonVisible() && (
                  <>
                    {apply_coupon.appliedCoupons.length > 0 ? (
                      <button
                        onClick={() => {
                          removeCouponCode();
                        }}
                      >
                        <ImCancelCircle className="text-[20px] text-[#e03232]" />
                      </button>
                    ) : (
                      <button
                        className="text-[#7878FF] pr-2"
                        onClick={() => {
                          applyCoupon(coupon);
                        }}
                      >
                        Applied
                      </button>
                    )}
                  </>
                )}
              </React.Fragment>
            </div>

            {false > 0 && (
              <span className="text-[#e42727] font-normal text-[13px] capitalize leading-[14px]">
                {"Coupon allready applied"}
              </span>
            )}
            {true > 0 && (
              <span className="text-[#47c02c] font-normal text-[13px] capitalize leading-[14px]">
                {"Coupon applied"}
              </span>
            )}
          </div>
          <div className="bg-[#EEEEEE] text-[#535353] text-[14px] font-normal px-4 py-1 w-fit mb-1">
            *Click on coupon to copy code
          </div>
          <div className="w-full flex flex-col gap-4" id="couponCodes">
            {couponCode.map((coupon, index) => {
              return (
                <div
                  className={` relative overflow-hidden w-full px-[6%] py-3 pl-3 bg-gradient-to-tl  cursor-pointer transition-colors ${
                    apply_coupon.appliedCoupons[0]?._id == coupon._id
                      ? "from-[#7C93E9] to-[#3D5FDD]"
                      : "from-[#DCF6FF] to-[#E0FFD9]"
                  }  flex`}
                  key={index}
                  onClick={() => {
                    applyCouponCode(coupon);
                  }}
                >
                  <div className="absolute overflow-hidden size-[24px] z-50 -top-[10px] -left-[10px] border border-white bg-white rounded-full "></div>
                  <div
                    id="leftPart"
                    className="relative overflow-hidden rounded-r-[12px] hidden bg-white w-[25%] h-[120px] items-center justify-center"
                  >
                    <div className="absolute z-50 rounded-full size-[24px] border  border-[#3D5FDD] bg-[#3D5FDD] -top-[10px] -left-[12px]"></div>
                    <div
                      className={`font-semibold text-[24px] bg-gradient-to-tr from-[#7C93E9] to-[#3D5FDD] text-transparent bg-clip-text -rotate-90 whitespace-nowrap`}
                    >
                      {/* 20% off */}

                      {coupon.codePercentage != null
                        ? `${coupon.codePercentage}%  off`
                        : `₹ ${coupon.discountAmount}`}
                    </div>
                    <div className="absolute z-50 rounded-full size-[24px] border border-[#7C93E9] bg-gradient-to-tr from-[#7C93E9] to-[#3D5FDD] -bottom-[10px] -left-[12px]"></div>
                  </div>
                  <div className="absolute overflow-hidden size-[24px] z-50 -bottom-[10px] -left-[10px] border border-white bg-white rounded-full "></div>

                  <div className="absolute overflow-hidden size-[24px] z-50 -top-[10px] -right-[10px] border border-white bg-white rounded-full "></div>
                  <div
                    id="rightPart"
                    className="relative bg-gay-400 w-[100%]  ml-2 border-dashed pr-2 border-[#FFFFFF] border rounded-[7.25px] flex items-center justify-between pl-2 text-white"
                  >
                    <div className="flex flex-col justify-between ">
                      <span
                        className={`  ${
                          apply_coupon.appliedCoupons[0]?._id == coupon._id
                            ? "text-white"
                            : "text-[#6D6D6D]"
                        } text-[16px] font-semibold`}
                      >
                        {/* FIRSTCAB20  */}
                        {coupon.codeName}
                      </span>
                      {/* <span className="text-[14px] text-[#DDDDDD]"> */}
                      <span
                        className={`${
                          apply_coupon.appliedCoupons[0]?._id == coupon._id
                            ? "text-white"
                            : "text-[#6D6D6D]"
                        } text-[12px] font-semibold`}
                      >
                        {coupon.codeDescription}
                      </span>
                    </div>
                    <>
                      {apply_coupon.appliedCoupons[0]?._id == coupon._id ? (
                        <button className="flex gap-2 bg-gradient-to-r from-[#00CF4C]  to-[#04BB32] text-[10px] text-[#fff] font-medium py-1 px-2  rounded-[4px]">
                          <span>
                            <BsCheckCircleFill className="text-[16px]" />{" "}
                          </span>
                          APPLIED
                        </button>
                      ) : (
                        <button className="flex gap-2 bg-[#fff] text-[10px] text-[#2C2C2C] font-medium py-1 px-2  rounded-[4px]">
                          APPLY
                        </button>
                      )}
                    </>
                  </div>
                  <div className="absolute overflow-hidden size-[24px] z-50 -bottom-[10px] -right-[10px] border border-white bg-white rounded-full "></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default CouponCodeGlobal;
