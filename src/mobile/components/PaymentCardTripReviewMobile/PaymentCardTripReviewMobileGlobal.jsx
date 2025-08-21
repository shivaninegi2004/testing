import CircularThinLoader from "@/components/Loader/Loader";
import {
  addUserCreatedByTA,
  addUserDetails,
  resetFields,
  setErrors,
} from "@/lib/features/slices/userFormSlice";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import {
  getFilteredExtrasId,
  getSumOfExtraCharges,
  splitAndJoinStr,
} from "@/utils/util";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { addTotoalFare } from "@/lib/features/slices/reservationSlice";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import { RxCross2 } from "react-icons/rx";
import axiosInstance from "@/service/axiosInstance";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";

const getSumOFExtra = (extra) => {
  let sum = 0;

  for (let i = 0; i < extra.length; i++) {
    sum += extra[i].price.daily;
  }

  return Number(sum);
};

const PaymentCardTripReviewMobileGlobal = (props) => {
  const [couponCode, setCouponCode] = useState("");
  const [amountCount, setAmountCount] = useState(0);
  const [paymentType, setPaymentType] = useState("FULL");
  const [isLoading, setIsLoading] = useState(false);
  const [isBookingError, setIsBookingError] = useState(null);
  const [isPartialPayment, setIsPartialPayment] = useState(true);
  const [isFareBreakUpDrawerOpen, setIsFareBreakUpDrawerOpen] = useState(false);
  const [userData, setUserData] = useState({
    userId: null,
    userObjId: null,
    userType: null,
  });

  const urlparam = useParams();

  const selectedQueryUrl = JSON.parse(
    decodeURIComponent(urlparam.selectedQuery)
  );

  const loginDetails = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const { userType, userObjId, userId } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const { tripCode, source, destination, pickUpTime } = useSelector(
    (store) => store.cabsSliceReducer
  );
  const globalRouteInventory = useSelector(
    (store) => store.globalFinalReservation.routeInventoryObject
  );

  const {
    fareBreakUpDetailsGlobal,
    vehicleDetailsGlobal,
    total_fare_discount_global,
    total_fare_global,
  } = useSelector((store) => store.reservationSliceGlobal);

  const {
    total_fare_after_discount,
    total_fare,
    extrasSelected,
    apply_coupon,
    isaPaymentDisabled,
  } = useSelector((store) => store.reservationReducer);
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

  const userFields = useSelector((store) => store.userFormReducer.fields);
  const userDetails = useSelector((store) => store.userFormReducer.userDetails);
  const dispatch = useDispatch();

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

  //  CREATE USER BEFORE BOOKING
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
        const { userID, user_obj_id, role } = res.data;

        const userDetailslocal = {
          userId: userID,
          userObjId: user_obj_id,
          userType: role,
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

  //  CREATE CUSTOMER BEFORE BOOKING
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

  //  CREATE RESERVATION BEFORE BOOKING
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

  // OPEN CHECKOUT SESSION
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

  const makePaymentHandler = () => {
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
                      window.location = checkoutResult.sessionURL;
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
      <div className="flex justify-between gap-2 items-center w-full bg-white px-3 py-2">
        <div className="flex gap-1 items-center bg-[#EBEBEB] rounded-[8px] pe-5 py-1">
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={paymentType}
            onChange={() => {}}
            className="w-full"
            sx={{ flexWrap: "nowrap" }}
            row
          >
            <div className="w-[1px] h-full bg-[#D8D8D8]"></div>
            <div className="w-full flex justify-between items-center">
              <div className="flex text-[14px] items-center">
                <FormControlLabel
                  value={paymentType}
                  control={<Radio size="small" />}
                  sx={{ margin: 0 }}
                />
              </div>

              <span className="text-[12px] text-[#333333]">
                <span className="flex flex-col ">
                  <span className="text-[#565656] whitespace-nowrap  font-medium">
                    Full Pay
                  </span>
                  <CurrencyConverter value={total_fare_discount_global} />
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
          onClick={() => makePaymentHandler()}
          //   disabled={isaPaymentDisabled}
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
          <FareBreakUp fareBreakUpObj={fareBreakUpObj} />
        </div>
      </Drawer>
    </>
  );
};

export default PaymentCardTripReviewMobileGlobal;

const FareBreakUp = (props) => {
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

  console.log(appliedCoupons, "appliedCoupons583");
  let totalExtraSelectedAmount = getSumOFExtra(extrasSelected);
  let selectedCouponPercentage = appliedCoupons[0]?.codePercentage;

  const couponDiscountAmount =
    ((total_fare_global + totalExtraSelectedAmount) *
      selectedCouponPercentage) /
    100;

  return (
    <div className="flex-col gap-5 py-2 px-2 w-full">
      <div className="flex justify-between w-full">
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
          Total Fare
        </span>
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
          {/* ₹ {total_fare} */}
          <CurrencyConverter value={total_fare} />
        </span>
      </div>
      <div className="flex justify-between w-full">
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
          Base Fare
        </span>
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
          {/* ₹ {total_fare} */}
          <CurrencyConverter value={total_fare_global} />
        </span>
      </div>
      <div className="w-full flex flex-col">
        {Array.isArray(extrasSelected) &&
          extrasSelected.map((extra, index) => {
            return (
              <div className="flex justify-between w-full" key={index}>
                <span className="text-[#191919] text-[14px] font-medium leading-[20px] capitalize">
                  {/* Base Fare */}
                  {splitAndJoinStr(extra.name, "_", " ")}
                </span>
                <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
                  <CurrencyConverter value={extra.price.daily} />
                  {/* ₹{extra.price.daily} */}
                </span>
              </div>
            );
          })}
      </div>

      <div className="w-full flex flex-col">
        {extrasSelected.map((extra, index) => {
          return (
            <div className="flex justify-between w-full" key={index}>
              <span className="text-[#191919] text-[14px] font-medium leading-[20px] capitalize">
                {/* Base Fare */}
                {splitAndJoinStr(extra.name, "_", " ")}
              </span>
              <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
                ₹{extra.price.daily}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between  w-full">
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
          Coupon
        </span>
        <span className="text-[#191919] text-[14px] font-medium leading-[20px]">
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
