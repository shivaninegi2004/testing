import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import { FormControlLabel, Radio, RadioGroup, Tooltip } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTotoalFare } from "@/lib/features/slices/reservationSlice";
import {
  addUserCreatedByTA,
  addUserDetails,
  resetFields,
  setErrors,
} from "@/lib/features/slices/userFormSlice";
import CircularThinLoader from "../Loader/Loader";
import { useParams } from "next/navigation";
import axios, { Axios } from "axios";
import {
  getFilteredExtrasId,
  getSumOfChooseExtra,
  splitAndJoinStr,
} from "@/utils/util";
import { DateTime } from "luxon";
import axiosInstance from "@/service/axiosInstance";
import CouponCodeGlobal from "../CouponCodes/CouponCodeGlobal";
import CurrencyConverter from "../currencyConveterComponents/CurrencyConverter";

const getSumOFExtra = (extra) => {
  let sum = 0;

  for (let i = 0; i < extra.length; i++) {
    sum += extra[i].price.daily;
  }

  return Number(sum);
};

const PaymentCardTripReviewGlobal = (props) => {
  const [couponCode, setCouponCode] = useState("");
  const [amountCount, setAmountCount] = useState(0);
  const [paymentType, setPaymentType] = useState("FULL");
  const [isLoading, setIsLoading] = useState(false);
  const [isBookingError, setIsBookingError] = useState(null);
  const [isPartialPayment, setIsPartialPayment] = useState(true);
  const [userData, setUserData] = useState({
    userId: null,
    userObjId: null,
    userType: null,
  });

  const urlparam = useParams();

  const selectedQueryUrl = JSON.parse(
    decodeURIComponent(urlparam.selectedQuery)
  );

  const { userType, userObjId, userId } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const { tripCode, source, destination, pickUpTime } = useSelector(
    (store) => store.cabsSliceReducer
  );

  const loginDetails = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const globalRouteInventory = useSelector(
    (store) => store.globalFinalReservation.routeInventoryObject
  );

  const {
    total_fare_after_discount,
    total_fare,
    extrasSelected,
    apply_coupon,
  } = useSelector((store) => store.reservationReducer);

  const {
    fareBreakUpDetailsGlobal,
    vehicleDetailsGlobal,
    total_fare_discount_global,
    total_fare_global,
  } = useSelector((store) => store.reservationSliceGlobal);

  // const { total_fare, extrasSelected } = useSelector(
  //   (store) => store.reservationReducer
  // );

  const { selectedCurrency, multiplier } = useSelector(
    (store) => store.currencyReducer
  );

  const { currency, totalFare, coupons, vehicleDetail } = props;

  const calculateTotalFare = useMemo(() => {
    const totalFareCal = totalFare + getSumOFExtra(extrasSelected);
    return totalFareCal;
  }, [totalFare, extrasSelected]);

  useEffect(() => {
    dispatch(addTotoalFare(calculateTotalFare));
  }, [calculateTotalFare]);

  // ACTUAL FARE = total_fare_global +getSumOFExtra(extrasSelected)
  const actualGrandFare = useMemo(() => {
    const totalFareCal = total_fare_global + getSumOFExtra(extrasSelected);
    return totalFareCal;
  }, [total_fare_global, extrasSelected]);

  // SELLER DISCOUNT = actualGrandFare - total_fare_global
  const sellerDiscount = useMemo(() => {
    const totalFareCal = actualGrandFare - total_fare_discount_global;
    return totalFareCal;
  }, [actualGrandFare, extrasSelected, total_fare_discount_global]);

  const userFields = useSelector((store) => store.userFormReducer.fields);
  const userDetails = useSelector((store) => store.userFormReducer.userDetails);
  const dispatch = useDispatch();

  const selectPaymentMode = (e) => setPaymentType(e.target.value);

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

  const makeANewCustomer = async () => {
    try {
      let data = {
        name: userFields.name,
        phone: userFields.number,
        email: userFields.email,
        address: {
          line1: "125 mudchute",
          postal_code: 1111,
          city: "london",
          country: selectedQueryUrl.country,
        },
      };
      let url = `/global/app/v1/stripe/createCustomer`;

      const result = await axiosInstance.post(url, data);

      if (result) {
        return result.data.customerID;
      } else {
        console.log("Error fetching customer id");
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
      countryName: selectedQueryUrl.country,
      address: "",
      userType: userDetails.userType,
      city: "london",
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
          user_obj_id,
          role,
          name,
          email,
          gender,
          contactCode,
          country,
        } = res.data;

        const userDetailslocal = {
          userId: userID,
          userObjId: user_obj_id,
          userType: role,
          name: name,
          number: number,
          email: email,
          gender: gender,
          contactCode: contactCode,
          country: country,
        };

        if (userType === userTypeMap.TRAVEL_AGENT) {
          dispatch(addUserCreatedByTA({ userDetails: userDetailslocal }));
        } else {
          dispatch(addUserDetails({ userDetails: userDetailslocal }));
        }
        if (userType === userTypeMap.TRAVEL_AGENT) {
          return {
            userID: res.data.userID,
            userObjId: user_obj_id,
            loginDetails: loginDetails,
          };
        } else {
          return {
            userID: res.data.userID,
            userObjId: user_obj_id,
            loginDetails: null,
          };
        }
      }
      return {
        userId: null,
      };
    } catch (error) {
      console.log(error);
      return {
        userId: null,
      };
    }
  };

  const createReservationHandler = async (userResult, StripeCustomerId) => {
    const { pickUpDateTime, dropDateTime, totalKilometers, tripTypeDetails } =
      selectedQueryUrl;
    const {
      baseKm,
      vehicleDetails,
      fareBreakUpDetails,
      congestionCharge,
      perKmCharge,
      waitingCharge,
      waitingInterval,
      extraFare,
    } = globalRouteInventory;

    const { baseFare } = fareBreakUpDetails;

    try {
      const receiptData = {
        countryName: selectedQueryUrl.country,
        currency: {
          currencyName: selectedCurrency,
          currencyRate: multiplier,
        },
        baseCurrency: "USD",
        extraChargeSlab: fareBreakUpDetails.slabs,
        addon_charges: getSumOFExtra(extrasSelected),
        freeWaitingTime: fareBreakUpDetails.freeWaitingTime,
        waitingInterval: fareBreakUpDetails.waitingInterval,
        normalWaitingCharge: fareBreakUpDetails.waitingCharge,
        airportWaitingChargeSlab: fareBreakUpDetails.airportWaitingCharges,
        congestion_charges: congestionCharge,
        extra_global_charge: 0,
        fare_details: {
          actual_fare: actualGrandFare,
          seller_discount: sellerDiscount,
          base_fare: baseFare,
          total_driver_charges: 0,
          state_tax: 0,
          toll_charges: 0,
          night_charges: 0,
          holiday_charges: 0,
          total_tax: 0,
          amount_paid: total_fare_discount_global,
          amount_to_be_collected: 0,
          total_fare: total_fare_discount_global,
          airport_entry_fee: fareBreakUpDetails.airportPickCharge,
          per_km_charge: Number(baseKm / baseFare),
          per_km_extra_charge: perKmCharge,
          extra_time_fare: {
            rate: waitingCharge,
            applicable_time: waitingInterval,
          },
          extra_charges: {},
        },
      };

      const data = {
        reservation: {
          flightNumber: userFields.flightnumber,
          remarks: userFields.remark,
          payment_gateway_used: 0, // => 0 for stripe
          countryName: selectedQueryUrl.country,
          search_id: "",
          partnername: "wti", // auto-generated, default: "Unknown"
          start_time: pickUpDateTime, // Date object
          end_time: dropDateTime, // Date object 2024-10-19T00:00:00.000Z
          platform_fee: 0,
          booking_gst: 0,
          one_way_distance: totalKilometers,
          distance:
            parseInt(tripCode) == searchEngineMap.TWO_WAY
              ? 2 * totalKilometers
              : totalKilometers,
          package: "",
          flags: ["B2C"], // array of search IDs
          base_km: baseKm,
          vehicle_details: {
            fleet_id: vehicleDetails._id,
            sku_id: null,
            type: vehicleDetails.filterCategory,
            subcategory: null,
            combustion_type: vehicleDetails.fuelType,
            model: vehicleDetails.carCategoryName,
            carrier: null,
            make_year_type: null,
            make_year: "",
            title: vehicleDetail.title || "",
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
          trip_type_details: tripTypeDetails,
          paid: false, // updated when booking is completed
          // passenger: userDetails.userObjId, // ObjectId reference to 'chauffer payments'
          passenger:
            userResult.loginDetails == null
              ? userResult.userObjId
              : userResult.loginDetails.userObjId, // ObjectId reference to 'chauffer payments'
          extrasSelected: getFilteredExtrasId(extrasSelected), // Array of ObjectId references to 'master extras'
          total_fare: total_fare_discount_global, // discounted fare
          amount_to_be_collected: 0, // from payment API
          cancelled_by: null,
          cancellation_reason: null,
          canceltime: null, // Date object
          couponCodeUsed: null,
          offerUsed: null,
          stripe_cust_id: StripeCustomerId,
          timezone: pickUpTime.timeZone || DateTime.local().zoneName,
          userType: userDetails.userType,
          guest_id:
            userResult.loginDetails == null ? null : userResult.userObjId,
        },
        receiptData: receiptData,
      };

      let endPoint =
        "/global/app/v1/chaufferReservation/createProvisionalReservation";

      if (userType == userTypeMap.TRAVEL_AGENT) {
        endPoint =
          "/global/app/v1/travelAgentReservation/createProvisionalTaReservation";
      }

      const credentials = btoa(`harsh:123`);

      const headers = {
        Authorization: `Basic ${credentials}`,
      };

      const res = await axiosInstance.post(endPoint, data);

      // const res = await axios.post(
      //   `https://0578-103-100-219-130.ngrok-free.app${endPoint}`,
      //   data,
      //   { headers }
      // );

      if (res.data.success == true && res.data.recieptUpdated) {
        dispatch(resetFields());
        return res.data;
      }
    } catch (error) {
      dispatch(resetFields());
      console.log(error.message);
    }
  };

  const checkoutPage = async (checkoutpayload) => {
    let data = checkoutpayload;
    let url = "/global/app/v1/stripe/checkout";

    // let config = {
    //   method: "post",
    //   maxBodyLength: Infinity,
    //   url: `${baseUrl}/app/v1/billing/checkout`,
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   data: data,
    // };

    // await axios
    //   .request(config)
    //   .then((response) => {
    //     const sessionId = response.data.sessionID;
    //     dispatch(addSessionID(sessionId));

    //     setTimeout(() => {
    //       dispatch(switchOffLoader());
    //       window.location = response.data.sessionURL;
    //     }, 500);
    //   })
    //   .catch((error) => {
    //     console.log("Error in checkout API: ", error);
    //   });

    try {
      const response = await axiosInstance.post(url, data);
      if (response.data.createSession) {
        return response.data;
      }
    } catch (error) {
      console.log("Error in checkout API: ", error);
    }
  };

  const makePaymentHandler = async () => {
    if (validateForm()) {
      const { vehicleDetails } = globalRouteInventory;

      setIsLoading(true);

      //------>Promise chaning <------//
      createUserBeforeBooking()
        .then((userResult) => {
          makeANewCustomer()
            .then((StripeCustomerID) => {
              createReservationHandler(userResult, StripeCustomerID)
                .then((provisionalReservationResult) => {
                  const checkoutpayload = {
                    amount: total_fare_discount_global * multiplier,
                    currency: selectedCurrency,
                    order_reference_number:
                      provisionalReservationResult.order_reference_number,
                    userID:
                      userResult.loginDetails == null
                        ? userResult.userObjId
                        : userResult.loginDetails.userObjId,
                    carType: vehicleDetails.carCategoryName,
                    description: vehicleDetails.carCategoryName,
                    userType: userType,
                    customerId: StripeCustomerID,
                  };
                  checkoutPage(checkoutpayload)
                    .then((checkoutResult) => {
                      // console.log("entered checkout");
                      // console.log(checkoutResult.sessionURL);
                      // window.location = checkoutResult.sessionURL;
                    })
                    .catch((error) => {
                      console.log(error.message, " checkout error");
                    });
                })
                .catch((error) => {
                  console.log(error.message, " reservation error");
                });
            })
            .catch((error) => {
              console.log(error.message, " stripe customer error");
            });
        })
        .catch((error) => {
          console.log(error.message, " user creation error ");
        });

      // MAKE USER
    } else {
      document.getElementById("userForm").scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  let fareBreakUpObj = {
    total_fare: total_fare_discount_global,
    extrasSelected: extrasSelected,
    appliedCoupons: apply_coupon.appliedCoupons,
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
          <span>Free cancellation </span>{" "}
          {/* <span className=" font-semibold inline-block ms-1">
            {" "}
            12 Hour&apos;s
          </span> */}
          <Tooltip
            title={<CancellationToolTip />}
            arrow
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
            <ErrorOutlineIcon className="p-[3px] ml-2" />
          </Tooltip>
        </div>

        {/* <Link href="#userForm" className="flex justify-center w-full"> */}
        <button
          className={`rounded-[8px] tracking-[1px] flex text-[24px] font-normal items-center justify-center ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "bg-[#0075FF]"
              : "bg-gradient-to-tr from-[#EB840C] to-[#EF5600]"
          } shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 my-6 w-[88%]`}
          onClick={makePaymentHandler}
        >
          {isLoading && <CircularThinLoader />}
          Pay{" "}
          <span className="text-[24px] font-extrabold px-1">
            <CurrencyConverter value={total_fare_discount_global} />
            {/* {total_fare_after_discount} */}
          </span>{" "}
          {/* <span className="uppercase"> {currency}</span> */}
        </button>
        {/* </Link> */}
        <div className="flex flex-col text-[#565656] text-[14px] font-semibold w-full px-[6%]">
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={paymentType}
            onChange={selectPaymentMode}
            className="w-full"
          >
            <div className="w-full flex justify-between items-center">
              <div className="flex text-[14px] items-center">
                <FormControlLabel value={`FULL`} control={<Radio />} />
                <span className="text-[16px] text-[#565656] font-semibold">
                  Pay full amount
                </span>
              </div>
              <span className="text-[16px] text-[#333333]">
                <span className="line-through"></span>
                <CurrencyConverter value={total_fare_discount_global} />
                {/* {total_fare_after_discount} */}
              </span>
            </div>
          </RadioGroup>
          {[].length > 0 && (
            <div className="flex justify-between items-center my-1">
              <span className="text-[14px] text-[] font-medium leading-4 ps-12">
                Discounts
              </span>
              <span className="text-[14px] text-[#139c3a] font-semibold leading-4 inline-block ">
                - {currency}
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
            <span class=" text-[#222222] font-semibold text-[24px]">
              {/* {total_fare_after_discount} */}
              <CurrencyConverter value={total_fare_discount_global} />
            </span>
            <Tooltip
              title={<FareBreakUpGlobal fareBreakUpObj={fareBreakUpObj} />}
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
        <CouponCodeGlobal couponCode={coupons} />
      </div>
      {/* 
        <Script src="https://checkout.razorpay.com/v1/checkout.js" /> */}
    </>
  );
};

export default PaymentCardTripReviewGlobal;

const FareBreakUpGlobal = (props) => {
  let couponDiscountAmount = 0;
  const {
    inclusion_charges,
    extrasSelected,
    tax,
    total_fare,
    appliedCoupons,
    driverCharges,
  } = props.fareBreakUpObj;

  const { total_fare_global } = useSelector(
    (store) => store.reservationSliceGlobal
  );

  console.log(appliedCoupons, "appliedCoupons");
  let totalExtraSelectedAmount = getSumOFExtra(extrasSelected);
  let selectedCouponPercentage = appliedCoupons[0]?.codePercentage;

  if (selectedCouponPercentage) {
    couponDiscountAmount =
      ((total_fare_global + totalExtraSelectedAmount) *
        selectedCouponPercentage) /
      100;
  }

  console.log(couponDiscountAmount, "couponDiscountAmount");

  return (
    <div className="flex-col gap-2 py-2 px-2 w-[240px]">
      <div className="flex justify-between w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Total Fare
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          {/* ₹ {total_fare} */}
          <CurrencyConverter value={total_fare} />
        </span>
      </div>
      <div className="flex justify-between w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Base Fare
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          {/* ₹ {total_fare} */}
          <CurrencyConverter value={total_fare_global} />
        </span>
      </div>

      <div className="w-full flex flex-col">
        {Array.isArray(extrasSelected) &&
          extrasSelected.map((extra, index) => {
            return (
              <div className="flex justify-between w-full" key={index}>
                <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
                  {/* Base Fare */}
                  {splitAndJoinStr(extra.name, "_", " ")}
                </span>
                <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
                  <CurrencyConverter value={extra.price.daily} />
                  {/* ₹{extra.price.daily} */}
                </span>
              </div>
            );
          })}
      </div>

      <div className="flex justify-between  w-full">
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          Coupon
        </span>
        <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
          <CurrencyConverter
            value={
              // appliedCoupons.length > 0
              //   ? (total_fare / 100) * (appliedCoupons[0]?.codePercentage ?? 0)
              //   : 0

              couponDiscountAmount
            }
          />
        </span>
      </div>
    </div>
  );
};

const CancellationToolTip = () => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] text-white">Free cancellation before:</span>
      <span className="text-[14px] text-white">
        24 hours for Sedan, estate, business sedan and first class
      </span>
      <span className="text-[14px] text-white">
        48 Hours for mpv-7 seater, mpv-8/9 seater and executive mpv 8{" "}
      </span>
    </div>
  );
};
