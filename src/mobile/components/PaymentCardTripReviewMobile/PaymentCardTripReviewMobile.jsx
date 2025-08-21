"use client";

import React, { useEffect, useMemo, useState } from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { FormControlLabel, Radio, RadioGroup, Tooltip } from "@mui/material";
// import CouponCodes from "../../components/CouponCodes/CouponCodes";
import { useDispatch, useSelector } from "react-redux";
// import { submitUser } from "../TripDetailForm/TripDetailForm";
import {
  addUserDetails,
  resetFields,
  setErrors,
} from "@/lib/features/slices/userFormSlice";
import Link from "next/link";
import {
  formatDateToISO,
  getCouponAmount,
  getDateFormatToSend,
  getFilteredExtrasId,
  getPercentAmount,
  getSumOfChooseExtra,
  getSumOfInclusions,
  getTimeInHHMM,
  splitAndJoinStr,
} from "@/utils/util";
import axiosInstance from "@/service/axiosInstance";
import Razorpay from "razorpay";
import Script from "next/script";
import { baseUrl } from "@/baseUrl";
import {
  addCouponErrorMessage,
  addCouponSuccessMessage,
  addIsAPaymentDisabled,
  addTotalActualbookingAmount,
  addTotoalFare,
} from "@/lib/features/slices/reservationSlice";
import CircularThinLoader from "@/components/Loader/Loader";
import axios from "axios";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { RxCross2 } from "react-icons/rx";
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import { gateWayUsed, userTypeMap } from "@/utils/searchEngineMap";
import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";

