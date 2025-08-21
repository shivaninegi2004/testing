import { baseUrl } from "@/baseUrl";
import axiosInstance from "@/service/axiosInstance";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { formatDateTime, getDifferenceInDays } from "@/utils/commonFunction";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Modal,
  Radio,
  RadioGroup,
} from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import { BsCurrencyRupee } from "react-icons/bs";
import { FaRegCheckCircle } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { IoCalendarClearOutline, IoLocationOutline } from "react-icons/io5";
import { LuHistory } from "react-icons/lu";
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { RiSendPlaneLine } from "react-icons/ri";
import { useDispatch } from "react-redux";
import Drawer from "react-modern-drawer";
import ModifyBookingModalMobile from "./ModifyBookingModalMobile";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import {
  convertToLocalDateWithLuxon,
  convertToLocalTimeHHMM,
} from "@/utils/util";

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

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#fff",
  borderRadius: 2,
  p: 4,
};

const MyBookingCardMobile = ({
  index,
  item,
  setRefreshPage,
  bookingStatus,
  carImage,
}) => {
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [bookingManageModal, setBookingManageModal] = useState(false);
  const [modifyBool, setModifyBool] = useState(false);
  const [cancelBookingDrawer, setCancelBookingDrawer] = useState(false);
  const dispatch = useDispatch();
  const { differenceInDays, status } = getDifferenceInDays(item.start_time);
  const [cancelReason, setCancelReason] = useState("");

  const selectedCancelReasonHandler = (event) => {
    setCancelReason(event.target.value);
  };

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
      config.url = `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/pdfGeneratorGlobalNormalUser
    `;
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

  const { timezone } = item;
  const pickupDateTime = item?.start_time;
  const dropDateTime = item?.end_time;

  const cancelBookingDrawerHandler = () => {
    setCancelBookingDrawer(false);
  };
  const closeModifyDrawerHandler = () => {
    setModifyBool(false);
  };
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

  return (
    <React.Fragment>
      <div className="w-full flex flex-col p-3 bg-white rounded-[12px] mt-8 relative">
        <>
          {bookingStatus == "CONFIRMED" ? (
            <>
              <button className="flex gap-2 items-center text-[#fff]  border border-[#49C401] bg-[#49C401] absolute top-[-12px] py-1 px-2 rounded-[8px] ">
                <FaRegCheckCircle />
                <span className="text-[12px] font-semibold">Confirmed</span>
              </button>
            </>
          ) : bookingStatus == "CANCELLED" ? (
            <>
              <button className="flex gap-2 items-center text-[#fff]  border border-[#E11300] bg-[#E11300] absolute top-[-12px] py-1 px-2 rounded-[8px] ">
                <FaRegCheckCircle />
                <span className="text-[12px] font-semibold">Cancelled</span>
              </button>
            </>
          ) : bookingStatus == "COMPLETED" ? (
            <>
              <button className="flex gap-2 items-center text-[#fff]  border border-[#49C401] bg-[#49C401] absolute top-[-12px] py-1 px-2 rounded-[8px] ">
                <FaRegCheckCircle />
                <span className="text-[12px] font-semibold">Completed</span>
              </button>
            </>
          ) : (
            <></>
          )}
        </>

        {/* <button className="flex gap-2 items-center text-[#fff]  border border-[#49C401] bg-[#49C401] absolute top-[-12px] py-1 px-2 rounded-[8px] ">
          <FaRegCheckCircle />
          <span className="text-[12px] font-semibold">Completed</span>
        </button> */}

        <div className="flex justify-end items-center w-full gap-3 py-3">
          <button
            className="flex text-[#868686] text-[12px] items-center gap-1 bg-[#EFEFEF] py-1 px-2 rounded-[8px]"
            onClick={downloadRecipt}
          >
            Receipt <IoMdDownload />
          </button>
          {bookingStatus == "COMPLETED" && (
            <button
              className="flex text-[#868686] text-[12px] items-center gap-1 bg-[#EFEFEF] py-1 px-2 rounded-[8px]"
              onClick={downloadInvoice}
            >
              Invoice <IoMdDownload />
            </button>
          )}
          <button
            className="text-[#868686] text-[16px]"
            onClick={() => setBookingManageModal(true)}
          >
            <PiDotsThreeOutlineVerticalFill />
          </button>
        </div>
        <div className="flex w-full">
          <div className="w-[32%] border-r border-[#F7F7F7]">
            <img
              src={
                String(item.countryName).toLowerCase() != "india"
                  ? item?.vehicle_details?.fleet_id?.vehicleImageLink
                  : baseUrl?.baseUrl + makeCarIMageUrl(carImage)
              }
              alt=""
            />
            <div className="py-1 rounded-[8px] bg-[#efefef] px-2">
              <span className="text-[#A3A3A3] text-center text-[10px] block leading-[14px] font-normal bg-[]">
                Hyundai i10, Suzuki Swift or similar
              </span>
            </div>
          </div>
          <div className="flex flex-col w-[68%] pl-2 relative">
            {/* <div className="">
              <span className="text-[12px] text-[#929292] font-bold">
                Confirmation Number :{" "}
              </span>
              <span className="text-[12px] text-[#7878FF] font-bold">
                WTi123456890
              </span>
            </div> */}
            <div className="">
              <span className="text-[12px] text-[#929292] font-bold">
                Booking ID :{" "}
              </span>
              <span className="text-[12px] text-[#7878FF] font-bold">
                {/* WTi123456890 */}
                {item.order_reference_number}
              </span>
            </div>
            <div className="">
              <span className="text-[12px] text-[#929292] font-bold">
                Cab Category :{" "}
              </span>
              <span className="text-[12px] text-[#7878FF] font-bold">
                {/* WTi123456890 */}
                {item?.vehicle_details?.model == "Unknown"
                  ? getCarTagLine(item?.vehicle_details?.type)
                  : item?.vehicle_details?.model}
              </span>
            </div>
            <div className="">
              <span className="text-[12px] text-[#929292] font-bold">
                Booking Type :{" "}
              </span>
              <span className="text-[12px] text-[#7878FF] font-bold">
                {/* WTi123456890  */}

                {String(item?.trip_type_details?.trip_type).replace("_", " ")}
              </span>
            </div>
            <div className="">
              <span className="text-[12px] text-[#929292] font-bold">
                User Name :{" "}
              </span>
              <span className="text-[12px] text-[#7878FF] font-bold">
                {/* WTi123456890 */}
                {item?.passenger?.firstName}
              </span>
            </div>

            {/* <button
              className="flex text-[#868686] text-[12px] items-center gap-1 bg-[#EFEFEF] py-1 px-2 rounded-[8px] absolute right-0 bottom-0"
              onClick={downloadInvoice}
            >
              Invoice <IoMdDownload />
            </button> */}
          </div>
        </div>
        <div className="w-full h-[2px] bg-[#F7F7F7] mt-1"></div>
        <div className="flex justify-between items-center py-2">
          <div className="flex flex-col gap-2 w-[48%]">
            <span className="flex font-semibold items-center gap-1 text-[#7878FF] text-[13px]">
              <RiSendPlaneLine />
              <span>Pickup</span>
            </span>

            <span className="text-[12px] text-[#333333] font-semibold">
              {/* Dwarka Mor, Vipin Garden Extension....{" "} */}

              {item?.source?.address}
            </span>
            <span className="flex items-center gap-2 text-[12px] text-[#808080] font-semibold">
              <IoCalendarClearOutline />
              {/* <span>10 Oct,2024, 10:00 hrs</span> */}
              {convertToLocalDateWithLuxon(pickupDateTime, 0, timezone)}{" "}
              {/* 10 Oct, 2024,*/}{" "}
              <span className="text-[#7878FF]">
                {convertToLocalTimeHHMM(pickupDateTime, 0, timezone)}
              </span>
            </span>
          </div>
          <div className="flex flex-col gap-2 w-[48%]">
            {item?.trip_type_details?.trip_type != "LOCAL_RENTAL" ? (
              <>
                <span className="flex font-semibold items-center gap-1 text-[#7878FF] text-[13px]">
                  <IoLocationOutline />
                  <span>Drop</span>
                </span>
                <span className="text-[12px] text-[#333333] font-semibold">
                  {/* Dwarka Mor, Vipin Garden Extension....{" "} */}
                  {item?.destination?.address}
                </span>
                <span className="flex items-center gap-2 text-[12px] text-[#808080] font-semibold">
                  <IoCalendarClearOutline />
                  {/* <span>10 Oct,2024, 10:00 hrs</span> */}
                  {convertToLocalDateWithLuxon(dropDateTime, 0, timezone)}
                  <span className="text-[#7878FF]">
                    {convertToLocalTimeHHMM(dropDateTime, 0, timezone)}
                  </span>
                </span>
              </>
            ) : (
              <>
                {item?.package && (
                  <div className="w-full h-full">
                    <div className="flex flex-col gap-3 w-[60%]">
                      <h2 className="text-[#636363] text-[16px] font-semibold">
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
          </div>
        </div>
        <div className="flex justify-between items-center border-[#9F9F9F] border-dashed my-2 py-2 border-y">
          <span className="text-[#979797] text-[14px] font-semibold">
            Paid Amount
          </span>
          <span className="flex items-center gap-1 text-[#131313] text-[16px] font-semibold">
            {/* <BsCurrencyRupee /> */}
            {/* 2,999 */}
            {/* {Math.ceil(item?.reciept_id?.fare_details?.total_fare)} */}

            <div className="flex gap-3 items-center">
              {item?.reciept_id?.paymentType === "PART" ? (
                <div className="px-3 py-1 text-white bg-yellow-500 rounded-[14px] text-[14px] font-medium">
                  Partially Paid
                </div>
              ) : (
                <div className="px-3 py-1 text-white bg-green-600 rounded-[14px] text-[14px] font-medium">
                  Fully Paid
                </div>
              )}
              <div className="text-[20px] text-[#131313] font-black">
                <span className=" font-semibold">
                  {item?.reciept_id?.currency?.currencyName}
                </span>{" "}
                {item?.reciept_id?.paymentType === "PART"
                  ? (
                      Number(item?.reciept_id?.fare_details?.amount_paid) *
                      Number(item?.reciept_id?.currency.currencyRate)
                    ).toFixed(2)
                  : (
                      Number(item?.reciept_id?.fare_details?.total_fare) *
                      Number(item?.reciept_id?.currency.currencyRate)
                    ).toFixed(2)}
              </div>
            </div>
          </span>
        </div>

        {/* {bookingStatus != "CANCELLED" && (
          <button
            className="text-[#fff] py-3 mt-1 bg-[#E11300] rounded-[12px]"
            onClick={() => setCancelModalOpen(true)}
          >
            Cancel Booking
          </button>
        )} */}
      </div>

      <Modal
        open={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-[#000000] text-[24px] font-semibold">
              Cancel Booking
            </h1>
            <div className="">
              {/* <Checkbox size="small" /> */}
              <span className="text-[#747373] text-[14px] font-semibold">
                Are you sure you want to cancel Booking?
              </span>
            </div>
            <button
              className="text-[#fff] py-3 mt-1 primary_gradient_color w-full rounded-[12px]"
              onClick={() => handleCancelBooking(item)}
            >
              Cancel Booking
            </button>

            <button
              className="text-[#fff] py-3 mt-1 bg-[#949494] rounded-[12px] w-full"
              onClick={() => setCancelModalOpen(false)}
            >
              Not Now
            </button>
          </div>
        </Box>
      </Modal>
      {/* model that contain two button modify & cancel */}
      <Modal
        open={bookingManageModal}
        onClose={() => setBookingManageModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flex flex-col w-full">
            <h1 className="text-[#333333] text-center text-[16px] font-semibold">
              Manage Booking
            </h1>
            <div className="h-[1px] w-full bg-[#C8C8C8] my-4"></div>
            <div className="flex flex-col gap-4 items-center">
              <button
                className="text-[#7878FF] text-[14] font-medium"
                onClick={() => {
                  setBookingManageModal(false);
                  setModifyBool(true);
                  setCancelBookingDrawer(false);
                }}
              >
                Modify Booking
              </button>
              <button
                className="text-[#7878FF] text-[14] font-medium"
                onClick={() => {
                  setBookingManageModal(false);
                  setCancelBookingDrawer(true);
                }}
              >
                Cancel Booking
              </button>
            </div>
          </div>
        </Box>
      </Modal>
      {/* cancel */}
      <>
        <Drawer
          open={cancelBookingDrawer}
          onClose={cancelBookingDrawerHandler}
          direction="bottom"
          size={"auto"}
          style={{ backgroundColor: "#fff" }}
          className="bla bla bla rounded-t-[12px] "
        >
          <div>
            <div className="flex flex-col gap-1 w-full py-5 px-5 rounded-t-[12px] bg-[#fff]">
              <h1 className="text-[#130B50] text-center text-[16px] font-semibold">
                Cancel Booking
              </h1>
              <div className="h-[1px] w-full bg-[#C8C8C8] my-4"></div>
              <p className="text-[16px] text-[#333333] font-medium">
                Choose a Reason for Booking Cancellation
              </p>
              <div className="flex flex-col gap-1 w-full px-3 py-2 border border-[#EBEBEB] rounded-[12px]">
                <FormControl>
                  <FormLabel id="demo-radio-buttons-group-label">
                    <span className="text-[#A8A8A8] text-[16px] font-semibold">
                      Select Reason
                    </span>
                  </FormLabel>
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    value={cancelReason} // Controlled component
                    onChange={selectedCancelReasonHandler} // Handle change
                    name="radio-buttons-group"
                    // sx={{  }}
                    className="flex justify-between items-center py-3 flex-col w-full px-3"
                  >
                    <FormControlLabel
                      value="Changes in Plan"
                      control={<Radio />}
                      label="Changes in Plan"
                      sx={{
                        borderBottom: 1,
                        borderColor: "#EBEBEB",
                        width: "100%",
                      }}
                    />
                    <FormControlLabel
                      value="Selected Wrong Pick-up"
                      control={<Radio />}
                      label="Selected Wrong Pick-up"
                      sx={{
                        borderBottom: 1,
                        borderColor: "#EBEBEB",
                        width: "100%",
                      }}
                    />
                    <FormControlLabel
                      value="Selected wrong vehicle"
                      control={<Radio />}
                      label="Selected wrong vehicle"
                      sx={{
                        borderBottom: 1,
                        borderColor: "#EBEBEB",
                        width: "100%",
                      }}
                    />
                    <FormControlLabel
                      value="Selected Wrong drop-off"
                      control={<Radio />}
                      label="Selected Wrong drop-off"
                      sx={{
                        borderBottom: 1,
                        borderColor: "#EBEBEB",
                        width: "100%",
                      }}
                    />
                    <FormControlLabel
                      value="other"
                      control={<Radio />}
                      label="Other"
                      sx={{
                        width: "100%",
                      }}
                    />
                  </RadioGroup>
                </FormControl>
              </div>
              <div className="flex justify-start gap-4 py-5">
                <button
                  onClick={() => {
                    setCancelModalOpen(true);
                    setCancelBookingDrawer(false);
                  }}
                  disabled={cancelReason == ""}
                  className={`text-[16px] text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600]
                         px-[14px] py-1 font-medium rounded-[12px] outline-none`}
                >
                  Cancel My Booking
                </button>
                <button
                  className="text-[16px] text-white px-[14px] py-2 font-medium rounded-[12px] bg-[#949494]"
                  onClick={cancelBookingDrawerHandler}
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        </Drawer>
      </>
      {/* modify booking */}
      <>
        <Drawer
          open={modifyBool}
          onClose={closeModifyDrawerHandler}
          direction="bottom"
          size={"auto"}
          style={{ backgroundColor: "#fff" }}
          className="rounded-t-[12px] "
        >
          <div>
            <div className="flex flex-col gap-1 w-full py-5 px-4 rounded-t-[12px] bg-[#fff]">
              <h1 className="text-[#130B50] text-center text-[16px] font-semibold">
                Modify Booking
              </h1>
              <div className="h-[1px] w-full bg-[#C8C8C8] my-2"></div>
              <div className="flex flex-col gap-5">
                <div className=" bg-gray-100 border border-gray-500 rounded-xl flex justify-between items-stretch gap-8 px-3 py-2">
                  {/* pickup */}
                  <div className="flex flex-col gap-1 w-[48%]">
                    <div className="text-[#636363] text-[14px] font-semibold">
                      Pick Up
                    </div>
                    <div className="text-[#929292] text-[12px] font-medium mt-0.5">
                      {item?.source?.address}
                    </div>
                    <div className="text-[#3D3D3D] text-[12px] font-medium">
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
                        <div className="text-[#636363] text-[14px] font-semibold">
                          Drop
                        </div>
                        <div className="text-[#929292] text-[12px] font-medium mt-0.5">
                          {item?.destination?.address}
                        </div>
                        <div className="text-[#3D3D3D] text-[12px] font-medium">
                          {convertToLocalDateWithLuxon(
                            dropDateTime,
                            0,
                            timezone
                          )}{" "}
                          <span className="text-[#7878FF]">
                            {convertToLocalTimeHHMM(dropDateTime, 0, timezone)}{" "}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <h2 className="text-[#636363] text-[14px] font-semibold">
                          Package
                        </h2>
                        <div className="text-[#929292] text-[12px] font-medium ">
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
                {modifyBool && (
                  <ModifyBookingModalMobile
                    item={item}
                    handleClose={() => closeModifyDrawerHandler()}
                  />
                )}
              </div>
            </div>
          </div>
        </Drawer>
      </>
    </React.Fragment>
  );
};

export default MyBookingCardMobile;
