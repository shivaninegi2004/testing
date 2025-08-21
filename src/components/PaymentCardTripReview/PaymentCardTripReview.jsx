"use client";

import React, { useEffect, useMemo, useState } from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { FormControlLabel, Radio, RadioGroup, Tooltip } from "@mui/material";
import CouponCodes from "../../components/CouponCodes/CouponCodes";
import { useDispatch, useSelector } from "react-redux";
import { submitUser } from "../TripDetailForm/TripDetailForm";
import {
  addUserCreatedByTA,
  addUserDetails,
  resetFields,
  setErrors,
} from "@/lib/features/slices/userFormSlice";
import Link from "next/link";
import {
  convertISTToUTC,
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
} from "@/lib/features/slices/reservationSlice";
import CircularThinLoader from "../Loader/Loader";
import axios from "axios";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { gateWayUsed, userTypeMap } from "@/utils/searchEngineMap";
import CurrencyConverter from "../currencyConveterComponents/CurrencyConverter";
import CurrencyConverterRazer from "../currencyConveterComponents/CurrencyConverterRazer";

const PaymentCardTripReview = (props) => {
  const [couponCode, setCouponCode] = useState("");
  const [amountCount, setAmountCount] = useState(0);
  const [paymentType, setPaymentType] = useState("FULL");
  const [isLoading, setIsLoading] = useState(false);
  const [isBookingError, setIsBookingError] = useState(null);
  const [isPartialPayment, setIsPartialPayment] = useState(false);

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const loginDetails = useSelector(
    (store) => store.userFormReducer.userDetails
  );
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
    totalKilometers,
    dropDateTime,
    pickUpDateTime,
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
    total_fare,
    total_fare_after_discount,
  } = useSelector((store) => store.reservationReducer);

  const { tripCode, source, destination } = useSelector(
    (store) => store.cabsSliceReducer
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

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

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

  // console.log(inclusion_charges, "inclusion_charges118");

  let fareBreakUpObj = {
    base_fare: base_fare,
    tax: getPercentAmount(base_fare, tax),
    inclusion_charges: inclusion_charges,
    extrasSelected: extrasSelected,
    coupons: apply_coupon.discountAmount,
    driverCharges: total_driver_charges,
    total_fare: total_fare,
  };

  const amountUserPaid = (paymentTypeValue) => {
    const amountObj = {
      PART: (total_fare_after_discount * 0.2 * multiplier).toFixed(2),
      FULL: (total_fare_after_discount * multiplier).toFixed(2),
    };
    return Number(amountObj[paymentTypeValue]);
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
        callback_url: `${baseUrl}/payment-success`, // Your success URL
        prefill: {
          name: userFields.name,
          email: userFields.email,
          contact: userFields.number,
        },
        theme: {
          color: "#F37254",
        },
        modal: {
          ondismiss: () => {
            // Handle modal close event
            dispatch(hideLoader());
          },
        },
        handler: function (response) {
          let endpoint = "/global/app/v1/razorpay/chauffer/verify-payment";

          if (userType == userTypeMap.TRAVEL_AGENT) {
            endpoint =
              "/global/app/v1/travelAgentReservation/createFinalTaReservationRazorpay";
          }
          fetch(
            // `${"https://3a66-103-16-30-129.ngrok-free.app"}${endpoint}`,
            `${baseUrl.baseUrl}${endpoint}`,

            {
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
            }
          )
            .then((res) => res.json())
            .then((data) => {
              if (data.status === "ok") {
                // console.log("data", data);
                setIsLoading(false);
                dispatch(hideLoader());
                dispatch(resetFields());
                window.location.href = `/booking-confirmed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              } else {
                // console.log("data", data);
                setIsLoading(false);
                dispatch(hideLoader());
                window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              }
            })
            .catch((error) => {
              dispatch(resetFields());
              // console.error("Error:", error);
              setIsLoading(false);
              window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
            });
        },
      };
      // console.log(options);

      const rzp = new window.Razorpay(options);
      // console.log(rzp);
      setIsLoading(false);
      rzp.open();
      // rzp.on("payment.failed", function (response) {
      //   setIsLoading(false);
      //   console.log("Payment failed:", response);
      // });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(addIsAPaymentDisabled({ value: false }));
    }
  };

  const findDistance = () => {
    if (tripCode == 1) {
      return totalKilometers;
    } else if (tripCode == 3) {
      return package_id.split("_")[1];
    } else {
      return totalKilometers;
    }
  };

  const createProvisionalBooking = async (userId, userCreatedByTA = null) => {
    let endPoint =
      "/global/app/v1/chaufferReservation/createProvisionalReservation";

    if (userType == userTypeMap.TRAVEL_AGENT) {
      endPoint =
        "/global/app/v1/travelAgentReservation/createProvisionalTaReservation";
    }

    // let endPoint =
    //   "https://ba9b-103-100-219-130.ngrok-free.app/app/v1/chaufferReservation/createProvisionalReservation";

    // console.log("actual_fare:", offerAppliedObject.applicable,Math.ceil(total_fare_after_discount) + Math.ceil(seller_discount), grandTotalFare);
    // console.log("actual_fare:", offerAppliedObject.applicable,Math.ceil(total_fare_after_discount) + Math.ceil(seller_discount), grandTotalFare);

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
            sku_id: sku_id,
            fleet_id: fleet_id,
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
          total_fare: total_fare_after_discount, // from payment API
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

      const credentials = btoa(`harsh:123`);

      const headers = {
        Authorization: `Basic ${credentials}`,
      };

      // dispatch(showLoader());
      const res = await axiosInstance.post(endPoint, data, { headers });
      // const res = await axios.post(
      //   `https://0578-103-100-219-130.ngrok-free.app${endPoint}`,
      //   data,
      //   { headers }
      // );

      if (res) {
        // console.log("res.data.order ==============", res.data.order);
        await executeOrder(res.data.order);
      } else {
      }
    } catch (error) {
      dispatch(resetFields());
      console.log(error);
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
      totalAmount: total_fare,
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
      countryName: "India",
      userType: userDetails.userType,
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
      Number(total_driver_charges, getSumOfInclusions(inclusion_charges))
    );
  }, [inclusion_charges, extrasSelected, total_driver_charges]);

  const makePayment = async () => {
    if (validateForm()) {
      setIsLoading(true);
      dispatch(showLoader());
      createUserBeforeBooking();
    } else {
      document.getElementById("userForm").scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div
        id="paymentDetailsCard"
        className="w-full sticky top-0 h-fit  pb-10 bg-white shadow-[0px_3px_12px_0px_#70707029] rounded-[12px] flex flex-col items-center"
      >
        <div
          className={`w-full ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "bg-[#E1EFFF] text-[#535353]"
              : "bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD]  text-[#FFFFFF] "
          } text-[16px] font-medium py-5 flex items-center justify-center rounded-t-[12px]`}
        >
          {/* Free cancellation before 30 Apr 2024{" "} */}
          <span>Free cancellation before</span>{" "}
          <span className=" font-semibold inline-block ms-1"> ONE Hour</span>
          <ErrorOutlineIcon className="p-[3px] ml-2" />
        </div>

        {/* <Link href="#userForm" className="flex justify-center w-full"> */}
        <button
          className={`rounded-[8px] tracking-[1px] flex text-[24px] font-normal items-center justify-center ${
            isaPaymentDisabled ? "opacity-[0.7]" : ""
          } ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "bg-[#0075FF]"
              : "bg-gradient-to-tr from-[#EB840C] to-[#EF5600]"
          } shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 my-6 w-[88%]`}
          onClick={() => makePayment()}
          disabled={isaPaymentDisabled}
        >
          {/* {isLoading && <h1> ABC</h1>} */}
          {isLoading && <CircularThinLoader />}
          Pay{" "}
          <span className="text-[24px] font-extrabold px-1">
            {paymentType == "PART" ? (
              <CurrencyConverterRazer value={total_fare_after_discount * 0.2} />
            ) : (
              <CurrencyConverterRazer value={total_fare_after_discount} />
            )}
          </span>{" "}
          Now
        </button>
        {/* </Link> */}
        <div className="flex flex-col text-[#565656] text-[14px] font-semibold w-full px-[6%]">
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={paymentType}
            onChange={handlePaymentTypeChange}
            className="w-full"
          >
            {userType !== userTypeMap.TRAVEL_AGENT && (
              <div className="w-full flex justify-between items-center">
                <div className="flex text-[14px] items-center">
                  <FormControlLabel value={`PART`} control={<Radio />} />
                  <span className="text-[16px] text-[#565656] font-semibold flex flex-col">
                    <span> Pay partial amount</span>
                    <span className="text-[11px] text-[#535353] font-normal">
                      Pay the rest to the driver
                    </span>
                  </span>
                </div>
                <span className="text-[16px] text-[#333333]">
                  <span className="line-through"></span>
                  {
                    <CurrencyConverterRazer
                      value={total_fare_after_discount * 0.2}
                    />
                  }
                </span>
              </div>
            )}
            <div className="w-full flex justify-between items-center">
              <div className="flex text-[14px] items-center">
                <FormControlLabel value={`FULL`} control={<Radio />} />
                <span className="text-[16px] text-[#565656] font-semibold">
                  Pay full amount
                </span>
              </div>
              <span className="text-[16px] text-[#333333]">
                <span className="line-through"></span>
                {<CurrencyConverterRazer value={total_fare_after_discount} />}
              </span>
            </div>
          </RadioGroup>
          {apply_coupon.length > 0 && (
            <div className="flex justify-between items-center my-1">
              <span className="text-[14px] text-[] font-medium leading-4 ps-12">
                Discounts
              </span>
              <span className="text-[14px] text-[#139c3a] font-semibold leading-4 inline-block ">
                <CurrencyConverter
                  value={getCouponAmount(base_fare, apply_coupon)}
                />
                {/* - ₹ {getCouponAmount(base_fare, apply_coupon)} */}
              </span>
            </div>
          )}
        </div>
        <div className="h-[2px] w-[85%] bg-[#EAEAEA] my-4"></div>
        <div className="flex justify-between items-center w-full px-[6%]">
          <div className="text-[#535353] text-[20px] font-semibold flex flex-col">
            Total amount{" "}
            <span className="text-[14px] font-normal">
              Inc. of tolls and taxes
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-end text-[#222222] font-semibold text-[24px]">
              {apply_coupon.appliedCoupons.length != 0 && (
                <span className="line-through text-[14px] text-[#929292]">
                  {/* ₹ {grandTotalFare} */}
                  <CurrencyConverter value={grandTotalFare} />
                </span>
              )}
              <span className="flex flex-col justify-end leading-[20px]">
                <span>
                  {/* ₹ {total_fare_after_discount} */}
                  <CurrencyConverterRazer value={total_fare_after_discount} />
                </span>

                {offerAppliedObject?.applicable &&
                  Boolean(base_fare) &&
                  Boolean(seller_discount) && (
                    <>
                      <span className="text-end">
                        <span className="line-through text-[#b2b2b2] text-[14px]">
                          {/* ₹ {base_fare + seller_discount} */}
                          <CurrencyConverter
                            value={base_fare + seller_discount}
                          />
                        </span>{" "}
                        <span className="text-[#8989ff] font-medium text-[14px]">
                          {seller_discount}
                        </span>
                      </span>
                      <span className="bg-[#c8ffd7] w-fit pt-[2px] px-[12px] rounded-[30px] text-[#0cc13d] text-[14px] text-center inline-block">
                        Saved
                      </span>
                    </>
                  )}
              </span>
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
          </div>
        </div>
        <div className="h-[2px] w-[85%] bg-[#EAEAEA] my-4"></div>

        <div className="px-[6%] w-full">
          <CouponCodes
            vehicleType={type}
            couponCode={coupons}
            offerAppliedObject={offerAppliedObject}
            fare_details={fare_details}
          />
        </div>
      </div>
      {/* 
      <Script src="https://checkout.razorpay.com/v1/checkout.js" /> */}
    </>
  );
};

export default PaymentCardTripReview;

const FareBreakUp = (props) => {
  const {
    inclusion_charges,
    extrasSelected,
    tax,
    base_fare,
    coupons,
    driverCharges,
    total_fare,
  } = props.fareBreakUpObj;

  // console.log(inclusion_charges, "inclusion_charges fb");
  return (
    <div className="flex-col gap-2 py-2 px-2 w-[240px]">
      <div className="flex justify-between w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Base Fare
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          <CurrencyConverter value={base_fare} />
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
                <CurrencyConverter value={inclusion.amount} />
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
                <CurrencyConverter value={extra.price.daily} />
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
          <CurrencyConverter value={tax} />
        </span>
      </div>
      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Driver Charge
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          <CurrencyConverter value={driverCharges} />
        </span>
      </div>
      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Coupon
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          {/* <CurrencyConverter value={coupons} /> */}
          <CurrencyConverter
            value={
              // coupons.appliedCoupons.length > 0
              //   ? (total_fare / 100) *
              //     (coupons.appliedCoupons[0]?.codePercentage ?? 0)
              //   : 0

              coupons
            }
          />
        </span>
      </div>
    </div>
  );
};