const PaymentCardTripReviewMobile = (props) => {
  const [couponCode, setCouponCode] = useState("");
  const [amountCount, setAmountCount] = useState(0);
  const [paymentType, setPaymentType] = useState("FULL");
  const [isLoading, setIsLoading] = useState(false);
  const [isBookingError, setIsBookingError] = useState(null);
  const [isPartialPayment, setIsPartialPayment] = useState(true);
  const [isFareBreakUpDrawerOpen, setIsFareBreakUpDrawerOpen] = useState(false);

  const { selectedCurrency, multiplier } = useSelector(
    (store) => store.currencyReducer
  );

  const {
    sku_id,
    fleet_id,
    type,
    subcategory,
    combustion_type,
    fare_details,
    model,
    carrier,
    make_year_type,
    trip_type,
    base_km,
  } = props.vehicleDetail || {};

  const {
    flags,
    per_km_charge,
    total_driver_charges,
    per_km_extra_charge,
    seller_discount,
    extra_time_fare,
    extra_charges,
  } = fare_details || {};

  const {
    search_id,
    stopovers,
    trip_type_details,
    dropDateTime,
    pickUpDateTime,
    totalKilometers,
    package_id,
  } = props.tripType || {};

  const { coupons, offerAppliedObject } = props || {};

  const {
    inclusion_charges,
    tax,
    base_fare,
    extrasSelected,
    apply_coupon,
    isaPaymentDisabled,
    total_fare_after_discount,
    total_fare,
  } = useSelector((store) => store.reservationReducer);

  const { tripCode, source, destination } = useSelector(
    (store) => store.cabsSliceReducer
  );

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const loginDetails = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const {
    fields: userFields,
    userDetails,
    userExist,
  } = useSelector((store) => store.userFormReducer);
  const dispatch = useDispatch();

  const handlePaymentTypeChange = (e) => {
    setPaymentType(e.target.value);
  };

  const validateForm = () => {
    let errors = {};
    let formIsValid = true;

    if (!userFields.name) {
      formIsValid = false;
      errors.name = "*Please enter your username.";
    } else if (!userFields.name.match(/^[a-zA-Z ]*$/)) {
      formIsValid = false;
      errors.name = "*Please enter alphabet characters only.";
    }

    if (!userFields.email) {
      formIsValid = false;
      errors.email = "*Please enter your email-ID.";
    } else {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(userFields.email)) {
        formIsValid = false;
        errors.email = "*Please enter a valid email-ID.";
      }
    }

    if (!userFields.number) {
      formIsValid = false;
      errors.number = "*Please enter your mobile no.";
    } else if (!userFields.number.match(/^[0-9]{10}$/)) {
      formIsValid = false;
      errors.number = "*Please enter a valid mobile no.";
    }

    if (!userFields.gender) {
      formIsValid = false;
      errors.gender = "*Please enter gender";
    } else if (!userFields.gender.match(/^[a-zA-Z ]*$/)) {
      formIsValid = false;
      errors.gender = "*Please enter gender";
    }

    // if (userFields.flightnumber) {
    //   if (!userFields.flightnumber.match(/^[A-Z]{2}\d{1,4}$/)) {
    //     formIsValid = false;
    //     errors.flightnumber =
    //       "*Please enter a valid flight number (e.g., AI202).";
    //   }
    // }

    dispatch(setErrors(errors));
    return formIsValid;
  };

  let totalFare = () => {
    return (
      base_fare +
      getSumOfInclusions(inclusion_charges) +
      getPercentAmount(base_fare, tax) +
      getSumOfChooseExtra(extrasSelected, 1) +
      total_driver_charges
    );
  };
  let fareBreakUpObj = {
    base_fare: base_fare,
    tax: getPercentAmount(base_fare, tax),
    inclusion_charges: inclusion_charges,
    extrasSelected: extrasSelected,
    coupons: apply_coupon.discountAmount,
    driverCharges: total_driver_charges,
  };

  const executeOrder = async (order) => {
    try {
      if (!window.Razorpay) {
        throw new Error("Razorpay script not loaded");
      }
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY, // Replace with your Razorpay key_id
        key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET,
        amount: Number(order.amount.toFixed(2)),
        currency: order.currency,
        name: "WTI",
        description: "Test Transaction",
        order_id: order.id, // This is the order_id created in the backend
        // callback_url: 'http://localhost:3000/global/app/v1/razorpay/verify-payment', // Your success URL
        // callback_url: `${baseUrl}/payment-success`, // Your success URL
        prefill: {
          name: userFields.name,
          email: userFields.email,
          contact: userFields.number,
        },
        modal: {
          ondismiss: () => {
            // Handle modal close event
            dispatch(hideLoader());
          },
        },
        theme: {
          color: "#F37254",
        },

        handler: function (response) {
          let endpoint = "/global/app/v1/razorpay/chauffer/verify-payment";

          if (userType == userTypeMap.TRAVEL_AGENT) {
            endpoint =
              "/global/app/v1/travelAgentReservation/createFinalTaReservationRazorpay";
          }

          fetch(`${baseUrl.baseUrl}${endpoint}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              isModifiedFlag: true,
            }),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.status === "ok") {
                // console.log("data", data);
                dispatch(resetFields());
                setIsLoading(false);
                window.location.href = `/booking-confirmed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              } else {
                // console.log("data", data);
                dispatch(resetFields());
                setIsLoading(false);
                window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              }
            })
            .catch((error) => {
              // console.error("Error:", error);
              dispatch(resetFields());
              setIsLoading(false);
              window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
            });
        },
      };

      const rzp = new window.Razorpay(options);
      setIsLoading(false);
      rzp.open();
      // rzp.on("payment.failed", function (response) {
      //   setIsLoading(false);
      //   console.log("Payment failed:", response);
      // });
    } catch (error) {
      console.log(error);
    }
  };

  const amountUserPaid = (paymentTypeValue) => {
    const amountObj = {
      PART: (total_fare_after_discount * 0.2 * multiplier).toFixed(2),
      FULL: (total_fare_after_discount * multiplier).toFixed(2),
    };
    return Number(amountObj[paymentTypeValue]);
  };

  const createProvisionalBooking = async (userId, userCreatedByTA = null) => {
    let endPoint =
      "/global/app/v1/chaufferReservation/createProvisionalReservation";

    if (userType == userTypeMap.TRAVEL_AGENT) {
      endPoint =
        "/global/app/v1/travelAgentReservation/createProvisionalTaReservation";
    }

    try {
      const receiptData = {
        countryName: "india",
        baseCurrency: "INR",
        currency: {
          currencyName: selectedCurrency,
          currencyRate: multiplier,
        },
        addon_charges: getSumOfChooseExtra(extrasSelected, 1),
        isOffer: offerAppliedObject.applicable,
        fare_details: {
          // discount: apply_coupon.discountAmount,
          actual_fare: grandTotalFare,
          seller_discount: offerAppliedObject.applicable
            ? Math.ceil(fare_details.seller_discount)
            : Math.ceil(apply_coupon.discountAmount),
          per_km_charge: per_km_charge,
          per_km_extra_charge: per_km_extra_charge,
          amount_paid: amountUserPaid(paymentType),
          total_driver_charges: total_driver_charges,
          base_fare: base_fare,
          total_fare: total_fare_after_discount,
          total_tax: Math.ceil(base_fare * 0.05),
          extra_time_fare: extra_time_fare,
          extra_charges: extra_charges,
          amount_to_be_collected:
            paymentType == "FULL"
              ? 0
              : amountUserPaid("FULL") - amountUserPaid("PART"),
        },
        paymentType: paymentType,
      };

      // //provisional booking obj
      const data = {
        reservation: {
          flightNumber: userFields.flightnumber,
          remarks: userFields.remark,
          payment_gateway_used: 1, // => 1 for razorpay
          countryName: "India",
          search_id: search_id,
          partnername: "wti", // auto-generated, default: "Unknown"
          start_time: pickUpDateTime, // Date object
          end_time: dropDateTime, // Date object 2024-10-19T00:00:00.000Z
          platform_fee: 0,
          booking_gst: 0,
          one_way_distance: findDistance(),
          distance: findDistance(),
          package: package_id == undefined ? null : package_id,
          flags: flags, // array of search IDs
          base_km: base_km,
          vehicle_details: {
            fleet_id: fleet_id,
            sku_id: sku_id,
            type: type,
            subcategory: subcategory,
            combustion_type: combustion_type,
            model: model,
            carrier: carrier,
            make_year_type: make_year_type,
            make_year: "",
          },
          // source: source,
          source: {
            address: source.sourceTitle,
            latitude: source.lat,
            longitude: source.lng,
            city: source.sourceCity,
            place_id: source.sourcePlaceId,
            types: source.sourceType,
            state: source.sourceState,
            country: source.sourceCountry,
          },
          destination: {
            address: destination.destinationTitle,
            latitude: destination.lat,
            longitude: destination.lng,
            city: destination.destinationCity,
            place_id: destination.destinationPlaceId,
            types: destination.destinationType,
            state: destination.destinationState,
            country: destination.destinationCountry,
          },

          stopovers: stopovers,
          trip_type_details: {
            basic_trip_type: trip_type_details.basic_trip_type, //outstation , airport
            trip_type: trip_type, //oneway, round local
            airport_type: trip_type_details.airport_type, //pick, drop, none
          },
          paid: false, // updated when booking is completed
          passenger: userId.userObjId, // ObjectId reference to 'chauffer payments'
          extrasSelected: getFilteredExtrasId(extrasSelected), // Array of ObjectId references to 'master extras'
          total_fare: total_fare, // from payment API
          amount_to_be_collected:
            paymentType == "FULL"
              ? 0
              : amountUserPaid("FULL") - amountUserPaid("PART"), // from payment API
          cancelled_by: null,
          cancellation_reason: null,
          canceltime: null, // Date object
          couponCodeUsed:
            apply_coupon.appliedCoupons.length > 0
              ? apply_coupon.appliedCoupons[0]._id
              : null,
          offerUsed: null,
          userType: userDetails.userType,
          timezone: "Asia/Kolkata",
          guest_id: userCreatedByTA,
        },

        order: {
          currency: selectedCurrency,
          amount: amountUserPaid(paymentType),
        },
        receiptData: receiptData,
      };

      dispatch(showLoader());
      const res = await axiosInstance.post(endPoint, data);
      if (res) {
        executeOrder(res.data.order);
      } else {
      }
    } catch (error) {
      console.log(error);
    }
  };

  const findDistance = () => {
    if (tripCode == 1) {
      return  totalKilometers;
    } else if (tripCode == 3) {
      return package_id.split("_")[1];
    } else {
      return totalKilometers;
    }
  };

  const makeApplyCouponCodeApi = async (userID, userType) => {
    const endPoint = "/global/app/v1/couponCodes/couponFinalValidation";
    const body = {
      userID: userID?.userObjId,
      couponID:
        apply_coupon.appliedCoupons.length > 0
          ? apply_coupon.appliedCoupons[0]._id
          : null,
      totalAmount: totalFare(),
      sourceLocation: source & source?.sourceCity,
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
      appliedCoupon: 0,
      payNow: 1,
      tripType: Number(tripCode),
      vehicleType: type,
    };

    try {
      const res = await axiosInstance.post(endPoint, body);
      if (res.status == 200) {
        const { message, newTotalAmount, errorCode, discountAmount } = res.data;
        if (errorCode == 0) {
          createProvisionalBooking(userID);
        } else {
          setIsLoading(false);
          dispatch(addCouponSuccessMessage(""));
          dispatch(addCouponErrorMessage(message));
          dispatch(addIsAPaymentDisabled({ value: true }));
          // createProvisionalBooking(userID);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const createUserBeforeBooking = async () => {
    const { name, email, number, gender, contactCode } = userFields;
    let endPoint = "/global/app/v1/user/createUser";
    let body = {
      firstName: name,
      lastName: "",
      contactCode: contactCode,
      contact: parseInt(number),
      userType: userDetails.userType,
      countryName: "India",
      address: "",
      city: source.city,
      gender: gender.toUpperCase(),
      postalCode: "",
      emailID: email,
      password: "",
      otp: {
        code: "",
        otpExpiry: "",
      },
    };

    try {
      const res = await axiosInstance.post(endPoint, body);
      if (res.status == 200) {
        const {
          userID,
          userCreated,
          userExist,
          user_obj_id,
          role,
          name,
          email,
          gender,
          contactCode,
          country,
        } = res.data;
        const userDetails = {
          userObjId: user_obj_id,
          userId: userID,
          userType: role,
          name: name,
          number: number,
          email: email,
          gender: gender,
          contactCode: contactCode,
          country: country,
        };
        // createProvisionalBooking(user_obj_id);

        if (
          apply_coupon.appliedCoupons.length > 0 &&
          userType != userTypeMap.TRAVEL_AGENT
        ) {
          makeApplyCouponCodeApi(userDetails);
        } else {
          if (userType === userTypeMap.TRAVEL_AGENT) {
            createProvisionalBooking(loginDetails, user_obj_id);
          } else {
            createProvisionalBooking(userDetails, null);
          }
        }
        if (userType === userTypeMap.TRAVEL_AGENT) {
          dispatch(addUserCreatedByTA({ userDetails }));
        } else {
          dispatch(addUserDetails({ userDetails }));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  let grandTotalFare = useMemo(() => {
    return (
      base_fare +
      getSumOfInclusions(inclusion_charges) +
      getPercentAmount(base_fare, tax) +
      getSumOfChooseExtra(extrasSelected, 1) +
      Number(total_driver_charges)
    );
  }, [inclusion_charges, extrasSelected, total_driver_charges]);

  const makePayment = async () => {
    if (validateForm()) {
      setIsLoading(true);
      createUserBeforeBooking();
    } else {
      document.getElementById("userForm").scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <>
      {/* <div className="w-full">
        <div className="w-full bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[#FFFFFF] text-[16px] font-medium py-2 flex items-center justify-center">
          <span>free cancellation before</span>{" "}
          <span className="text-[#fff] font-semibold inline-block ms-1">
            {" "}
            ONE Hour
          </span>
          <ErrorOutlineIcon className="p-[3px] ml-2" />
        </div>
        <div className="px-3 py-3">
          <div className="flex flex-col text-[#565656] text-[14px] font-semibold w-full px-[6%]">
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={paymentType}
              onChange={handlePaymentTypeChange}
              className="w-full"
            >
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel
                    value={`${isPartialPayment ? "full" : "partial"}`}
                    control={<Radio />}
                  />
                  <span className="text-[16px] text-[#565656] font-semibold flex flex-col">
                    <span> Pay partial amount</span>
                    <span className="text-[11px] text-[#535353] font-normal">
                      Pay the rest to the driver
                    </span>
                  </span>
                </div>
                <span className="text-[16px] text-[#333333]">
                  <span className="line-through"></span> ₹{" "}
                  {Math.ceil(total_fare * 0.2)}
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel
                    value={`${isPartialPayment ? "partial" : "full"}`}
                    control={<Radio />}
                  />
                  <span className="text-[16px] text-[#565656] font-semibold">
                    Pay full amount
                  </span>
                </div>
                <span className="text-[16px] text-[#333333]">
                  <span className="line-through"></span> ₹ {total_fare}
                </span>
              </div>
            </RadioGroup>
            {apply_coupon.length > 0 && (
              <div className="flex justify-between items-center my-1">
                <span className="text-[14px] text-[] font-medium leading-4 ps-12">
                  Discounts
                </span>
                <span className="text-[14px] text-[#139c3a] font-semibold leading-4 inline-block ">
                  - ₹ {getCouponAmount(base_fare, apply_coupon)}
                </span>
              </div>
            )}
          </div>
    <>
      {/* <div className="w-full">
      <div className="w-full bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[#FFFFFF] text-[16px] font-medium py-2 flex items-center justify-center">
        <span>free cancellation before</span>{" "}
        <span className="text-[#fff] font-semibold inline-block ms-1">
          {" "}
          ONE Hour
        </span>
        <ErrorOutlineIcon className="p-[3px] ml-2" />
      </div>
      <div className="px-3 py-3">
        <div className="flex flex-col text-[#565656] text-[14px] font-semibold w-full px-[6%]">
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={paymentType}
            onChange={handlePaymentTypeChange}
            className="w-full"
          >
            <div className="w-full flex justify-between items-center">
              <div className="flex text-[14px] items-center">
                <FormControlLabel
                  value={`${isPartialPayment ? "full" : "partial"}`}
                  control={<Radio />}
                />
                <span className="text-[16px] text-[#565656] font-semibold flex flex-col">
                  <span> Pay partial amount</span>
                  <span className="text-[11px] text-[#535353] font-normal">
                    Pay the rest to the driver
                  </span>
                </span>
              </div>
              <span className="text-[16px] text-[#333333]">
                <span className="line-through"></span> ₹{" "}
                {Math.ceil(total_fare * 0.2)}
              </span>
            </div>
            <div className="w-full flex justify-between items-center">
              <div className="flex text-[14px] items-center">
                <FormControlLabel
                  value={`${isPartialPayment ? "partial" : "full"}`}
                  control={<Radio />}
                />
                <span className="text-[16px] text-[#565656] font-semibold">
                  Pay full amount
                </span>
              </div>
              <span className="text-[16px] text-[#333333]">
                <span className="line-through"></span> ₹ {total_fare}
              </span>
            </div>
          </RadioGroup>
          {apply_coupon.length > 0 && (
            <div className="flex justify-between items-center my-1">
              <span className="text-[14px] text-[] font-medium leading-4 ps-12">
                Discounts
              </span>
              <span className="text-[14px] text-[#139c3a] font-semibold leading-4 inline-block ">
                - ₹ {getCouponAmount(base_fare, apply_coupon)}
              </span>
            </div>
          )}
        </div>

          <Tooltip
            title={<FareBreakUp fareBreakUpObj={fareBreakUpObj} />}
            arrow
            placement="left"
            componentsProps={{
              tooltip: {
                sx: {
                  bgcolor: "#383838",
                  "& .MuiTooltip-arrow": {
                    color: "#000",
                  },
                },
              },
            }}
          >
            <button className="text-[14px] text-[#6791f4] font-medium leading-[16px]">
              Fare Breakup
            </button>
          </Tooltip>

        <button
          className={`rounded-[8px] w-full tracking-[1px] flex text-[24px] font-normal items-center justify-center ${
            isaPaymentDisabled ? "opacity-[0.7]" : ""
          } bg-gradient-to-tr from-[#EB840C] to-[#EF5600] shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 my-6 w-[88%]`}
          onClick={() => makePayment()}
          disabled={isaPaymentDisabled}
        >
          {isLoading && <CircularThinLoader />}
          Pay{" "}
          <span className="text-[24px] font-extrabold px-1">
            ₹ {isPartialPayment ? Math.ceil(total_fare * 0.2) : total_fare}
          </span>{" "}
          Now
        </button>
      </div>
    </div> */}

      <>
        {/* <div className="w-full">
        <div className="w-full bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[#FFFFFF] text-[16px] font-medium py-2 flex items-center justify-center">
          <span>free cancellation before</span>{" "}
          <span className="text-[#fff] font-semibold inline-block ms-1">
            {" "}
            ONE Hour
          </span>
          <ErrorOutlineIcon className="p-[3px] ml-2" />
        </div>
        <div className="px-3 py-3">
          <div className="flex flex-col text-[#565656] text-[14px] font-semibold w-full px-[6%]">
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={paymentType}
              onChange={handlePaymentTypeChange}
              className="w-full"
            >
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel
                    value={`${isPartialPayment ? "full" : "partial"}`}
                    control={<Radio />}
                  />
                  <span className="text-[16px] text-[#565656] font-semibold flex flex-col">
                    <span> Pay partial amount</span>
                    <span className="text-[11px] text-[#535353] font-normal">
                      Pay the rest to the driver
                    </span>
                  </span>
                </div>
                <span className="text-[16px] text-[#333333]">
                  <span className="line-through"></span> ₹{" "}
                  {Math.ceil(total_fare * 0.2)}
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel
                    value={`${isPartialPayment ? "partial" : "full"}`}
                    control={<Radio />}
                  />
                  <span className="text-[16px] text-[#565656] font-semibold">
                    Pay full amount
                  </span>
                </div>
                <span className="text-[16px] text-[#333333]">
                  <span className="line-through"></span> ₹ {total_fare}
                </span>
              </div>
            </RadioGroup>
            {apply_coupon.length > 0 && (
              <div className="flex justify-between items-center my-1">
                <span className="text-[14px] text-[] font-medium leading-4 ps-12">
                  Discounts
                </span>
                <span className="text-[14px] text-[#139c3a] font-semibold leading-4 inline-block ">
                  - ₹ {getCouponAmount(base_fare, apply_coupon)}
                </span>
              </div>
            )}
          </div>

          <Tooltip
            title={<FareBreakUp fareBreakUpObj={fareBreakUpObj} />}
            arrow
            placement="left"
            componentsProps={{
              tooltip: {
                sx: {
                  bgcolor: "#383838",
                  "& .MuiTooltip-arrow": {
                    color: "#000",
                  },
                },
              },
            }}
          >
            <button className="text-[14px] text-[#6791f4] font-medium leading-[16px]">
              Fare Breakup
            </button>
          </Tooltip>

          <button
            className={`rounded-[8px] w-full tracking-[1px] flex text-[24px] font-normal items-center justify-center ${
              isaPaymentDisabled ? "opacity-[0.7]" : ""
            } bg-gradient-to-tr from-[#EB840C] to-[#EF5600] shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 my-6 w-[88%]`}
            onClick={() => makePayment()}
            disabled={isaPaymentDisabled}
          >
            {isLoading && <CircularThinLoader />}
            Pay{" "}
            <span className="text-[24px] font-extrabold px-1">
              ₹ {isPartialPayment ? Math.ceil(total_fare * 0.2) : total_fare}
            </span>{" "}
            Now
          </button>
        </div>
      </div> */}

        <div className="flex justify-between gap-2 items-center w-full bg-white px-3 py-2">
          <div className="flex gap-1 items-center bg-[#EBEBEB] rounded-[8px] pe-5 py-1">
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={paymentType}
              onChange={handlePaymentTypeChange}
              className="w-full"
              sx={{ flexWrap: "nowrap" }}
              row
            >
              {userType !== userTypeMap.TRAVEL_AGENT && (
                <div className="w-full flex justify-between items-center">
                  <div className="flex text-[14px] items-center">
                    <FormControlLabel
                      value={`PART`}
                      // value={`${isPartialPayment ? "FULL" : "PARTIAL"}`}
                      control={<Radio size="small" />}
                      sx={{ margin: 0 }}
                    />
                  </div>
                  <span className="flex flex-col text-[12px]">
                    <span className="text-[#565656] whitespace-nowrap  font-medium">
                      Part Pay
                    </span>
                    <span className="text-[#333333] font-semibold">
                      <CurrencyConverterRazer
                        value={total_fare_after_discount * 0.2}
                      />
                    </span>
                  </span>
                </div>
              )}
              <div className="w-[1px] h-full bg-[#D8D8D8]"></div>
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel
                    value={`FULL`}
                    control={<Radio size="small" />}
                    sx={{ margin: 0 }}
                  />
                </div>

                <span className="text-[12px] text-[#333333]">
                  <span className="flex flex-col ">
                    <span className="text-[#565656] whitespace-nowrap  font-medium">
                      Full Pay
                    </span>
                    {
                      <CurrencyConverterRazer
                        value={total_fare_after_discount}
                      />
                    }
                  </span>
                </span>
              </div>
            </RadioGroup>

            <button onClick={() => setIsFareBreakUpDrawerOpen(true)}>
              <ErrorOutlineIcon className="p-[3px] text-[#909090] text-[16px] font-bold ml-2" />
            </button>
          </div>

          <button
            className={`rounded-[8px] tracking-[1px] flex text-[16px] font-normal items-center justify-center  ${
              isaPaymentDisabled ? "opacity-[0.7]" : ""
            } ${
              userType === userTypeMap.TRAVEL_AGENT
                ? "primary_gradient_color_travel_agent"
                : "primary_gradient_color"
            } shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3  w-[120px]`}
            onClick={() => makePayment()}
            disabled={isaPaymentDisabled}
          >
            {isLoading && <CircularThinLoader />}
            Pay Now
          </button>
        </div>

        <Drawer
          open={isFareBreakUpDrawerOpen}
          onClose={() => setIsFareBreakUpDrawerOpen(false)}
          direction="bottom"
          size={"auto"}
          style={{ backgroundColor: "#fff" }}
          className="bla bla bla rounded-t-[12px] "
        >
          <div className="flex-col gap-4 py-2 px-4 w-full">
            <div className="flex items-center justify-between mb-4 mt-1">
              <h2 className="text-[#676767] text-[16px] bold">Fare Break</h2>
              <button
                className="text-[20px] font-extrabold"
                onClick={() => setIsFareBreakUpDrawerOpen(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="flex justify-between w-full">
              <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                Base Fare
              </span>
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                ₹ {fareBreakUpObj.base_fare}
              </span>
            </div>
            <div className="w-full flex flex-col">
              {fareBreakUpObj.inclusion_charges.map((inclusion, index) => {
                return (
                  <div className="flex justify-between w-full" key={index}>
                    <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                      {/* Base Fare */}
                      {/* {inclusion.type} */}
                      {splitAndJoinStr(inclusion.type, "_", " ")}
                    </span>
                    <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                      ₹ {inclusion.amount}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="w-full flex flex-col">
              {fareBreakUpObj.extrasSelected.map((extra, index) => {
                return (
                  <div className="flex justify-between w-full" key={index}>
                    <span className="text-[#333333] text-[14px] font-medium leading-[20px] capitalize">
                      {/* Base Fare */}
                      {splitAndJoinStr(extra.name, "_", " ")}
                    </span>
                    <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                      ₹{extra.price.daily}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between  w-full">
              <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                Tax
              </span>
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                ₹ {fareBreakUpObj.tax}
              </span>
            </div>
            <div className="flex justify-between  w-full">
              <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                Driver Charge
              </span>
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                ₹ {fareBreakUpObj.driverCharges}
              </span>
            </div>
            <div className="flex justify-between  w-full">
              <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                Coupon
              </span>
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                - ₹ {fareBreakUpObj.coupons}
              </span>
            </div>
          </div>
        </Drawer>
      </>
    </>
  );
};

export default PaymentCardTripReviewMobile;

// const FareBreakUp = (props) => {
//   const {
//     inclusion_charges,
//     extrasSelected,
//     tax,
//     base_fare,
//     coupons,
//     driverCharges,
//   } = props.fareBreakUpObj;

//   // console.log(inclusion_charges, "inclusion_charges fb");
//   return (
//     <div className="flex-col gap-2 py-2 px-2 w-[240px]">
//       <div className="flex justify-between w-full">
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           Base Fare
//         </span>
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           ₹ {base_fare}
//         </span>
//       </div>
//       <div className="w-full flex flex-col">
//         {inclusion_charges.map((inclusion, index) => {
//           return (
//             <div className="flex justify-between w-full" key={index}>
//               <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
//                 {/* Base Fare */}
//                 {/* {inclusion.type} */}
//                 {splitAndJoinStr(inclusion.type, "_", " ")}
//               </span>
//               <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//                 ₹ {inclusion.amount}
//               </span>
//             </div>
//           );
//         })}
//       </div>
//       <div className="w-full flex flex-col">
//         {extrasSelected.map((extra, index) => {
//           return (
//             <div className="flex justify-between w-full" key={index}>
//               <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
//                 {/* Base Fare */}
//                 {splitAndJoinStr(extra.name, "_", " ")}
//               </span>
//               <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//                 ₹{extra.price.daily}
//               </span>
//             </div>
//           );
//         })}
//       </div>
//       <div className="flex justify-between  w-full">
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           Tax
//         </span>
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           ₹ {tax}
//         </span>
//       </div>
//       <div className="flex justify-between  w-full">
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           Driver Charge
//         </span>
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           ₹ {driverCharges}
//         </span>
//       </div>
//       <div className="flex justify-between  w-full">
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           Coupon
//         </span>
//         <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
//           - ₹ {coupons}
//         </span>
//       </div>
//     </div>
//   );
// };

const FareBreakUp = (props) => {
  const {
    inclusion_charges,
    extrasSelected,
    tax,
    base_fare,
    coupons,
    driverCharges,
  } = props.fareBreakUpObj;

  return (
    <div className="flex-col gap-2 py-2 px-2 w-[240px]">
      <div className="flex justify-between w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Base Fare
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          ₹ {base_fare}
        </span>
      </div>
      <div className="w-full flex flex-col">
        {inclusion_charges.map((inclusion, index) => {
          return (
            <div className="flex justify-between w-full" key={index}>
              <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
                {/* Base Fare */}
                {/* {inclusion.type} */}
                {splitAndJoinStr(inclusion.type, "_", " ")}
              </span>
              <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
                ₹ {inclusion.amount}
              </span>
            </div>
          );
        })}
      </div>
      <div className="w-full flex flex-col">
        {extrasSelected.map((extra, index) => {
          return (
            <div className="flex justify-between w-full" key={index}>
              <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
                {/* Base Fare */}
                {splitAndJoinStr(extra.name, "_", " ")}
              </span>
              <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
                ₹{extra.price.daily}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Tax
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          ₹ {tax}
        </span>
      </div>
      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Driver Charge
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          ₹ {driverCharges}
        </span>
      </div>
      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Coupon
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          - ₹ {coupons}
        </span>
      </div>
    </div>
  );
};
