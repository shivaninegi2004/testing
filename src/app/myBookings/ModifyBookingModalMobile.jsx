"use client";
import React, { useEffect, useState } from "react";

import axiosInstance from "@/service/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { baseUrl, baseUrlObj } from "@/baseUrl";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import axios from "axios";
import { convertToUtcUsingLuxon } from "@/utils/util";
import { toast } from "react-toastify";
import SelectdDateFieldSingle from "./component/SelectedDateFieldSingle";
import {
  dateFormat,
  JsDateUsingLuxon,
  timeIn24HourFormat,
  getCurrentTimeWithOffset,
  selectPkgStrHelper,
} from "@/components/SearchEngineV2/helps/utils";
import { DateTime } from "luxon";
import TimeFieldComp from "./TimeFiledComp/TimeFieldComp";
import SelectdDateFieldRange from "./component/SelectdDateFieldRangle";
import {
  dateFieldType,
  gateWayUsed,
  searchEngineMap,
  userTypeMap,
} from "@/utils/searchEngineMap";
import DropdownBlueArrowImg from "@/assets/image/dropdown_blue_arrow_img.svg";
import {
  useUpdateTimeGenerateSlabs,
  useGenerateDropTimeSlabs,
} from "./hooks/useUpdateTimeGenerateSlabs";
import { resetFields } from "@/lib/features/slices/userFormSlice";
import AlertDialogBox from "./AlertDialogBox";
import SelectPackageField from "./SelectPackageFieldComp/SelectPackageField";
import { useGetPackages } from "@/components/SearchEngineV2/hooks/useGetPackage";
// import { addIsAPaymentDisabled } from "@/lib/features/slices/reservationSlice";
import { useRouter } from "next/navigation";
import DateFieldCompMobV2 from "./componentMobile/DateFieldCompMobV2/SingleDateFieldCompMobV2";
import TimeFiledCompMobV2 from "./componentMobile/TimeFiledCompMobV2/TimeFiledCompMobV2";
import SelectPackageFieldCompMobV2 from "./componentMobile/SelectPackageFieldCompMobV2/SelectPackageFieldCompMobV2";
import RangeDateFieldCompMobV2 from "./componentMobile/DateFieldCompMobV2/RangeDateFieldCompMobV2";

const tripCodeData = {
  ONE_WAY: 0,
  ROUND_TRIP: 1,
  AIRPORT: 2,
  LOCAL_RENTAl: 3,
};

