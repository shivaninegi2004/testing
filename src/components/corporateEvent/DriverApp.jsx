"use client";

import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import DA from "@/assets/image/eventImages/driverApp.svg";
import AP from "@/assets/image/eventImages/administrativePanel.svg";
import secure from "@/assets/image/iconsImage/secure.svg";
import booking from "@/assets/image/iconsImage/booking.svg";
import request from "@/assets/image/iconsImage/request.svg";
import SOS from "@/assets/image/iconsImage/SOS.svg";
import alert from "@/assets/image/iconsImage/alert.svg";
import realTime from "@/assets/image/iconsImage/realTime.svg";

const DriverApp = () => {
  const data = [
    {
      img: secure.src,
      title: "Secure Login",
      desc: "Twice a year we offer Bi-Annual Reviews to provide our clients with an overall view of the entire fleet.",
    },
    {
      img: booking.src,
      title: "Booking Management",
      desc: `Receive ride details, venue details, driver’s details, arrival time, vehicle number, location etc.`,
    },
    {
      img: realTime.src,
      title: "Real-time Updates",
      desc: `Shows the driver location, route taken, ETA in just a fraction of seconds.`,
    },
    {
      img: request.src,
      title: "Request or Instruction",
      desc: `User can add special instruction while boarding the cab.`,
    },
    {
      img: alert.src,
      title: "Alert Management",
      desc: `Shows the driver location, route taken, ETA in just a fraction of seconds.`,
    },
    {
      img: SOS.src,
      title: "In-built SOS Alert",
      desc: `User can add special instruction while boarding the cab.`,
    },
  ];
  const data1 = [
    {
      heading: "Visitor & Guest App",
      img:DA.src ,
      subHeading: `Users can view their booking details along with robust UI to make their ride effortlessly gratifying.`,
      arr: [
        {
          img: secure.src,
          title: "Secure Login",
          desc: "Twice a year we offer Bi-Annual Reviews to provide our clients with an overall view of the entire fleet.",
        },
        {
          img: booking.src,
          title: "Booking Management",
          desc: `Receive ride details, venue details, driver’s details, arrival time, vehicle number, location etc.`,
        },
        {
          img: realTime.src,
          title: "Real-time Updates",
          desc: `Shows the driver location, route taken, ETA in just a fraction of seconds.`,
        },
        {
          img: request.src,
          title: "Request or Instruction",
          desc: `User can add special instruction while boarding the cab.`,
        },
        {
          img: alert.src,
          title: "Alert Management",
          desc: `Timely alerts for important updates like vehicle change, venue change details etc.`,
        },
        {
          img: SOS.src,
          title: "In-built SOS Alert",
          desc: `Raise panic alarm during an emergency situation during the ride.`,
        },
      ],
    },
    {
      heading: "Driver App",
      img:DA.src ,
      subHeading: `Chauffeurs receive updates of scheduled rides from the dispatch to booking for the attendees.`,
      arr: [
        {
          img: secure.src,
          title: "Sign up",
          desc: `Enable drivers to fill in all the mandatory details about them, like license number, vehicle number, name, and vehicle model, and year.`,
        },
        {
          img: booking.src,
          title: "Dashboard",
          desc: `Shows all the features and updates all-inclusive with respect to the ride allotted. It includes every detail about the passenger and driver for easy transit.`,
        },
        {
          img: realTime.src,
          title: "Start/End Trip",
          desc: `This marks the beginning of the trip from the pick-up venue and end of the trip at the destination.`,
        },
        {
          img: request.src,
          title: "Real-time Requests",
          desc: `Show the booking details to the driver, such as pick-up/drop-off venue, user contact, timing of their duty.`,
        },
        {
          img: request.src,
          title: "Call Masking",
          desc: `Protects the contact details of the VIPs by masking their contact numbers.`,
        },
        {
          img: SOS.src,
          title: "Navigation",
          desc: `Enables the driver to see the shortest route to reach the destination, bypassing signals, traffic, and bad roads.`,
        },
        {
          img: alert.src,
          title: "Trip Details",
          desc: `Entire log of the trip can be accessed by the driver, for proper navigation, departure time to reach destination, and other requests by the users.`,
        },
        {
          img: alert.src,
          title: "Emergency Alert",
          desc: `Allows driver to call for emergency in case any eleventh-hour issues.`,
        },
      ],
    },
    {
      heading: "Administrative Panel",
      img:AP.src ,
      subHeading: `Single point contact to manage transportation for any event.`,
      arr: [
        {
          img: secure.src,
          title: "Dashboard",
          desc: "Shows all the important KPIs and features after logging into the account.",
        },
        {
          img: booking.src,
          title: "Driver Management",
          desc: `Organize the trip for the guests, and send notification on driver app and user app about the pick-up and drop details`,
        },
        {
          img: realTime.src,
          title: "Passenger Management",
          desc: `View important details of the attendees and track any last minute changes.`,
        },
        {
          img: request.src,
          title: "Trip Details",
          desc: `Log the details of every trip that is carried out along with its first pick-up and last drop-off for the event.`,
        },
      ],
    },
    {
      heading: "Dispatch Panel",
      subHeading: `A well-engineered panel for scheduling the ride, updating modified request, assigning chauffeurs for attendees, tracking cab location, and updating the ride details after the completion of each trip.`,
      arr: [
        {
          img: secure.src,
          title: "Request Confirmation",
          desc: `Allot driver for each attendee with online booking confirmation and other related details.`,
        },
        {
          img: realTime.src,
          title: "Driver Tracking",
          desc: `Monitor and view real-time driver readiness and his live location.`,
        },
        {
          img: booking.src,
          title: "Trip Tracking",
          desc: `Displays entire trip details in real-time on a map along with managing emergency situations efficiently.`,
        },

        {
          img: request.src,
          title: "Feedback Mechanism",
          desc: `Reviews and user experience management.`,
        },
      ],
      img:AP.src ,
     },
  ];
  return (
    <>
      <div className="w-full">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,

            dynamicBullets: true,
          }}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {data1.map((item, i) => {
            const { heading, subHeading, arr,img } = item;
            return (
              <SwiperSlide key={i} className="h-fit">
                <div className="h-fit">
                  <div className=" text-center w-[720px] mx-auto h-fit">
                    <h2 className="text-[36px] font-bold text-[#000088]">
                      {heading}
                    </h2>
                    <p className="mt-2 text-[#333] text-[20px]">{subHeading}</p>
                  </div>
                  <div className="mt-10 grid grid-cols-3 gap-5 w-full">
                    <div className="grid grid-cols-2 gap-2 col-span-2 ">
                      {arr?.map((item, i) => {
                        return (
                          <div key={i} className="p-2 w-5/6">
                            <img src={item.img} alt="" />
                            <h3 className="text-[#000088] font-semibold text-[20px] mt-2 mb-1">
                              {item.title}
                            </h3>
                            <p className="text-[#333333] text-[14px]">
                              {item.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-start col-span-1">
                      <img src={img} alt="" />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}

          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </Swiper>
      </div>
      {/* <div>
        <div className=" text-center w-[452px] mx-auto">
          <h2 className="text-[36px] font-bold text-[#000088]">Driver App</h2>
          <p className="mt-2 text-[#333] text-[20px]">
            Chauffeurs receive updates of scheduled rides from the dispatch to
            booking for the attendees.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-5 w-full">
          <div className="grid grid-cols-2 gap-6 col-span-2 ">
            {data.map((item, i) => {
              return (
                <div key={i} className="p-2 w-5/6">
                  <img src={item.img} alt="" />
                  <h3 className="text-[#000088] font-semibold text-[20px] mt-2 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[#333333] text-[14px]">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="flex items-en col-span-1">
            <img src={DA.src} alt="" />
          </div>
        </div>
      </div> */}
    </>
  );
};

export default DriverApp;
