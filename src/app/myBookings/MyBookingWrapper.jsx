"use client";
import React, { useState, useEffect } from "react";
import MyBookingCard from "./MyBookingCard";
// import axiosInstance from "@/lib/axiosInstance";
import { baseUrl, baseUrlObj } from "@/baseUrl";
import { useSelector, useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
// import { logout } from "@/lib/features/slices/userFormSlice"; ( OLD LOGOUT SLICE )
import { logout } from "@/lib/features/slices/userFormSliceV2";
import axios from "axios";
import { useRouter } from "next/navigation";
import axiosInstance from "@/service/axiosInstance";
import MyBookingCardMobile from "./MyBookingCardMobile";

const MyBookingWrapper = ({ bookingStatus }) => {
  const [allBooking, setAllBooking] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [refreshPage, setRefreshPage] = useState(false);
  const [carImage, setCarImage] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const dispatch = useDispatch();
  const { userDetails, accessToken } = useSelector(
    (store) => store.userFormReducer
  );
  const router = useRouter();
  // console.log(userDetails, "userDetails");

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
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl.baseUrl}/global/app/v1/chaufferReservation/getFinalReservationAndReceipts/${userDetails.userObjId}`,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        // "ngrok-skip-browser-warning": "69420",
      },
    };
    dispatch(showLoader());
    setRefreshPage(false);
    axios
      .request(config)
      .then((response) => {
        // console.log(response.data.result);
        dispatch(hideLoader());
        setAllBooking(response.data.result);
      })
      .catch((error) => {
        if (error.response.status == 401) {
          dispatch(showLoader());
          // dispatch(logout()); ( OLD LOGOUT SLICE )
          dispatch(logout());
          router.push("/");
        }
        dispatch(hideLoader());
        console.log(error.response);
      });
  }, [userDetails.userObjId, refreshPage]);

  useEffect(() => {
    if (allBooking.length > 0) {
      if (bookingStatus) {
        const filtered = allBooking?.filter(
          (item) => item.BookingStatus === bookingStatus
        );
        setFilteredData(filtered);
      } else if (bookingStatus != "CANCELLED" || bookingStatus != "CONFIRMED") {
        setFilteredData(allBooking);
      } else {
        setFilteredData(allBooking); // Show all data if no status is selected
      }
    }
  }, [bookingStatus, allBooking]);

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
  return (
    <>
      {filteredData.length > 0 ? (
        <>
          {filteredData?.map((item, index) => {
            return (
              <React.Fragment key={index}>
                {windowDimensions.width < 1200 ? (
                  <>
                    <MyBookingCardMobile
                      index={index}
                      item={item}
                      setRefreshPage={setRefreshPage}
                      bookingStatus={bookingStatus}
                      carImage={carImage}
                    />
                  </>
                ) : (
                  <MyBookingCard
                    index={index}
                    item={item}
                    setRefreshPage={setRefreshPage}
                    bookingStatus={bookingStatus}
                    carImage={carImage}
                  />
                )}
              </React.Fragment>
            );
          })}
        </>
      ) : (
        <div className="flex justify-center items-center h-full">
          <p className="text-center font-semibold text-[#777] text-xl">
            No Record Found
          </p>
        </div>
      )}
    </>
  );
};

export default MyBookingWrapper;
