"use client";
import React, { useState } from "react";
import { LuHistory } from "react-icons/lu";
import MyBookingButtons from "./MyBookingButtons";
import axiosInstance from "@/service/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { baseUrl, baseUrlObj } from "@/baseUrl";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { getDifferenceInDays } from "@/utils/commonFunction";
import axios from "axios";
import {
  convertToLocalDateWithLuxon,
  convertToLocalTimeHHMM,
} from "@/utils/util";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import CloseIcon from "@mui/icons-material/Close";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ModifyBookingModal from "./ModifyBookingModal";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
};

const getCarTagLine = (type) => {
  switch (type) {
    case "hatchback":
      return "Swift or similar";
    case "sedan":
      return "Dzire or similar";
    case "suv":
      return "Ertiga or similar";
    default:
      return "";
  }
};

const MyBookingCard = ({
  index,
  item,
  setRefreshPage,
  bookingStatus,
  carImage,
}) => {
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { differenceInDays, status } = getDifferenceInDays(item.start_time);
  const [cancelReason, setCancelReason] = useState("");
  // ------------

  const { trip_type } = item.trip_type_details;

  const handleCancelBooking = async (bookingItem) => {
    dispatch(showLoader());
    const {
      razorpay_receipt_id,
      razorpay_payment_id,
      _id,
      reciept_id,
      payment_gateway_used,
    } = bookingItem || {};
    let data = {
      id: _id,
      amount: `${
        reciept_id?.paymentType === "PART"
          ? reciept_id?.fare_details?.amount_paid
          : reciept_id?.fare_details?.total_fare
      }`,
      cancellation_reason: cancelReason,
      receiptId: razorpay_receipt_id,
      paymentId: razorpay_payment_id,
      payment_gateway_used: payment_gateway_used,
    };
    try {
      // let config = {
      //   method: "get",
      //   maxBodyLength: Infinity,
      //   url: `${baseUrl}/global/app/v1/chaufferReservation/cancelChauffeurReservation/${item._id}`,
      //   headers: {
      //     Authorization: "Basic aGFyc2g6MTIz",
      //   },
      //   data: data,
      // };

      const res = await axiosInstance.post(
        `/global/app/v1/chaufferReservation/cancelChauffeurReservation`,
        data
      );
      setCancelModalOpen(false);
      dispatch(hideLoader());
      setRefreshPage(true);
      // console.log(res.data);

      // console.log(bookingItem, "bookingItem");
    } catch (err) {
      console.log(err);
      dispatch(hideLoader());
    }
  };
  const downloadInvoice = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      responseType: "blob",
      url: `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/pdfGeneratorEInvoice/${item.order_reference_number}/${item.userType}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic aGFyc2g6MTIz",
        // "ngrok-skip-browser-warning": "69420",
      },
      data: "",
    };

    dispatch(showLoader());
    axios(config)
      .then((response) => {
        dispatch(hideLoader());
        // console.log(response.data);
        window.open(URL.createObjectURL(response.data));
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  };
  const downloadRecipt = () => {
    let data = {
      objectID: item._id,
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      responseType: "blob",
      url: `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/printConfirmationChauffeur`,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic aGFyc2g6MTIz",
      },
      data: data,
    };

    if (item?.countryName.toLowerCase() !== "india") {
      config.url = `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/pdfGeneratorGlobalNormalUser`;
    }

    dispatch(showLoader());
    axios(config)
      .then((response) => {
        dispatch(hideLoader());
        // console.log(response.data);
        window.open(URL.createObjectURL(response.data));
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  };

  // const downloadInvoice = () => {
  //   let data = {
  //     objectID: item._id,
  //   };

  //   let config = {
  //     method: "post",
  //     maxBodyLength: Infinity,
  //     responseType: "blob",
  //     url: `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/printConfirmationChauffeur`,
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: "Basic aGFyc2g6MTIz",
  //     },
  //     data: data,
  //   };

  //   if (item?.countryName.toLowerCase() !== "india") {
  //     config.url = `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/pdfGeneratorGlobalNormalUser`;
  //   }

  //   dispatch(showLoader());
  //   axios(config)
  //     .then((response) => {
  //       dispatch(hideLoader());
  //       // console.log(response.data);
  //       window.open(URL.createObjectURL(response.data));
  //     })
  //     .catch((error) => {
  //       dispatch(hideLoader());
  //       console.log(error);
  //     });
  // };

  const { timezone } = item;
  const pickupDateTime = item?.start_time;
  const dropDateTime = item?.end_time;

  const makeCarIMageUrl = (carImage) => {
    for (let i = 0; i < carImage.length; i++) {
      if (
        carImage[i].category.toLowerCase().replace(/\s+/g, "") ==
          item?.vehicle_details?.type.toLowerCase().replace(/\s+/g, "") &&
        carImage[i].carName.toLowerCase().replace(/\s+/g, "") ==
          item?.vehicle_details?.model.toLowerCase().replace(/\s+/g, "")
      ) {
        return carImage[i]["imageUrl"];
      }
    }
    for (let i = 0; i < carImage.length; i++) {
      if (carImage[i].category.toLowerCase().replace(/\s+/g, "") == "unknown") {
        return carImage[i]["imageUrl"];
      }
    }
  };
  const [open, setOpen] = React.useState(false);
  const handleUpdateOpen = (val) => {
    setOpen(true);
  };
  const handleClose = () => setOpen(false);
  return (
    <div>
      <div
        key={index}
        name="bookingDetails"
        className="relative w-full h-full bg-white rounded-[12px] flex flex-col px-10 py-8"
      >
        {bookingStatus == "CONFIRMED" ? (
          <>
            {status != "past" && (
              <div className="absolute  -top-[4.5%] left-[2%] w-fit text-[#FFFFFF] text-[20px] font-semibold bg-[#7878FF] px-4 py-1 rounded-[12px] flex items-center gap-2">
                <LuHistory fontSize={25} />
                {status == "future" ? `in ${differenceInDays} days` : "Today"}
              </div>
            )}
          </>
        ) : bookingStatus == "CANCELLED" ? (
          <>
            <div className="absolute  -top-[4.5%] left-[2%] w-fit text-[#FFFFFF] text-[20px] font-semibold bg-[#E11300] px-4 py-1 rounded-[12px] flex items-center gap-2">
              Cancelled
            </div>
          </>
        ) : bookingStatus == "COMPLETED" ? (
          <>
            <div className="absolute  -top-[4.5%] left-[2%] w-fit text-[#FFFFFF] text-[20px] font-semibold bg-[#31B79E] px-4 py-1 rounded-[12px] flex items-center gap-2">
              COMPLETED
            </div>
          </>
        ) : (
          <></>
        )}
        <div name="topPart" className="flex justify-between">
          <div className="w-[40.5%]">
            <img
              src={
                item.countryName?.toLowerCase().localeCompare("india") != 0
                  ? item?.vehicle_details?.fleet_id?.vehicleImageLink
                  : item?.vehicle_details?.carImageUrl
                // carImage.find(
                //   (element) =>
                //     element.category.toLowerCase().replace(/\s+/g, "") ==
                //       item?.vehicle_details?.type
                //         .toLowerCase()
                //         .replace(/\s+/g, "") &&
                //     element.carName.toLowerCase().replace(/\s+/g, "") ==
                //       item?.vehicle_details?.model
                //         .toLowerCase()
                //         .replace(/\s+/g, "")
                // )?.imageUrl
              }
              alt=""
            />
          </div>
          <div className="w-[59.5%] flex justify-between">
            <div className="flex flex-col gap-2">
              <div className="font-semibold text-[16px] text-[#929292]">
                Booking ID :{" "}
                <span className="text-[#7878FF]">
                  {item.order_reference_number}
                </span>
              </div>
              <div className="font-semibold text-[16px] text-[#929292]">
                Booking Type :{" "}
                <span className="text-[#7878FF]">
                  {String(item?.trip_type_details?.trip_type).replace("_", " ")}
                </span>
              </div>
              <div className="font-semibold text-[16px] text-[#929292]">
                Cab Category :{" "}
                <span className="text-[#7878FF]">
                  {/* {item?.vehicle_details?.model} */}
                  {item?.vehicle_details?.model == "Unknown"
                    ? getCarTagLine(item?.vehicle_details?.type)
                    : item?.vehicle_details?.model}
                </span>
              </div>
              <div className="font-semibold text-[16px] text-[#929292]">
                User Name :{" "}
                <span className="text-[#7878FF]">
                  {item?.passenger?.firstName}
                </span>
              </div>
              <div className="font-semibold text-[16px] text-[#929292]">
                Booking Otp :{" "}
                <span className="text-[#7878FF]">
                  {item?.["verification_code"]}
                </span>
              </div>
            </div>
            {bookingStatus != "CANCELLED" && (
              <div className="flex flex-col gap-4">
                <MyBookingButtons
                  index={index}
                  item={item}
                  startTime={item?.start_time}
                  // handleCancelBooking={handleCancelBooking}
                  handleCancelBooking={() => handleCancelBooking(item)}
                  cancelModalOpen={cancelModalOpen}
                  setCancelModalOpen={setCancelModalOpen}
                  bookingStatus={item.BookingStatus}
                  cancelReason={cancelReason}
                  setCancelReason={setCancelReason}
                  handleUpdateOpen={() => handleUpdateOpen(item)}
                />
              </div>
            )}
          </div>
        </div>
        <div
          name="borderPart"
          className="h-[1.5px] w-full borderDashed my-8 opacity-30"
        ></div>
        <div name="bottomPart" className="flex justify-between">
          <div className="w-full h-full">
            <div className="flex flex-col gap-3 w-[60%]">
              <div className="text-[#636363] text-[20px] font-semibold">
                Pick Up
              </div>
              <div className="text-[#929292] text-[16px] font-semibold">
                {item?.source?.address}
              </div>
              {/* "start_time": ,
            "end_time": "2024-10-19T00:00:00.000Z", */}
              <div className="text-[#3D3D3D] text-[16px] font-semibold">
                {convertToLocalDateWithLuxon(pickupDateTime, 0, timezone)}{" "}
                {/* 10 Oct, 2024,*/}{" "}
                <span className="text-[#7878FF]">
                  {convertToLocalTimeHHMM(pickupDateTime, 0, timezone)}
                </span>
              </div>
            </div>
          </div>
          {item?.trip_type_details?.trip_type != "LOCAL_RENTAL" ? (
            <div className="w-full h-full">
              <div className="flex flex-col gap-3 w-[60%]">
                <div className="text-[#636363] text-[20px] font-semibold">
                  Drop
                </div>
                <div className="text-[#929292] text-[16px] font-semibold">
                  {item?.destination?.address}
                </div>
                <div className="text-[#3D3D3D] text-[16px] font-semibold">
                  {convertToLocalDateWithLuxon(dropDateTime, 0, timezone)}{" "}
                  <span className="text-[#7878FF]">
                    {convertToLocalTimeHHMM(dropDateTime, 0, timezone)}{" "}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {item?.package && (
                <div className="w-full h-full">
                  <div className="flex flex-col gap-3 w-[60%]">
                    <h2 className="text-[#636363] text-[20px] font-semibold">
                      Package
                    </h2>
                    <div className="text-[#929292] text-[16px] font-semibold ">
                      {String(item?.package)
                        .split("_")
                        .map((ele, i) =>
                          i == 0 ? (
                            <span key={i}>{ele} </span>
                          ) : i == 1 ? (
                            <span key={i}>
                              {ele} km {"  "}
                            </span>
                          ) : (
                            <span key={i} className="text-[#7878FF]">
                              {ele} hrs
                            </span>
                          )
                        )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div className="flex flex-col items-end justify-between relative">
            {item?.reciept_id?.paymentType === "PART" ? (
              <div className="px-3 py-1 text-white bg-yellow-500 rounded-[14px] text-[14px] font-medium">
                Partially Paid
              </div>
            ) : (
              <div className="px-3 py-1 text-white bg-green-600 rounded-[14px] text-[14px] font-medium">
                Fully Paid
              </div>
            )}
            <div className="flex flex-col items-end">
              <div className="text-[32px] text-[#131313] font-black">
                <span className="text-[24px] font-semibold">
                  {item?.reciept_id?.currency?.currencyName}
                </span>{" "}
                {item?.reciept_id?.paymentType === "PART"
                  ? (
                      item?.reciept_id?.fare_details?.amount_paid *
                      item?.reciept_id?.currency.currencyRate
                    ).toFixed(2)
                  : (
                      item?.reciept_id?.fare_details?.total_fare *
                      item?.reciept_id?.currency.currencyRate
                    ).toFixed(2)}
              </div>
              <div className="text-[14px] text-[#979797] font-medium">
                Total Paid Amount
              </div>
            </div>
            <div className="flex items-center gap-5">
              <button
                onClick={downloadRecipt}
                className="hover:scale-[1.03] outline-none text-[20px] font-semibold text-[#7878FF] flex items-center justify-center border-none whitespace-nowrap gap-1 underline underline-offset-8"
              >
                <ReceiptLongIcon
                  size={40}
                  className="text-[20px] text-[#7878FF]"
                />
                Receipt{" "}
              </button>
              {bookingStatus == "COMPLETED" && (
                <button
                  onClick={downloadInvoice}
                  className="hover:scale-[1.03] outline-none text-[20px] font-semibold text-[#7878FF] flex items-center justify-center border-none whitespace-nowrap gap-2 underline underline-offset-8"
                >
                  {" "}
                  <ReceiptIcon
                    size={40}
                    className="text-[20px] text-[#7878FF]"
                  />
                  Invoice{" "}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* <Button onClick={handleOpen}>Open modal</Button> */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={style}
          className="rounded-lg w-[786px] h-[520px] px-5 py-4 flex flex-col gap-5 overflow-hidden"
        >
          <div className="relative">
            <button
              className="absolute top-1 right-1 font-semibold"
              onClick={handleClose}
            >
              <CloseIcon />
            </button>
            <h2 className="text-center font-semibold text-xl">
              Modify Booking
            </h2>
          </div>
          <div className=" bg-gray-100 border border-gray-500 rounded-xl flex justify-between items-stretch gap-8 px-10 py-6">
            {/* pickup */}
            <div className="flex flex-col gap-1 w-[48%]">
              <div className="text-[#636363] text-[16px] font-semibold">
                Pick Up
              </div>
              <div className="text-[#929292] text-[14px] font-medium mt-0.5">
                {item?.source?.address}
              </div>
              <div className="text-[#3D3D3D] text-[14px] font-medium">
                {convertToLocalDateWithLuxon(pickupDateTime, 0, timezone)}{" "}
                {/* 10 Oct, 2024,*/}{" "}
                <span className="text-[#7878FF]">
                  {convertToLocalTimeHHMM(pickupDateTime, 0, timezone)}
                </span>
              </div>
            </div>
            <span className="border-l border-gray-300  w-[0.5px] h-auto block"></span>
            {/* drop */}
            <div className="flex flex-col gap-1 w-[48%] ">
              {item?.trip_type_details?.trip_type != "LOCAL_RENTAL" ? (
                <>
                  <div className="text-[#636363] text-[16px] font-semibold">
                    Drop
                  </div>
                  <div className="text-[#929292] text-[14px] font-medium mt-0.5">
                    {item?.destination?.address}
                  </div>
                  <div className="text-[#3D3D3D] text-[14px] font-medium">
                    {convertToLocalDateWithLuxon(dropDateTime, 0, timezone)}{" "}
                    <span className="text-[#7878FF]">
                      {convertToLocalTimeHHMM(dropDateTime, 0, timezone)}{" "}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-[#636363] text-[20px] font-semibold">
                    Package
                  </h2>
                  <div className="text-[#929292] text-[14px] font-medium ">
                    {String(item?.package)
                      .split("_")
                      .map((ele, i) =>
                        i == 0 ? (
                          <span key={i}>{ele} </span>
                        ) : i == 1 ? (
                          <span key={i}>
                            {ele} km {"  "}
                          </span>
                        ) : (
                          <span key={i} className="text-[#7878FF]">
                            {ele} hrs
                          </span>
                        )
                      )}
                  </div>
                </>
              )}
            </div>
          </div>
          <div>
            <div className="bg-[#E8E8FF] p-2 rounded-xl flex items-center justify-between text-[#555555]/90 gap-1">
              <p>Trip Type : {item?.trip_type_details?.trip_type}</p>
              <p>
                <InfoOutlinedIcon sx={{ height: "16px" }} /> Only Date and Time
                can be modify
              </p>
            </div>
          </div>

          <ModifyBookingModal item={item} handleClose={() => handleClose()} />
        </Box>
      </Modal>
    </div>
  );
};

export default MyBookingCard;
