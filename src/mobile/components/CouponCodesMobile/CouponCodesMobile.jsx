import React, { useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ImCancelCircle } from "react-icons/im";
import axiosInstance from "@/service/axiosInstance";
import {
  getDateFormatToSend,
  getFilteredExtrasId,
  getPercentAmount,
  getSumOfChooseExtra,
  getSumOfInclusions,
  getTimeInHHMM,
} from "@/utils/util";
import { BsCheckCircleFill } from "react-icons/bs";
import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import { toast } from "react-toastify";
import GreenTickedIcon from "@/assets/image/green_ticked_icon.svg";
import Image from "next/image";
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
import { userTypeMap } from "@/utils/searchEngineMap";

const CouponCodesMobile = ({
  couponCode,
  offerAppliedObject,
  vehicleType,
  fare_details,
}) => {
  const [applyCoupunState, setApplyCoupunState] = useState("");
  const {
    inclusion_charges,
    tax,
    base_fare,
    extrasSelected,
    apply_coupon,
    total_fare,
  } = useSelector((store) => store.reservationReducer);
  const { tripCode, source, destination } = useSelector(
    (store) => store.cabsSliceReducer
  );

  const { total_driver_charges } = fare_details || {};

  const { userDetails } = useSelector((store) => store.userFormReducer);
  const { userType } = userDetails;

  const dispatch = useDispatch();

  let grandTotalFare = useMemo(() => {
    let totalAmountCal =
      base_fare +
      getSumOfInclusions(inclusion_charges) +
      getPercentAmount(base_fare, tax) +
      getSumOfChooseExtra(extrasSelected, 1) +
      Number(total_driver_charges || 0);

    return totalAmountCal;
  }, [base_fare, inclusion_charges, extrasSelected, total_driver_charges]);

  let grandExtraFare = useMemo(() => {
    return getSumOfChooseExtra(extrasSelected, 1);
  }, [extrasSelected]);

  // grandExtraFare = useMemo(() => {
  //   return getSumOfChooseExtra(extrasSelected, 1);
  // }, []);

  // APPLY COUPON CODE WHEN TA IS LOGGED IN
  useEffect(() => {
    if (userType == userTypeMap.TRAVEL_AGENT) {
      dispatch(applyCoupon({ coupon: couponCode[0] }));
      setApplyCoupunState(couponCode[0]?.codeName);
      return;
    }
  }, [couponCode]);

  const makeApplyCouponCodeApi = async (userDetails, userType) => {
    const endPoint = "/global/app/v1/couponCodes/couponFinalValidation";

    // const body = {
    //   userID: userDetails.userObjId,
    //   couponID:
    //     apply_coupon.appliedCoupons.length > 0
    //       ? apply_coupon.appliedCoupons[0]._id
    //       : null,
    //   totalAmount: grandTotalFare,
    //   sourceLocation: source.sourceCity,
    //   serviceType: tripCode,
    //   bankName: null,
    //   userType: "CUSTOMER",
    //   bookingDateTime: `${getDateFormatToSend(new Date())} ${getTimeInHHMM(
    //     new Date()
    //   )}:00`,
    //   appliedCoupon: 1,
    //   payNow: 0,
    //   tripType: Number(tripCode),
    // };

    const body = {
      userID: userDetails.userObjId,
      couponID:
        apply_coupon.appliedCoupons.length > 0
          ? apply_coupon.appliedCoupons[0]._id
          : null,
      totalAmount: grandTotalFare,
      sourceLocation: source && source.sourceCity,
      destinationLocation:
        (destination && destination?.destinationCity) || null,
      serviceType: getFilteredExtrasId(extrasSelected).length
        ? getFilteredExtrasId(extrasSelected)
        : null,
      bankName: null,
      userType: "CUSTOMER", // IF USER IS LOGGED IN USERTYPE FROM USER OR CUSTOMER
      bookingDateTime: `${getDateFormatToSend(new Date())} ${getTimeInHHMM(
        new Date()
      )}:00`,
      appliedCoupon: 1,
      payNow: 0,
      tripType: Number(tripCode),
      vehicleType: vehicleType,
    };

    try {
      const res = await axiosInstance.post(endPoint, body);
      if (res.status == 200) {
        const { message, newTotalAmount, errorCode, discountAmount } = res.data;
        if (errorCode == 0) {
          dispatch(addDiscountAmount({ amount: discountAmount }));
          dispatch(addCouponSuccessMessage(message));
          dispatch(addIsAPaymentDisabled({ value: false }));
          dispatch(addTotalFareAfterDiscount(newTotalAmount));
        } else {
          dispatch(addDiscountAmount({ amount: discountAmount }));
          dispatch(addTotoalFare(newTotalAmount));
          dispatch(addCouponErrorMessage(message));
          dispatch(addIsAPaymentDisabled({ value: true }));
          // COUPON NOT APPLIED
          // dispatch(addCouponMessage(message));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const applyCouponCode = (coupon) => {
    dispatch(applyCoupon({ coupon: coupon }));
  };

  const removeCouponCode = () => {
    dispatch(removeCoupon());
    dispatch(addDiscountAmount({ amount: 0 }));
    dispatch(addTotoalFare(grandTotalFare));
    dispatch(addCouponSuccessMessage(""));
    dispatch(addCouponErrorMessage(""));
    dispatch(addIsAPaymentDisabled({ value: false }));
  };

  useEffect(() => {
    if (
      apply_coupon.appliedCoupons.length > 0 &&
      userType != userTypeMap.TRAVEL_AGENT
    ) {
      makeApplyCouponCodeApi(userDetails);
    } else {
      dispatch(addTotoalFare(grandTotalFare));
    }
  }, [apply_coupon.appliedCoupons, extrasSelected.length, grandTotalFare]);

  useEffect(() => {
    if (apply_coupon.appliedCoupons.length > 0) {
      setApplyCoupunState(apply_coupon.appliedCoupons[0]?.codeName);
    } else {
      setApplyCoupunState("");
    }
  }, [apply_coupon]);

  const applyCouponHandler = () => {
    if (applyCoupunState != "") {
      const couponCodeObj = couponCode?.find(
        (item) => item.codeName.toUpperCase() == applyCoupunState.toUpperCase()
      );
      if (couponCodeObj != undefined) {
        dispatch(applyCoupon({ coupon: couponCodeObj }));
      } else {
        console.log("coupon not found");
      }
    }
  };

  const couponNotApplicable = () => {
    toast.success("Offer already applied");
  };

  useEffect(() => {
    if (
      apply_coupon.appliedCoupons.length > 0 &&
      apply_coupon.appliedCoupons[0]?.codePercentage &&
      userType == userTypeMap.TRAVEL_AGENT
    ) {
      let selectedCouponPercentage =
        apply_coupon.appliedCoupons[0]?.codePercentage;

      let discountAmount = (grandTotalFare * selectedCouponPercentage) / 100;
      let amountPaid = grandTotalFare - discountAmount;

      dispatch(addDiscountAmount({ amount: discountAmount }));
      dispatch(addTotalFareAfterDiscount(amountPaid, amountPaid, "206"));
      dispatch(addTotalFareAfterDiscount(amountPaid));
      return;
    }

    if (
      apply_coupon.appliedCoupons.length > 0 &&
      userType != userTypeMap.TRAVEL_AGENT
    ) {
      makeApplyCouponCodeApi(userDetails);
      setApplyCoupunState(apply_coupon?.appliedCoupons[0]?.codeName);
    }

    if (apply_coupon.appliedCoupons.length == 0) {
      dispatch(addTotalFareAfterDiscount(grandTotalFare));
    }
  }, [apply_coupon, grandTotalFare]);

  const isRemoveCouponButtonVisible = () => {
    if (userDetails.userType != userTypeMap.TRAVEL_AGENT) {
      return true;
    }
    return false;
  };

  return (
    <div className="flex flex-col gap-3 text-[16px] bg-white my-3 px-5 py-3">
      {offerAppliedObject?.applicable == true && (
        <div className="w-full p-4 rounded-[12px] bg-[#F0F0FF]">
          <div className="flex flex-col">
            <span className="flex gap-2">
              <Image src={GreenTickedIcon} alt="img" />
              <span className="text-[#232323] text-[14px] leading-[20px] font-medium">
                Offer Applied
              </span>
            </span>
            <div className="w-full h-[1px] bg-[#DADAE9] my-2"></div>
            <div className="flex gap-3 items-center">
              <span className="text-[#343434] text-[14px] font-medium">
                Offer Code
              </span>
              <span className="text-[#707070] text-[14px] font-semibold bg-[#ffffff] py-1 px-3 rounded-[4px]">
                {offerAppliedObject?.offerDetails?.offerCode}
              </span>
            </div>
            <div className="mt-2">
              <p className="text-[#8A8A8A] text-[14px] font-normal leading-[16px]">
                {/* Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. */}

                {offerAppliedObject?.offerDetails?.description}
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="font-semibold text-[#000000]">Enter Coupon Code</div>
      <div className="flex-col w-full">
        <div className="flex font-semibold rounded-[12px] border border-[#B9B9B9] justify-between items-center py-3 px-2 my-2">
          <input
            type="text"
            placeholder="Enter offer code"
            // value={apply_coupon.length > 0 ? apply_coupon[0].codeName : ""}
            value={applyCoupunState}
            onChange={(e) => setApplyCoupunState(e.target.value)}
            className=" text-[#343434] placeholder:text-[#B6B6B6] focus:outline-none w-[80%] pl-2"
          />{" "}
          <>
            {isRemoveCouponButtonVisible() && (
              <>
                {apply_coupon.appliedCoupons.length > 0 ? (
                  <button onClick={() => removeCouponCode()}>
                    <ImCancelCircle className="text-[20px] text-[#e03232]" />
                  </button>
                ) : (
                  <button
                    className="text-[#7878FF] pr-2"
                    onClick={() => {
                      if (offerAppliedObject?.applicable == true) {
                        dispatch(showToast("Offer already applied."));
                        setTimeout(() => {
                          dispatch(hideToast());
                        }, 2000);
                      } else {
                        applyCouponHandler();
                      }
                    }}
                  >
                    Apply
                  </button>
                )}
              </>
            )}
          </>
        </div>
        {apply_coupon.errorMessage?.length > 0 && (
          <span className="text-[#e42727] font-normal text-[13px] capitalize leading-[14px]">
            {apply_coupon.errorMessage}
          </span>
        )}
        {apply_coupon.successMessage?.length > 0 && (
          <span className="text-[#47c02c] font-normal text-[13px] capitalize leading-[14px]">
            {apply_coupon.successMessage}
          </span>
        )}
        <span></span>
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
                if (offerAppliedObject?.applicable) {
                  dispatch(showToast("Offer already applied."));
                  setTimeout(() => {
                    dispatch(hideToast());
                  }, 2000);
                } else {
                  applyCouponCode(coupon);
                }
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
                    className={`  ${
                      apply_coupon.appliedCoupons[0]?._id == coupon._id
                        ? "text-white"
                        : "text-[#6D6D6D]"
                    } text-[12px] font-semibold`}
                  >
                    {/* Upto <span className="font-semibold text-white">20% Off</span>{" "}
                  <br></br>
                  on premium Plans! */}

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
  );
};

export default CouponCodesMobile;
