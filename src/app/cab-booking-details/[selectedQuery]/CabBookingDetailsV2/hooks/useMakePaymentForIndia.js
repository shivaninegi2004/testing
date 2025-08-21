import { baseUrl } from "@/baseUrl";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import {
  validateAllFields,
  validateAllFieldsForGuest,
} from "@/lib/features/slices/userFormSliceV2";
import axiosInstance from "@/service/axiosInstance";
import {
  gateWayUsed,
  searchEngineMap,
  userTypeMap,
} from "@/utils/searchEngineMap";
import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const useMakePaymentForIndia = ({
  addonCharges,
  grandTotalAmount,
  amountNeedToPay,
  sellerDiscountIndia,
  carDetailCardData,
  fareDetails,
  chooseExtraIdArr,
  tax,
  paymentType,
  remainingAmount,
  inventory,
  tripType,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();

  // Get state from Redux
  const userReducerV2 = useSelector((store) => store.userReducerV2);

  const { selectedCurrency, multiplier } = useSelector(
    (store) => store.currencyReducer
  );

  const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer);

  const { source, destination } = cabsSliceReducer || {};

  const {
    error = {},
    userDetails = {},
    guestDetails = {},
  } = userReducerV2 || {};
  const {
    name,
    gender,
    email,
    contact,
    userType,
    flightNumber,
    remark,
    gstNumber,
    user_obj_id: user_obj_id,
  } = userDetails || {};

  const {
    guestName,
    guestGender,
    guestEmail,
    guestContact,
    guestContactCode,
    guestRemark,
    guestFlightNumber,
    guestgGstNumber,
    guestUserType,
  } = guestDetails || {};

  const { car_types } = inventory || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const {
    base_km,
    sku_id,
    fleet_id,
    type,
    subcategory,
    combustion_type,
    model,
    carrier,
    make_year_type,
  } = car_types || {};

  const {
    pickUpDateTime,
    dropDateTime,
    totalKilometers,
    trip_type_details,
    trip_type,
    package_id,
    currentTripCode,
  } = tripType || {};

  const {
    total_driver_charges,
    seller_discount,
    per_km_extra_charge,
    per_km_charge,
    extra_time_fare,
    base_fare,
    extra_charges,
  } = fareDetails || {};

  const isUserDetailEmpty = () => {
    if (name === "" || name === null || name === undefined) {
      return true;
    } else if (gender === "" || gender === null || gender === undefined) {
      return true;
    } else if (email === "" || email === null || email === undefined) {
      return true;
    } else if (contact === "" || contact === null || contact === undefined) {
      return true;
    } else {
      return false;
    }
  };
  const isGuestDetailEmpty = () => {
    if (guestName === "" || guestName === null || guestName === undefined) {
      return true;
    } else if (
      guestGender === "" ||
      guestGender === null ||
      guestGender === undefined
    ) {
      return true;
    } else if (
      guestEmail === "" ||
      guestEmail === null ||
      guestEmail === undefined
    ) {
      return true;
    } else if (
      guestContact === "" ||
      guestContact === null ||
      guestContact === undefined
    ) {
      return true;
    } else {
      return false;
    }
  };

  const isHourlyRental =
    parseInt(currentTripCode) === searchEngineMap.HOURLY_RENTAl;

  // Function to toggle loading
  const onChangeLoadingHandler = (val) => setIsLoading(val);

  // CREATE USER
  const createUserBeforeBooking = async ({ userDetailsObj }) => {
    const { name, email, gender, contactCode, contact } = userDetailsObj || {};

    let endPoint = "/global/app/v1/user/createUser";
    let body = {
      firstName: name,
      contactCode: "91",
      contact: parseInt(contact),
      countryName: "India",
      userType: userDetails.userType,
      // city: source.city, ?
      gender: gender.toUpperCase(),
      emailID: email,
    };
    try {
      const res = await axiosInstance.post(endPoint, body);
      if (res.status === 200) {
        return res.data;
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  // MAKE PROVISIONAL BOOKING
  const createProvisionalBooking = async ({ userInfo }) => {
    onChangeLoadingHandler(true);
    let endPoint =
      "/global/app/v1/chaufferReservation/createProvisionalReservation";

    if (isTravelAgent) {
      endPoint =
        "/global/app/v1/travelAgentReservation/createProvisionalTaReservation";
    }
    const receiptData = {
      countryName: "india",
      baseCurrency: "INR",
      currency: {
        currencyName: selectedCurrency,
        currencyRate: multiplier,
      },
      addon_charges: addonCharges, // CHOOSE EXTRA AMOUNT WITH CURRENCY
      isOffer: false,
      fare_details: {
        actual_fare: grandTotalAmount, // GRAND TOTAL FARE WITHOUT ANY DISCOUNT OR OFFER
        seller_discount: sellerDiscountIndia, // AMOUNT THAT USER APPLY COUPON
        per_km_charge: per_km_charge || 0,
        per_km_extra_charge: per_km_extra_charge || 0,
        amount_paid: amountNeedToPay, // AMOUNT THAT WILL PAY WITH GATEWAY
        total_driver_charges: total_driver_charges || 0,
        base_fare: base_fare,
        // total_fare: amountNeedToPay, // AMOUNT AFTER DISCOUNT ( AFTER APPLYIND COUPON  )
        total_fare: grandTotalAmount, // CHNAGE FOR HARSH ( AFTER APPLYIND COUPON  )
        total_tax: tax,
        extra_time_fare: extra_time_fare,
        extra_charges: extra_charges,
        amount_to_be_collected: remainingAmount,
      },
      paymentType: paymentType || "",
    };

    const reservation = {
      flightNumber: flightNumber,
      remarks: remark,
      gst_number: gstNumber,
      payment_gateway_used: 1, // => 1 for razorpay
      countryName: "India",
      search_id: "", // ?
      partnername: "wti", // auto-generated, default: "Unknown"
      start_time: pickUpDateTime, // Date object
      end_time: dropDateTime, // Date object 2024-10-19T00:00:00.000Z
      platform_fee: 0,
      booking_gst: 0,
      one_way_distance: totalKilometers,
      distance: totalKilometers,
      package: isHourlyRental ? package_id : null,
      flags: [], // array of search IDs
      base_km: base_km,
      vehicle_details: {
        sku_id: sku_id, // d
        fleet_id: fleet_id, //d
        type: type, // d
        subcategory: subcategory, // d
        combustion_type: combustion_type, //c
        model: model, // d
        carrier: carrier, // d
        make_year_type: make_year_type,
        make_year: "", // d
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

      stopovers: [],
      trip_type_details: {
        basic_trip_type: trip_type_details.basic_trip_type, //outstation , airport
        trip_type: trip_type, //oneway, round local
        airport_type: trip_type_details.airport_type, //pick, drop, none
      },
      paid: false, // updated when booking is completed
      passenger: userInfo.userObj || "", // ObjectId reference to 'chauffer payments'
      extrasSelected: chooseExtraIdArr, // Array of ObjectId references to 'master extras'
      total_fare: amountNeedToPay, // from payment API
      amount_to_be_collected: remainingAmount, // from payment API
      cancelled_by: null,
      cancellation_reason: null,
      canceltime: null, // Date object
      couponCodeUsed: null,
      offerUsed: null,
      userType: userInfo.userType,
      timezone: "Asia/Kolkata",
      guest_id: userInfo.guest_id,
    };

    if (isTravelAgent) {
      receiptData.fare_details.amount_to_be_collected = 0;
      reservation.amount_to_be_collected = 0;
      reservation.remarks = guestRemark;
      reservation.flightNumber = guestFlightNumber;
      reservation.display_guest_name = guestName;
    }

    const order = {
      currency: selectedCurrency,
      amount: amountNeedToPay, // AMOUNT THAT WILL PAY WITH GATEWAY
    };

    const data = {
      reservation: reservation,
      order: order,
      receiptData: receiptData,
    };

    try {
      const res = await axiosInstance.post(endPoint, data);
      console.log(res);

      if (res.status === 201) {
        return res.data;
      }
    } catch (error) {
      console.log(error, "error");
    } finally {
      onChangeLoadingHandler(false);
    }
  };

  // VERIFYPAYMENT HANDLER
  const verifyPaymedntHandler = ({ orderDetails, userDetailsData }) => {
    const {
      name: userDetailsDataName,
      email: userDetailsDataEmail,
      contact: userDetailsDataContact,
    } = userDetailsData || {};

    if (!window.Razorpay) {
      throw new Error("Razorpay script not loaded");
    }

    try {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY, // Replace with your Razorpay key_id
        key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET,
        amount: Number(orderDetails.amount.toFixed(2)),
        currency: orderDetails.currency,
        name: "WTI",
        description: "Wti Cabs Booking-wticabs.com",
        order_id: orderDetails.id, // This is the order_id created in the backend
        // callback_url: 'http://localhost:3000/global/app/v1/razorpay/verify-payment', // Your success URL
        // callback_url: `${baseUrl}/payment-success`, // Your success URL
        prefill: {
          name: userDetailsDataName,
          email: userDetailsDataEmail,
          contact: userDetailsDataContact,
        },
        theme: {
          color: "#F37254",
        },
        modal: {
          ondismiss: () => {
            // Handle modal close event
          },
        },
        handler: async function (response) {
          dispatch(showLoader());
          let endpoint = "/global/app/v1/razorpay/chauffer/verify-payment";

          if (isTravelAgent) {
            endpoint =
              "/global/app/v1/travelAgentReservation/createFinalTaReservationRazorpay";
          }
          const razorpayOrderBody = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            isModifiedFlag: true,
          };

          try {
            const res = await axiosInstance.post(endpoint, razorpayOrderBody);
            if (res.status === 200) {
              window.location.href = `/booking-confirmed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
            } else {
              window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
            }
          } catch (error) {
            console.log(error, "error");

            window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
          }
        },
      };
      const rzp = new window.Razorpay(options);
      setIsLoading(false);
      rzp.open();
    } catch (error) {}
  };

  const makePaymentForIndiaHandler = async () => {
    if (userType === userTypeMap.NORMAL && isUserDetailEmpty() === true) {
      dispatch(validateAllFields());
      document.getElementById("userFormV2")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    } else if (
      userType === userTypeMap.TRAVEL_AGENT &&
      isGuestDetailEmpty() === true
    ) {
      dispatch(validateAllFieldsForGuest());
      document.getElementById("guestFormV2")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    } else {
      // PROVISIONAL API VERIFY WITH RAZORPAY GATEWAY
      let userDetailsObj = { ...userDetails } || {};
      if (isTravelAgent) {
        // { name, email, gender, contactCode, contact }

        userDetailsObj.name = guestName;
        userDetailsObj.gender = guestGender;
        userDetailsObj.email = guestEmail;
        userDetailsObj.contact = guestContact;
        userDetailsObj.remark = guestRemark;
        userDetailsObj.flightNumber = guestFlightNumber;
        userDetailsObj.gstNumber = guestgGstNumber;
      }

      const res = await createUserBeforeBooking({
        userDetailsObj: userDetailsObj,
      });

      const userInfo = {
        userObj: res?.user_obj_id || "",
        userType: userType,
        guest_id: null,
      };

      if (isTravelAgent) {
        userInfo.userObj = user_obj_id || "";
        userInfo.guest_id = res?.user_obj_id || "";
      }

      const resProvisional = await createProvisionalBooking({
        userInfo: userInfo,
      });

      const orderDetails = {
        ...resProvisional.order,
      };

      verifyPaymedntHandler({
        orderDetails: orderDetails,
        userDetailsData: userDetailsObj,
      });
    }
  };

  const checkIsWalletBalaceSufficientForBooking = async ({
    walletSufficientBalanceBody,
  }) => {
    try {
      const credentials = btoa(`${"harsh"}:${"123"}`);
      let url = "/global/app/v1/wallet/isWalletBalanceSufficient";
      const res = await axios.post(
        `https://c8a8-103-100-219-130.ngrok-free.app${url}`,
        walletSufficientBalanceBody,
        {
          headers: {
            Authorization: `Basic ${credentials}`,
            "Content-Type": "application/json", // optional, depends on your API
          },
        }
      );

      const { success, message } = res.data || {};
      if (res.status === 200) {
        if (success === false) {
          return {
            isSufficientBalance: success,
            message: message,
          };
        }

        if (success === true) {
          return {
            isSufficientBalance: success,
            message: message,
          };
        }
      }
    } catch (error) {
      console.log(error);
      return {
        isSufficientBalance: false,
        message: message,
      };
    } finally {
    }
  };

  // MAKE PAYMENT FOR INDIA USING WALLET START =================================
  const makePaymentForIndiaUsingWalletHandler = async () => {
    if (
      userType === userTypeMap.TRAVEL_AGENT &&
      isGuestDetailEmpty() === true
    ) {
      dispatch(validateAllFieldsForGuest());
      document.getElementById("guestFormV2")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    } else {
      let userDetailsObj = { ...userDetails } || {};
      if (isTravelAgent) {
        // { name, email, gender, contactCode, contact }

        userDetailsObj.name = guestName;
        userDetailsObj.gender = guestGender;
        userDetailsObj.email = guestEmail;
        userDetailsObj.contact = guestContact;
        userDetailsObj.remark = guestRemark;
        userDetailsObj.flightNumber = guestFlightNumber;
        userDetailsObj.gstNumber = guestgGstNumber;
      }

      const res = await createUserBeforeBooking({
        userDetailsObj: userDetailsObj,
      });

      let walletSufficientBalanceBody = {
        totalFare: amountNeedToPay * multiplier,
        userObjId: user_obj_id,
      };

      const resCheckBalaceSufficient =
        await checkIsWalletBalaceSufficientForBooking({
          walletSufficientBalanceBody,
        });

      if (resCheckBalaceSufficient.isSufficientBalance === false) {
        return;
      }

      const userInfo = {
        userObj: res?.user_obj_id || "",
        userType: userType,
        guest_id: null,
      };

      if (isTravelAgent) {
        userInfo.userObj = user_obj_id || "";
        userInfo.guest_id = res?.user_obj_id || "";
      }

      const resProvisional = await createProvisionalBooking({
        userInfo: userInfo,
      });
      console.log(resProvisional, "resProvisional546");
    }
  };

  return {
    isLoading: isLoading,
    makePaymentForIndiaHandler,
    makePaymentForIndiaUsingWalletHandler,
  };
};

export default useMakePaymentForIndia;
