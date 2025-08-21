import axiosInstance from "@/lib/axiosInstance";
import {
  validateAllFields,
  validateAllFieldsForGuest,
} from "@/lib/features/slices/userFormSliceV2";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import axios from "axios";
import { DateTime } from "luxon";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const useMakePaymentForGlobal = ({
  addonCharges,
  amountNeedToPay,
  grandTotalAmount,
  sellerDiscountGlobal,
  vehicleDetailsGlobal,
  fareBreakUpDetailsGlobal,
  chooseExtraIdArr,
  paymentType,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const params = useParams();

  const dispatch = useDispatch();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));

  console.log(selectedQuery, "selectedQuery24");

  const { pickUpDateTime, dropDateTime, totalKilometers, tripTypeDetails } =
    selectedQuery || {};

  // Get state from Redux
  const userReducerV2 = useSelector((store) => store.userReducerV2);

  const { selectedCurrency, multiplier } = useSelector(
    (store) => store.currencyReducer
  );

  const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer);

  const { source, destination, pickUpTime } = cabsSliceReducer || {};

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
    user_obj_id: user_obj_id_loggedIn,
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

  // FARE DETAIL
  const {
    waitingInterval,
    waitingCharge,
    airportWaitingCharges,
    congestionCharge,
    freeWaitingTime,
    airportPickCharge,
    baseFare,
    baseKm,
    perKmCharge,
  } = fareBreakUpDetailsGlobal || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  // VEHICLE DETAIL
  const { _id, filterCategory, fuelType, carCategoryName, title } =
    vehicleDetailsGlobal || {};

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

  // CREATE CUSTOMER FOR STRIPE
  const makeANewCustomer = async ({ customerBody }) => {
    try {
      let url = `/global/app/v1/stripe/createCustomer`;

      const res = await axiosInstance.post(url, customerBody);

      // console.log(result, "result");
      if (res.status === 200) {
        const { data } = res;
        console.log(data, "data___");
        return data;
      }
    } catch (error) {
      console.log(error);
    }
  };

  // CREATE PROVISINAL BOOKING
  const createProvisionalBooking = async ({ provisionalBody }) => {
    const receiptData = {
      countryName: "LONDON",
      currency: {
        currencyName: selectedCurrency,
        currencyRate: multiplier,
      },
      baseCurrency: "USD",
      // extraChargeSlab: fareBreakUpDetails.slabs, // ( NO IDEA )
      addon_charges: addonCharges,
      freeWaitingTime: freeWaitingTime, // ( DONE )
      waitingInterval: waitingInterval, // ( DONE )
      normalWaitingCharge: waitingCharge, // ( DONE )
      airportWaitingChargeSlab: airportWaitingCharges || [], // ( DONE )
      congestion_charges: congestionCharge, // ( DONE )
      extra_global_charge: 0,
      fare_details: {
        actual_fare: grandTotalAmount, // ( DONE )
        seller_discount: sellerDiscountGlobal || 0, // ( PENDING )
        base_fare: baseFare, // ( DONE )
        total_driver_charges: 0, // ( DONE )
        state_tax: 0, // ( DONE )
        toll_charges: 0, // ( DONE )
        night_charges: 0, // ( DONE )
        holiday_charges: 0, // ( DONE )
        total_tax: 0, // ( DONE )
        amount_paid: 0, // ( PENDING )
        amount_to_be_collected: 0, // ( DONE )
        total_fare: amountNeedToPay, // ( DONE )
        airport_entry_fee: airportPickCharge, // ( DONE )
        per_km_charge: Number(baseKm / baseFare), // ( DONE )
        per_km_extra_charge: perKmCharge, // ( DONE )
        extra_time_fare: {
          rate: waitingCharge, // ( DONE )
          applicable_time: waitingInterval, // ( DONE )
        },
        extra_charges: {}, // ( PENDING )
      },
    };

    let reservation = {
      flightNumber: flightNumber,
      remarks: remark,
      payment_gateway_used: 0, // => 0 for stripe
      countryName: "LONDON",
      partnername: "wti", // auto-generated, default: "Unknown"
      start_time: pickUpDateTime, // ( DONE )
      end_time: dropDateTime, //  // ( DONE )
      platform_fee: 0,
      booking_gst: 0,
      one_way_distance: totalKilometers, // ( DONE )
      distance: 0,
      package: "",
      flags: ["B2C"], // array of search IDs
      base_km: baseKm,
      vehicle_details: {
        fleet_id: _id || "",
        sku_id: null,
        type: filterCategory || "",
        subcategory: null,
        combustion_type: fuelType,
        model: carCategoryName || "",
        carrier: null,
        make_year_type: null,
        make_year: "",
        title: title || "",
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
      trip_type_details: tripTypeDetails, // ( DONE )
      paid: false, // updated when booking is completed
      // passenger: userDetails.userObjId, // ObjectId reference to 'chauffer payments'
      passenger: provisionalBody.passengerId, // ObjectId reference to 'chauffer payments'
      extrasSelected: chooseExtraIdArr, // Array of ObjectId references to 'master extras'
      // total_fare: amountNeedToPay, // ( DONE )
      total_fare: amountNeedToPay, // / CHNAGE FOR HARSH ( DONE )
      amount_to_be_collected: 0, // from payment API
      cancelled_by: null,
      cancellation_reason: null,
      canceltime: null, // Date object
      couponCodeUsed: null,
      offerUsed: null,
      stripe_cust_id: provisionalBody.stripeCustomerId, // ( PENDING )
      timezone: pickUpTime.timeZone || DateTime.local().zoneName,
      userType: userDetails.userType,
      guest_id: provisionalBody?.guest_id || null, // ( PENDING )
    };

    if (isTravelAgent) {
      reservation.remarks = guestRemark;
      reservation.flightNumber = guestFlightNumber;
      reservation.display_guest_name = guestName;
    }

    const data = {
      receiptData: receiptData,
      reservation: reservation,
    };

    let endPoint =
      "/global/app/v1/chaufferReservation/createProvisionalReservation";

    if (isTravelAgent) {
      endPoint =
        "/global/app/v1/travelAgentReservation/createProvisionalTaReservation";
    }
    try {
      const res = await axiosInstance.post(endPoint, data);

      if (res.status === 201) {
        return res.data;
      }
    } catch (error) {
      console.log(error);
    }
  };

  // CREATE CHECKOUT PAGE

  const createCheckOutPage = async ({ checkoutPageBody }) => {
    console.log(checkoutPageBody, "checkoutPageBody265");
    try {
      let url = "/global/app/v1/stripe/checkout";

      const response = await axiosInstance.post(url, checkoutPageBody);

      if (response.status === 200) {
        return response.data;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const makePaymentForGlobalHandler = async () => {
    try {
      if (isUserDetailEmpty() === true) {
        dispatch(validateAllFields());
        document.getElementById("userFormV2").scrollIntoView({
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
        onChangeLoadingHandler(true);
        // STEP 1 : ====> CREATE USER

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

        const usercreated = await createUserBeforeBooking({
          userDetailsObj: userDetailsObj,
        });

        if (!usercreated) {
          console.log("UNABLE TO CREATE USER");
        }

        const {
          role,
          name,
          email,
          gender,
          contactCode,
          number,
          couIndiantry,
          user_obj_id,
        } = usercreated || {};

        const customerBody = {
          name: name,
          phone: number,
          email: email,
          address: {
            line1: "125 mudchute",
            postal_code: 1111,
            city: "london",
            country: couIndiantry,
          },
        };

        const customerCreated = await makeANewCustomer({ customerBody });

        if (!customerCreated) {
          console.log("UNABLE TO CREATE STRIPE CUSTOMER");
        }

        const provisionalBody = {
          stripeCustomerId: customerCreated.customerID,
          passengerId: user_obj_id,
          guest_id: null,
        };

        if (isTravelAgent) {
          provisionalBody.passengerId = user_obj_id_loggedIn;
          provisionalBody.guest_id = user_obj_id;
        }

        const provisionalBookingCreated = await createProvisionalBooking({
          provisionalBody,
        });

        if (!provisionalBookingCreated) {
          console.log("UNABLE TO CREATE PROVISIONAL BOOKING");
        }

        const { order_reference_number } = provisionalBookingCreated || {};

        const checkoutPageBody = {
          amount: amountNeedToPay * multiplier,
          currency: selectedCurrency,
          order_reference_number: order_reference_number,
          userID: user_obj_id, // ( DONE )
          carType: carCategoryName,
          description: carCategoryName,
          userType: userType,
          customerId: customerCreated.customerID,
        };

        if (isTravelAgent) {
          checkoutPageBody.userID = user_obj_id_loggedIn;
        }

        const checkOutPageCreated = await createCheckOutPage({
          checkoutPageBody,
        });

        if (!checkOutPageCreated) {
          console.log("UNABLE TO CREATE CHECKOUT PAGE");
        }

        window.location = checkOutPageCreated.sessionURL;
      }
    } catch (error) {
    } finally {
      onChangeLoadingHandler(false);
    }
  };

  return {
    isLoading: isLoading,
    makePaymentForGlobalHandler,
  };
};

export default useMakePaymentForGlobal;