const ModifyBookingModalMobile = ({ item, handleClose }) => {
  const dispatch = useDispatch();
  const { trip_type } = item.trip_type_details;
  const [orderData, setOrderData] = useState({});
  const [orderBool, setOrderBool] = useState(false);
  const [provisionalId, setProvisionalId] = useState("");
  const [directUpdate, setDirectUpdate] = useState(false);
  const [newtotalFare, setNewTotalFare] = useState(0);

  const [newFilteredPackageSList, setNewFilteredPackageSList] = useState([]);

  const JsDateUsingLuxonFromUtc = ({ utcTime, timeZone }) => {
    const luxonDate = DateTime.fromISO(utcTime).setZone(timeZone);
    return {
      date: luxonDate.toJSDate(),
      time: luxonDate.toISO(),
      offset: luxonDate.offset,
      timeZone: luxonDate.zoneName,
    };
  };
  const startDate = JsDateUsingLuxonFromUtc({
    utcTime: item?.start_time,
    timeZone: item?.timezone,
  });
  const startDateR = JsDateUsingLuxonFromUtc({
    utcTime: item?.start_time,
    timeZone: item?.timezone,
  });
  const endDateR = JsDateUsingLuxonFromUtc({
    utcTime: item?.end_time,
    timeZone: item?.timezone,
  });
  // all package list
  let { packagesList, isLoading } = useGetPackages({
    tripCode: searchEngineMap.HOURLY_RENTAl,
  });
  const [selectPackage, setSelectPackage] = useState(null);
  const handlerSelectPackage = (valuePackage) => {
    setSelectPackage(valuePackage);
  };
  useEffect(() => {
    if (item.package) {
      const previousPKG = String(item.package)?.split("_");
      const obj = { hours: previousPKG[2], kilometers: previousPKG[1] };
      handlerSelectPackage(obj);

      console.log();
      const filteredPackeges = packagesList.filter(
        (el) => el.hours > obj.hours
      );
      // console.log(packagesList, "packagesList104");
      // console.log(filteredPackeges, "filteredPackeges");
      setNewFilteredPackageSList(filteredPackeges);
    }
  }, [item, isLoading]);
  // SET PACKAGE

  // SELECTED PACKAGE
  const selectedPkgStr = selectPkgStrHelper(selectPackage);
  const [pickupDate, setPickupDate] = useState(new Date());
  const [pickupTime, setPickupTime] = useState({
    time: startDate?.time,
    offset: startDate.offset,
    timeZone: startDate.timeZone,
  });
  // local function
  const handlePickDateSelect = (date) => {
    setPickupDate(date);
  };
  const handlePickupTime = (time) => {
    setPickupTime(time);
  };
  useEffect(() => {
    handlePickDateSelect({
      time: startDate.time,
      offset: startDate.offset,
      timeZone: startDate.timeZone,
    });
    setPickupDate(startDate.date);
  }, [startDate.time]);

  const { pickupTimeSlabs } = useUpdateTimeGenerateSlabs({
    mindateTime: startDate,
    startDate: pickupDate,
    pickupTime,
    setPickupTime: handlePickupTime,
  });

  // console.log(pickupTime, pickupTimeSlabs, "pickupTImeSlabs");
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);
  const startDateValueStr = dateFormat(pickupDate);
  // =====================================================================
  // ========= - ++++++++++++++++- round trip -+++++++++++++++ - =========
  // =====================================================================
  const [dateSelected, setDateSelected] = useState({
    from: startDateR.date,
    to: endDateR.date, // new Date(new Date().getTime() + 48 * 3600 * 1000),
  });
  // SET DATE HANDLER
  const handlerDateRange = (datevalue) => {
    setDateSelected(datevalue);
  };

  const [pickupDateR, setPickupDateR] = useState(dateSelected.from);
  const [pickupTimeR, setPickupTimeR] = useState({
    time: startDateR?.time,
    offset: startDateR.offset,
    timeZone: startDateR.timeZone,
  });

  const [dropTimeR, setDropTimeR] = useState({
    time: endDateR?.time,
    offset: endDateR.offset,
    timeZone: endDateR.timeZone,
  });

  // local function
  const handlePickDateSelectR = (date) => {
    setPickupDateR(date);
  };
  const handlePickupTimeR = (time) => {
    setPickupTimeR(time);
  };
  const handleDropTimeR = (time) => {
    setDropTimeR(time);
  };
  useEffect(() => {
    handlePickDateSelectR({
      time: startDateR.time,
      offset: startDateR.offset,
      timeZone: startDateValueStr.timeZone,
    });
    setPickupDateR(startDateR.date);
  }, [startDateR.time]);

  const { pickupTimeSlabs: pickupTimeSlabsR } = useUpdateTimeGenerateSlabs({
    mindateTime: startDateR,
    startDate: dateSelected.from,
    pickupTime: pickupTimeR,
    setPickupTime: handlePickupTimeR,
  });
  const { dropTimeSlabs: dropTimeSlabsR } = useGenerateDropTimeSlabs({
    dateRange: dateSelected,
    setDateRange: setDateSelected,
    pickupTime: pickupTimeR,
    dropTime: dropTimeR,
    setDropTime: handleDropTimeR,
  });

  // console.log(dropTimeSlabsR, "dropTimeSlabsR");
  const pickUpTimeValueStrR = timeIn24HourFormat(pickupTimeR);
  const dropTimeValueStrR = timeIn24HourFormat(dropTimeR);
  const startDateValueStrR = dateFormat(dateSelected.from);
  const endDateValueStrR = dateFormat(dateSelected.to);

  // ============================== payment ========================
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const {
    fields: userFields,
    userDetails,
    userExist,
  } = useSelector((store) => store.userFormReducer);

  const [dialogBool, setDialogBool] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const executeOrder = async () => {
    try {
      if (!window.Razorpay) {
        throw new Error("Razorpay script not loaded");
      }
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY, // Replace with your Razorpay key_id
        key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET,
        amount: Number(orderData.amount.toFixed(2)),
        currency: "INR",
        name: "WTI",
        description: "Wti Modified Booking-wticabs.com",
        order_id: orderData.id, // This is the order_id created in the backend
        // callback_url: 'http://localhost:3000/global/app/v1/razorpay/verify-payment', // Your success URL
        // callback_url: `${baseUrl}/payment-success`, // Your success URL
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
          console.log(response);
          let endpoint = `/global/app/v1/travelAgentReservation/createFinalModifiedReservationAndReceipt`;
          fetch(
           
            `${baseUrl.baseUrl}${endpoint}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                // "ngrok-skip-browser-warning": "69420",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                oldBookingId: item._id,
                oldReceiptId: item.reciept_id._id,
                userType: item.userType,
                amountPayable: true,
                provisionalObjId: "",
              }),
            }
          )
            .then((res) => res.json())
            .then((data) => {
              if (data.status === "ok") {
                console.log("data", data);
                // setIsLoading(false);--
                dispatch(hideLoader());
                dispatch(resetFields());
                window.location.href = `/booking-modified/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              } else {
                console.log("data257", data);
                // setIsLoading(false);--
                dispatch(hideLoader());
                window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
              }
            })
            .catch((error) => {
              dispatch(resetFields());
              console.error("Error:", error);
              // setIsLoading(false);--
              window.location.href = `/booking-failed/${response.razorpay_order_id}?role=${userType}&gatewayUsed=${gateWayUsed.RAZORPAY}`;
            });
        },
      };
      // console.log(options);

      const rzp = new window.Razorpay(options);
      // console.log(rzp);
      // setIsLoading(false);--
      rzp.open();
      // rzp.on("payment.failed", function (response) {
      //   setIsLoading(false);
      //   console.log("Payment failed:", response);
      // });
    } catch (error) {
      console.log(error);
    } finally {
      // dispatch(addIsAPaymentDisabled({ value: false }));
    }
  };
  const updateTheReservation = async () => {
    const requestBody = {
      razorpay_order_id: item.razorpay_order_id,
      razorpay_payment_id: item.razorpay_payment_id,
      razorpay_signature: item.razorpay_signature,
      oldBookingId: item._id,
      oldReceiptId: item.reciept_id._id,
      userType: item.userType,
      amountPayable: false,
      provisionalObjId: provisionalId,
    };
    let endpoint = `/global/app/v1/travelAgentReservation/createFinalModifiedReservationAndReceipt`;
    dispatch(showLoader());
    axiosInstance
      .post(`${endpoint}`, requestBody, {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic aGFyc2g6MTIz",
          "ngrok-skip-browser-warning": "69420",
        },
      })
      .then(({ data }) => {
        console.log("data", data);
        window.location.reload();

        if (data.status === "ok") {
          handleClose();
          toast.success("Booking Modify Successfully!");
          dispatch(hideLoader());
        }
      })
      .catch((error) => {
        toast.error("SomeThing Went Wrong ❌");
        console.error("Error:", error);
      });
  };
  const checkForUpdate = async () => {
    const body = {
      user_id: "",
      country: item.countryName,
      userType: item.userType,
      reservationObjectId: item._id,
      routeInventoryId: item.vehicle_details.fleet_id,
      vehicleId: null,
      trip_type: item.trip_type_details.trip_type,
      old_start_time: item.start_time,
      old_end_time: item.end_time,
      pickUpDateTime: "",
      dropDateTime: "",
      totalKilometers: item.distance,
      trip_type_details: item.trip_type_details,
      source: item.source,
      destination: item.destination,
      vehicle_details: item.vehicle_details,
      tripCode: tripCodeData[item.trip_type_details.trip_type],
      package: null,
    };
    if (trip_type == "LOCAL_RENTAL") {
      body.package = `PKG_${selectPackage?.kilometers}_${selectPackage.hours}`;
    }
    if (trip_type != "ROUND_TRIP") {
      body.pickUpDateTime = convertToUtcUsingLuxon({
        time: pickupTime?.time,
        offset: pickupTime?.offset,
        timeZone: pickupTime.timeZone,
      });
      body.dropDateTime = "";
    } else {
      body.pickUpDateTime = convertToUtcUsingLuxon({
        time: pickupTimeR?.time,
        offset: pickupTimeR?.offset,
        timeZone: pickupTimeR.timeZone,
      });
      body.dropDateTime = convertToUtcUsingLuxon({
        time: dropTimeR?.time,
        offset: dropTimeR?.offset,
        timeZone: dropTimeR.timeZone,
      });
    }
    // console.log(body);
    dispatch(showLoader());
    try {
      // const response = await axiosInstance.post(
      //   `/global/app/v1/travelAgentReservation/createProvisionalModifiedReservationAndReceipt`,
      //   body,
      //   {
      //     headers: {
      //       "Content-Type": "application/json",
      //       Authorization: "Basic aGFyc2g6MTIz",
      //       // "ngrok-skip-browser-warning": "69420",
      //     },
      //   }
      // );
      const response = await axiosInstance.post(
        `/global/app/v1/travelAgentReservation/createProvisionalModifiedReservationAndReceipt`,
        body,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Basic aGFyc2g6MTIz",
            // "ngrok-skip-browser-warning": "69420",
          },
        }
      );
      if (response.status == 200) {
        dispatch(hideLoader());
        console.log(response.data);
        if (!response.data.inventoryExist) {
          toast.error("Inventory Not available...");
          return;
        }
        if (response.data.isUpgradable) {
          setProvisionalId(response.data.provisionalObjId);
          setDirectUpdate(response.data.isUpgradable);
        } else {
          setNewTotalFare(response.data.totalFare);
          setDirectUpdate(response.data.isUpgradable);
          setOrderData(response.data.order?.result);
        }
        setOrderBool(response.data.orderCreated);
        setDialogBool(true);
      }
    } catch (err) {
      // dispatch(hideLoader());
      // setDialogBool(false);
      console.log("error", err?.response?.data);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5 w-full ">
      <div className="flex flex-col gap-5 w-full items-center ">
        {trip_type != "ROUND_TRIP" ? (
          <div className="flex items-center gap-3 flex-col w-full">
            <div className="flex items-center gap-3">
              <DateFieldCompMobV2
                startDate={startDate || new Date()}
                valueText={startDateValueStr}
                fieldTitle="Pickup Date"
                disabled={startDate.date}
                onSelectDate={handlePickDateSelect}
                numberOfMonths={1}
              />
              <TimeFiledCompMobV2
                fieldTitle="Pickup-Time"
                valueText={pickUpTimeValueStr}
                timeSlabsList={pickupTimeSlabs}
                onClick={handlePickupTime}
              />{" "}
            </div>
            {item?.trip_type_details?.trip_type == "LOCAL_RENTAL" && (
              <SelectPackageFieldCompMobV2
                fieldTitle="Select Package"
                valueText={selectedPkgStr}
                onClick={handlerSelectPackage}
                list={newFilteredPackageSList}
              />
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3 flex-col w-full">
            <div className="flex items-center gap-3">
              <RangeDateFieldCompMobV2
                fieldTitle="Departure"
                disabled={new Date()}
                dateType={dateFieldType.START}
                valueText={startDateValueStrR}
                range={dateSelected}
                onSelectDate={handlerDateRange}
                icon={DropdownBlueArrowImg}
              />
              <TimeFiledCompMobV2
                fieldTitle="Pickup-Time"
                valueText={pickUpTimeValueStrR}
                timeSlabsList={pickupTimeSlabsR}
                onClick={handlePickupTimeR}
              />
            </div>
            <div className="flex items-center gap-3">
              <RangeDateFieldCompMobV2
                fieldTitle="Return"
                disabled={new Date()}
                dateType={dateFieldType.END}
                valueText={endDateValueStrR}
                range={dateSelected}
                onSelectDate={handlerDateRange}
                icon={DropdownBlueArrowImg}
              />

              <TimeFiledCompMobV2
                fieldTitle="Drop-Time"
                valueText={dropTimeValueStrR}
                timeSlabsList={dropTimeSlabsR}
                onClick={handleDropTimeR}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center items-center flex-col  w-full">
        <div className="flex items-center gap-5">
          <button
            onClick={checkForUpdate}
            className="bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-white font-medium rounded px-4 py-2"
          >
            Modify Booking
          </button>
          <button
            onClick={handleClose}
            className="border border-[#7878FF]  text-[#7878FF] font-medium rounded px-4 py-2"
          >
            Cancel
          </button>
        </div>
      </div>
      {dialogBool && (
        <AlertDialogBox
          dialogBool={dialogBool}
          setDialogBool={setDialogBool}
          orderData={orderData || {}}
          newtotalFare={newtotalFare}
          orderBool={orderBool}
          finalOrderFunction={() => executeOrder()}
          directUpdate={directUpdate}
          updateTheReservation={updateTheReservation}
           paymentType={item?.reciept_id?.paymentType}
        />
      )}
    </div>
  );
};

export default ModifyBookingModalMobile;
