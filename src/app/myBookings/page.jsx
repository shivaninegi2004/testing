"use client";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container/Container";
import BookingStatusBar from "./BookingStatusBar";
import HeroBookingSection from "./HeroBookingSection";
import MyBookingWrapper from "./MyBookingWrapper";
import BookingStatusBarMobile from "./BookingStatusBarMobile";
// import axiosInstance from "@/lib/axiosInstance";
// import { baseUrl } from "@/baseUrl";
// import { useSelector } from "react-redux";

// CANCELLED , CONFIRMED

const MyBookings = () => {
  // const [allBooking, setAllBooking] = useState([]);
  const [bookingStatus, setBookingStatus] = useState("CONFIRMED");
  const [isMobile, setIsMobile] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  // const [orderBooking, setOrderBooking] = useState([]);
  // const [filteredData, setFilteredData] = useState([]);
  // const [refreshPage, setRefreshPage] = useState(false);
  // const userObjID = useSelector((store) => store.userReducer?.userObjID);
  // // console.log(userObjID);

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

  // useEffect(() => {
  //   let config = {
  //     method: "get",
  //     maxBodyLength: Infinity,
  //     url: `${baseUrl}/global/app/v1/chaufferReservation/getFinalReservationAndReceipts/${userObjID}`,
  //     headers: {
  //       Authorization: "Basic aGFyc2g6MTIz",
  //     },
  //   };

  //   axiosInstance
  //     .request(config)
  //     .then((response) => {
  //       console.log(response.data.result);
  //       setAllBooking(response.data.result);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [userObjID]);

  // useEffect(() => {
  //   if (bookingStatus) {
  //     const filtered = allBooking.filter(
  //       (item) => item.BookingStatus === bookingStatus
  //     );
  //     setFilteredData(filtered);
  //   } else if (bookingStatus != "CANCELLED" || bookingStatus != "CONFIRMED") {
  //     setFilteredData(allBooking);
  //   } else {
  //     setFilteredData(allBooking); // Show all data if no status is selected
  //   }
  // }, [bookingStatus, allBooking]);

  return (
    <React.Fragment>
      {windowDimensions.width < 1200 ? (
        <div className="bg-[#EDEDF3] pb-8 h-full">
          <BookingStatusBarMobile
            bookingStatus={bookingStatus}
            setBookingStatus={setBookingStatus}
          />
          <div className="px-3">

          <MyBookingWrapper bookingStatus={bookingStatus} />
          </div>
        </div>
      ) : (
        <div className="w-full h-full py-16 bg-[#EDEDF3]">
          <HeroBookingSection />
          <section>
            <Container>
              <div className="w-full flex items-center justify-center relative">
                <div
                  name="selectBookingType"
                  className="flex bg-white rounded-[12px] w-fit py-8 px-12 gap-6 text-[24px] font-semibold absolute -top-[50%] -translate-y-[50%]"
                >
                  <BookingStatusBar
                    bookingStatus={bookingStatus}
                    setBookingStatus={setBookingStatus}
                  />
                </div>
              </div>
              <div className="w-full h-full pt-[8%] pb-[4%] flex flex-col gap-8">
                <MyBookingWrapper bookingStatus={bookingStatus} />
              </div>
            </Container>
          </section>
        </div>
      )}
    </React.Fragment>
  );
};

export default MyBookings;
