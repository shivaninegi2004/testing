"use client";
import Container from "@/components/Container/Container";
import React, { useState, useEffect } from "react";
import carPromotionalImg from "@/assets/image/carPromotionalImg.png";
import BookingFailedIcon from "@/assets/image/BookingFailedIcon.svg";
import SelectedCar from "@/assets/image/dummy_car.png";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { formatDate, formatDateTime } from "@/utils/commonFunction";
import { useSelector, useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/service/axiosInstance";
import { RiSendPlaneLine } from "react-icons/ri";
import { MdLocationOn } from "react-icons/md";
import {
  convertToLocalDateWithLuxon,
  convertToLocalTimeHHMM,
} from "@/utils/util";
import PageSkeletonDesktop from "../../PageSkeletonDesktop";

const PaymentFailed = ({ params, searchParams }) => {
  const [isLoading, setIsLoading] = useState([]);
  const [bookingDetails, setBookingDetails] = useState({});
  const { orderId } = params;
  const gateWayUsed = searchParams;
  const [carImage, setCarImage] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const userType = useSelector(
    (store) => store?.userFormReducer?.userDetails.userType
  );
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/inventory/getAllRouteCarImages`)
      .then((response) => {
        setCarImage(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `https://9edc-103-100-219-130.ngrok-free.app/global/app/v1/chaufferReservation/getFailedReservationAndReceipts/${orderId}?role=${userType}&gatewayUsed=${searchParams.id}`,
    //   headers: {
    //     Authorization: "Basic aGFyc2g6MTIz",
    //     "ngrok-skip-browser-warning": "69420",
    //   },
    // };
    dispatch(showLoader());

    // axiosInstance
    //   // .get(
    //   //   `/global/app/v1/chaufferReservation/getFailedReservationAndReceipts/${orderId}?role=${userType}&gatewayUsed=${searchParams.id}`
    //   // )

    //   .get(
    //     `/global/app/v1/chaufferReservation/getConfirmedReservationAndReceipts/${orderId}?role=${userType}&gatewayUsed=${gateWayUsed["gatewayUsed"]}`
    //   )
    //   .then((response) => {
    //     // console.log(response.data.result[0]);
    //     if (response.data.result.length == 0) {
    //       console.log("logout");
    //     } else {
    //       setBookingDetails(response.data.result[0]);
    //     }
    //     dispatch(hideLoader());
    //     // setBookingDetails(response.data.result[0]);
    //   })
    //   .catch((error) => {
    //     dispatch(hideLoader());
    //     console.log(error);
    //   });
    const credentials = btoa(`harsh:123`);

    const headers = {
      Authorization: `Basic ${credentials}`,
      // "ngrok-skip-browser-warning": "69420",
    };

    setIsLoading(true);
    axiosInstance
      .get(
        `/global/app/v1/chaufferReservation/getFailedReservationAndReceipts/${orderId}?role=${gateWayUsed.role}&gatewayUsed=${gateWayUsed["gatewayUsed"]}`
      )
      // axios
      //   .get(
      //     `https://0578-103-100-219-130.ngrok-free.app/global/app/v1/chaufferReservation/getFailedReservationAndReceipts/${orderId}?role=${userType}&gatewayUsed=${gateWayUsed["gatewayUsed"]}`,
      //     { headers }
      //   )
      .then((response) => {
        // console.log(response.data.result[0]);
        if (response.data.result.length == 0) {
        } else {
          setBookingDetails(response.data.result[0]);
        }
        dispatch(hideLoader());
        // setBookingDetails(response.data.result[0]);

        setIsLoading(false);
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
        setIsLoading(false);
      });
  }, [orderId]);

  const { timezone } = bookingDetails;
  const pickupDateTime = bookingDetails?.start_time;
  const dropDateTime = bookingDetails?.end_time;

  useEffect(() => {
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    if (typeof window !== "undefined" && windowDimensions.width < 1200) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  const makeCarIMageUrl = (carImage) => {
    for (let i = 0; i < carImage.length; i++) {
      if (
        carImage[i].category.toLowerCase().replace(/\s+/g, "") ==
          bookingDetails?.vehicle_details?.type
            .toLowerCase()
            .replace(/\s+/g, "") &&
        carImage[i].carName.toLowerCase().replace(/\s+/g, "") ==
          bookingDetails?.vehicle_details?.model
            .toLowerCase()
            .replace(/\s+/g, "")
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
    <section className="bg-[#EDEDF3] py-16 px-3 w-full">
      {windowDimensions.width < 1200 ? (
        <div className="w-full mx-auto">
          {isLoading ? (
            <>
              <PageSkeletonDesktop />
            </>
          ) : (
            <>
              <div
                className={`w-full h-full grid ${
                  isMobile ? "grid-cols-1" : "grid-cols-[8fr_4fr]"
                }  py-8 gap-8`}
              >
                <div
                  name="leftPart"
                  className="bg-white h-fit rounded-[20px] shadow-[0px_3px_24px_0px_#0000001F] flex flex-col gap-2 items-center justify-center px-7 py-[2rem]"
                >
                  <div name="bookingCard">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex flex-col gap-1 items-center">
                        <h2 className="text-[#C60000] text-[20px] font-semibold flex items-center justify-center gap-2">
                          <img
                            className="fill-[#C60000] text-white size-[20px]"
                            src={BookingFailedIcon.src}
                            alt="BookingConfirmedIcon"
                          />{" "}
                          Booking Failed
                        </h2>
                        <h3 className="text-[#333333] text-[14px] text-center font-bold flex items-center justify-center">
                          Sorry ! Booking is failed due to technical error.
                        </h3>
                      </div>
                      <div className="w-full bg-[#DCDCDC] h-[2px] rounded-[4px] my-4"></div>
                      <div
                        name="fleet"
                        className="flex w-full items-center h-fit mb-[1.5rem] p-1"
                      >
                        <img
                          src={
                            bookingDetails.countryName
                              ?.toLowerCase()
                              .localeCompare("india") != 0
                              ? bookingDetails?.vehicle_details?.fleet_id
                                  ?.vehicleImageLink
                              : bookingDetails?.carImageUrl
                          }
                          alt="selected car"
                          className="object-cover w-[30%] h-[75%]"
                        />
                        <div
                          className={`w-[60%] flex flex-col gap-2 pl-[1rem]`}
                        >
                          <div className="font-medium text-[14px] text-[#787878]">
                            Booking ID :{" "}
                            <span className="text-[#000000]">
                              {" "}
                              {bookingDetails?.order_reference_number}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Booking Type :{" "}
                            <span className="text-[#000000]">
                              {String(
                                bookingDetails?.trip_type_details?.trip_type
                              ).replace("_", " ")}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Cab Category :{" "}
                            <span className="text-[#000000]">
                              {bookingDetails?.vehicle_details?.model}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Creation Date :{" "}
                            <span className="text-[#000000]">
                              {" "}
                              {formatDate(bookingDetails?.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-[#DCDCDC] h-[2px] rounded-[4px] my-4"></div>
                      <div className="flex justify-between w-full mb-[1.5rem]">
                        <div className="flex flex-col gap-2 w-[48%]">
                          <h2 className="text-[#7878FF] flex items-center gap-1 text-[16px] font-semibold">
                            <RiSendPlaneLine /> Pickup
                          </h2>
                          <div className="text-[14px] text-[#636363] font-medium">
                            {bookingDetails?.source?.address}
                          </div>
                          <div className="text-[14px] text-[#808080] font-semibold">
                            Pickup Date :{" "}
                            <span className="text-[#2E2E2E]">
                              {" "}
                              {convertToLocalDateWithLuxon(
                                pickupDateTime,
                                0,
                                timezone
                              ) ?? "NA"}
                            </span>
                          </div>
                          <div className="text-[14px] text-[#808080] font-semibold">
                            Pickup Time :{" "}
                            <span className="text-[#2E2E2E]">
                              {" "}
                              {convertToLocalTimeHHMM(
                                pickupDateTime,
                                0,
                                timezone
                              ) ?? "NA"}
                            </span>
                          </div>
                        </div>
                        <div className="bg-[#D6D6D6] w-[2px] h-[110px] mx-[12%] opacity-40 max-sm:hidden"></div>
                        {bookingDetails?.trip_type_details?.trip_type !=
                        "LOCAL_RENTAL" ? (
                          <div className="flex flex-col gap-2 w-[48%]">
                            <h2 className="text-[#7878FF] flex items-center gap-1 text-[16px] font-semibold">
                              <MdLocationOn /> Drop Off
                            </h2>
                            <div className="text-[14px] text-[#636363] font-medium">
                              {bookingDetails?.destination?.address}
                            </div>
                            <div className="text-[14px] text-[#808080] font-semibold">
                              Drop Date :{" "}
                              <span className="text-[#2E2E2E]">
                                {" "}
                                {convertToLocalDateWithLuxon(
                                  dropDateTime,
                                  0,
                                  timezone
                                ) ?? "NA"}
                              </span>
                            </div>
                            <div className="text-[14px] text-[#808080] font-semibold">
                              Drop Time :{" "}
                              <span className="text-[#2E2E2E]">
                                {convertToLocalTimeHHMM(
                                  dropDateTime,
                                  0,
                                  timezone
                                ) ?? "NA"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-2">
                            <h2 className="text-[#000000] text-[16px] font-semibold">
                              Package
                            </h2>
                            <div className="text-[14px] text-[#636363] font-medium ">
                              {String(bookingDetails?.package)
                                .split("_")
                                .map((ele, i) =>
                                  i == 0 ? (
                                    <span key={i}>{ele} </span>
                                  ) : i == 1 ? (
                                    <span key={i}>
                                      {ele} km {"  "}
                                    </span>
                                  ) : (
                                    <span key={i}>{ele} hr</span>
                                  )
                                )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-4">
                    <button className="bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[20px] font-semibold text-white rounded-[12px] px-2 py-3 hover:scale-[1.03] outline-none">
                      Try Again
                    </button>
                    <h5 className="text-[16px] text-[#333333] flex items-center justify-center font-normal gap-1">
                      Have any issue?
                      <span className="text-[#7878FF] underline underline-offset-4">
                        Report here
                      </span>
                    </h5>
                  </div>
                </div>

                {!isMobile && (
                  <div className="w-full flex flex-col gap-8" name="rightPart">
                    <img
                      src={carPromotionalImg.src}
                      alt="Car Offer Promotion"
                      className="bg-white h-[602px] rounded-[12px] w-full object-cover shadow-[0px_3px_24px_0px_#0000001F]"
                    />
                    <div className="h-[300px] rounded-[12px] w-full bg-white flex flex-col gap-4 items-start justify-center pl-[10%]">
                      <div className="text-[#000000] text-[20px] font-bold ">
                        Need Help ?
                      </div>
                      <div className="w-[60%] h-[1px] bg-[#D6D6D6] opacity-50"></div>
                      {[1, 2, 3].map((index) => {
                        return (
                          <div key={index} className="flex gap-2">
                            <img src="" alt="" />{" "}
                            <div className="flex flex-col">
                              <span className="font-bold text-[#474747] text-[16px]">
                                Start a chat
                              </span>
                              <span className="text-[#585858] text-[14px]">
                                We are always online
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="w-[1199px] mx-auto">
          {isLoading ? (
            <>
              <PageSkeletonDesktop />
            </>
          ) : (
            <>
              <div
                className={`w-full h-full grid ${
                  windowDimensions.width < 1200
                    ? "grid-cols-1"
                    : "grid-cols-[8fr_4fr]"
                }  py-8 gap-8`}
              >
                <div
                  name="leftPart"
                  className="bg-white h-fit rounded-[20px] shadow-[0px_3px_24px_0px_#0000001F] flex flex-col gap-2 items-center justify-center px-7 py-[2rem]"
                >
                  <div name="bookingCard">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex flex-col gap-2 items-center mb-[2.5rem]">
                        <h2 className="text-[#C60000] text-[32px] font-semibold flex items-center justify-center gap-4">
                          <img
                            className="fill-[#C60000] text-white"
                            src={BookingFailedIcon.src}
                            alt="BookingConfirmedIcon"
                          />{" "}
                          Booking Failed
                        </h2>
                        <h3 className="text-[#333333] text-[20px] font-bold flex items-center justify-center">
                          Sorry ! Booking is failed due to technical error.
                        </h3>
                      </div>
                      <div
                        name="fleet"
                        className="flex w-full h-fit mb-[1.5rem] p-1"
                      >
                        <img
                          src={
                            bookingDetails.countryName
                              ?.toLowerCase()
                              .localeCompare("india") != 0
                              ? bookingDetails?.vehicle_details?.fleet_id
                                  ?.vehicleImageLink
                              : baseUrl?.baseUrl + +makeCarIMageUrl(carImage)
                          }
                          alt="selected car"
                          className="object-cover w-[30%] h-[75%]"
                        />
                        <div className="w-[60%] flex flex-col gap-2 pl-[4rem]">
                          <div className="font-medium text-[14px] text-[#787878]">
                            Booking ID :{" "}
                            <span className="text-[#000000]">
                              {" "}
                              {bookingDetails?.order_reference_number}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Booking Type :{" "}
                            <span className="text-[#000000]">
                              {String(
                                bookingDetails?.trip_type_details?.trip_type
                              ).replace("_", " ")}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Cab Category :{" "}
                            <span className="text-[#000000]">
                              {bookingDetails?.vehicle_details?.model}
                            </span>
                          </div>
                          <div className="font-medium text-[14px] text-[#787878]">
                            Creation Date :{" "}
                            <span className="text-[#000000]">
                              {" "}
                              {formatDate(bookingDetails?.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between w-full mb-[1.5rem]">
                        <div className="flex flex-col gap-2">
                          <h2 className="text-[#000000] text-[16px] font-semibold">
                            Pickup
                          </h2>
                          <div className="text-[14px] text-[#636363] font-medium">
                            {bookingDetails?.source?.address}
                          </div>
                          <div className="text-[14px] text-[#808080] font-semibold">
                            Pickup Date :{" "}
                            <span className="text-[#2E2E2E]">
                              {convertToLocalDateWithLuxon(
                                pickupDateTime,
                                0,
                                timezone
                              )}
                            </span>
                          </div>
                          <div className="text-[14px] text-[#808080] font-semibold">
                            Pickup Time :{" "}
                            <span className="text-[#2E2E2E]">
                              {" "}
                              {/* {pickupDateTime[1] ?? "NA"} */}
                              {convertToLocalTimeHHMM(
                                pickupDateTime,
                                0,
                                timezone
                              )}
                            </span>
                          </div>
                        </div>
                        <div className="bg-[#D6D6D6] w-[2px] h-[110px] mx-[12%] opacity-40 max-sm:hidden"></div>
                        {bookingDetails?.trip_type_details?.trip_type !=
                        "LOCAL_RENTAL" ? (
                          <div className="flex flex-col gap-2">
                            <h2 className="text-[#000000] text-[16px] font-semibold">
                              <MdLocationOn /> Drop Off
                            </h2>
                            <div className="text-[14px] text-[#636363] font-medium">
                              {bookingDetails?.destination?.address}
                            </div>
                            <div className="text-[14px] text-[#808080] font-semibold">
                              Drop Date :{" "}
                              <span className="text-[#2E2E2E]">
                                {" "}
                                {convertToLocalDateWithLuxon(
                                  dropDateTime,
                                  0,
                                  timezone
                                ) ?? "NA"}
                              </span>
                            </div>
                            <div className="text-[14px] text-[#808080] font-semibold">
                              Drop Time :{" "}
                              <span className="text-[#2E2E2E]">
                                {convertToLocalTimeHHMM(
                                  dropDateTime,
                                  0,
                                  timezone
                                ) ?? "NA"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-2">
                            <h2 className="text-[#000000] text-[16px] font-semibold">
                              Package
                            </h2>
                            <div className="text-[14px] text-[#636363] font-medium ">
                              {String(bookingDetails?.package)
                                .split("_")
                                .map((ele, i) =>
                                  i == 0 ? (
                                    <span key={i}>{ele} </span>
                                  ) : i == 1 ? (
                                    <span key={i}>
                                      {ele} km {"  "}
                                    </span>
                                  ) : (
                                    <span key={i}>{ele} hr</span>
                                  )
                                )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-4">
                    <button className="bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[20px] font-semibold text-white rounded-[12px] px-2 py-3 hover:scale-[1.03] outline-none">
                      Try Again
                    </button>
                    <h5 className="text-[16px] text-[#333333] flex items-center justify-center font-normal gap-1">
                      Have any issue?
                      <span className="text-[#7878FF] underline underline-offset-4">
                        Report here
                      </span>
                    </h5>
                  </div>
                </div>

                {!windowDimensions.width < 1200 && (
                  <div className="w-full flex flex-col gap-8" name="rightPart">
                    <img
                      src={carPromotionalImg.src}
                      alt="Car Offer Promotion"
                      className="bg-white h-[602px] rounded-[12px] w-full object-cover shadow-[0px_3px_24px_0px_#0000001F]"
                    />
                    <div className="h-[300px] rounded-[12px] w-full bg-white flex flex-col gap-4 items-start justify-center pl-[10%]">
                      <div className="text-[#000000] text-[20px] font-bold ">
                        Need Help ?
                      </div>
                      <div className="w-[60%] h-[1px] bg-[#D6D6D6] opacity-50"></div>
                      {[1, 2, 3].map((index) => {
                        return (
                          <div key={index} className="flex gap-2">
                            <img src="" alt="" />{" "}
                            <div className="flex flex-col">
                              <span className="font-bold text-[#474747] text-[16px]">
                                Start a chat
                              </span>
                              <span className="text-[#585858] text-[14px]">
                                We are always online
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default PaymentFailed;
