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
import bookRide from "@/assets/image/crtImages/bookRide.svg";
const CRTFeature = () => {
  const data = [
    {
      title: "Simple Login",
      subtitle: `Employee can register with their phone or email or use corporate login`,
    },
    {
      title: "Multiple Car Types",
      subtitle: `Offer multiple Car and Package types to your Employees to Choose.`,
    },
    {
      title: "Schedule Shifts",
      subtitle: `Employee can make a car booking in advance and stay updated`,
    },
    {
      title: "Adhoc Booking",
      subtitle: `For a secure & transparent trip, employees can verify the ride with the advance QR code or OTP based Check-in`,
    },
    {
      title: "Manage Bookings",
      subtitle: `Dedicated tab to manage all the upcoming bookings in one place.`,
    },
    {
      title: "Payments & Receipts",
      subtitle: `Pre decided contract uploaded with multiple options and proper ride receipts.`,
    },
    {
      title: "Tracking and Security",
      subtitle: `Employees cab track their car and share location with others for security`,
    },
    {
      title: "Transparent Pricing",
      subtitle: `Employees get transparent pricing with automated invoicing system.`,
    },
    {
      title: "Alert Management",
      subtitle: `Customized alerts can be triggered and followed for ensuring safety of employees & managing Compliances.`,
    },
  ];
  const data1 = [
    {
      heading: "Car Rental App Feature - User",
      img: bookRide.src,
      arr: [
        {
          title: "Simple Login",
          subtitle: `Employee can register with their phone or email or use corporate login`,
        },
        {
          title: "Multiple Car Types",
          subtitle: `Offer multiple Car and Package types to your Employees to Choose.`,
        },
        {
          title: "Schedule Shifts",
          subtitle: `Employee can make a car booking in advance and stay updated`,
        },
        {
          title: "Adhoc Booking",
          subtitle: `For a secure & transparent trip, employees can verify the ride with the advance QR code or OTP based Check-in`,
        },
        {
          title: "Manage Bookings",
          subtitle: `Dedicated tab to manage all the upcoming bookings in one place.`,
        },
        {
          title: "Payments & Receipts",
          subtitle: `Pre decided contract uploaded with multiple options and proper ride receipts.`,
        },
        {
          title: "Tracking and Security",
          subtitle: `Employees cab track their car and share location with others for security`,
        },
        {
          title: "Transparent Pricing",
          subtitle: `Employees get transparent pricing with automated invoicing system.`,
        },
        {
          title: "Alert Management",
          subtitle: `Customized alerts can be triggered and followed for ensuring safety of employees & managing Compliances.`,
        },
      ],
    },
    {
      heading: "Employee App Features",
      img: bookRide.src,
      arr: [
        {
          title: "Direction & Timing",
          subtitle:
            "This feature shows details like approved routes, timings, stops & much more for employees.",
        },
        {
          title: "Ride Check-In",
          subtitle:
            "For a secure & transparent trip, employees can verify the ride with the advanced QR code or OTP based check-in.",
        },
        {
          title: "SOS Button",
          subtitle:
            "During any unforeseen emergency, employees can raise the alarm for speedy assistance anytime.",
        },
        {
          title: "Real-Time Tracking",
          subtitle:
            "View & track assigned vehicle location on a map coupled with precise ETA information.",
        },
        {
          title: "Trip Details",
          subtitle:
            "Easily view trip details including driver profile, vehicle number, pick & drop points and others.",
        },
        {
          title: "Feedback & Review",
          subtitle:
            "After each trip, employees can rate their ride experience and also provide additional feedback for the same.",
        },
        {
          title: "Ad-Hoc Requests",
          subtitle:
            "The feature allows the app to cater to unplanned trip requests by employees anytime with ease.",
        },
        {
          title: "Notifications",
          subtitle:
            "Update employees on the upcoming trip with timely alerts via push notifications, SMS, and email.",
        },
        {
          title: "Help & Support",
          subtitle:
            "The feature allows employees to connect directly with the assigned 24*7 corporate transport help desk.",
        },
      ],
    },
    {
      heading: "Driver & Vendor App Features",
      img: bookRide.src,
      arr: [
        {
          title: "Upcoming Trips",
          subtitle:
            "This feature allows drivers to view all the upcoming assigned trips with details such as time of pickup, location, and others.",
        },
        {
          title: "Notifications",
          subtitle:
            "Drivers will receive real-time updates with regards to upcoming trips, trip modifications, and others.",
        },
        {
          title: "Vendor Payments",
          subtitle:
            "Manage multiple vendor & driver payments - also respective billing & invoices visible to the drivers & vendors.",
        },
        {
          title: "Pickup & Drop Details",
          subtitle:
            "Drivers can view the list of employee details as well as their pickup & drop location information. This also doubles up as a quasi-attendance register.",
        },
        {
          title: "SOS Button",
          subtitle:
            "Drivers can request for immediate assistance during the trip via this secured and robust feature.",
        },
        {
          title: "Customized Billing Module for respective vendors",
          subtitle: "",
        },
        {
          title: "Navigation",
          subtitle:
            "Drivers can pickup and drop the employees easily with seamless navigation available on the app.",
        },
        {
          title: "Help & Support",
          subtitle:
            "This feature allows drivers to connect with the concerned transportation help desk anytime.",
        },
        {
          title: "MIS & Reports for Penalties charged to Drivers & Vendors",
          subtitle: "",
        },
      ],
    },
    {
      heading: "Admin / Transportation Manager App Features",
      img: bookRide.src,
      arr: [
        {
          title: "Command Centre",
          subtitle:
            "The powerful admin panel helps transportation managers & admins to monitor and manage all employee transit activities with ease.",
        },
        {
          title: "Request Management",
          subtitle:
            "Transportation manager can view, monitor, & approve/reject employee transit requests.",
        },
        {
          title: "Employee Management",
          subtitle:
            "Maintain the employee database comprising details such as trip history, ratings, and other information.",
        },
        {
          title: "Multiple Vendor Management",
          subtitle:
            "Manage everything from booking to allocation to billing for multiple vendors.",
        },
        {
          title: "Compliance Management",
          subtitle:
            "Manage, add or remove all vehicle details such as vehicle type, number, color & driver compliance, documents, etc.",
        },
        {
          title: "Billing Management",
          subtitle:
            "Configure travel expenses, manage all trip costs (like driver and fuel), and much more via this feature.",
        },
        {
          title: "Alert Management & other Safety & Security features",
          subtitle:
            "Ensure safety and security for users, guests, and VIPs with advanced alert management.",
        },
        {
          title: "Driver Management",
          subtitle:
            "Transportation managers can view, monitor, and manage all the drivers in their fleet seamlessly.",
        },
        {
          title: "Reports & Analytics",
          subtitle:
            "A popular feature that provides useful statistics and data for better transportation operation insights.",
        },
      ],
    },
  ];
  return (
    <div className="">
      <div className="w-full">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          autoplay={300}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {data1.map((item, i) => {
            return (
              <SwiperSlide key={i} className="py-10">
                <div className="relative z-50">
                  <h2 className="absolute z-10 -top-6 left-12 text-white bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] w-fit px-5 py-[10px] text-[20px] rounded-[12px]">
                    {/* Car Rental App Feature - User */}
                    {item.heading}
                  </h2>
                  <div className="flex gap-5 justify-between w-[100%] bg-white rounded-[20px]">
                    <div className="w-full px-8 py-14 grid grid-cols-3 gap-4">
                      {item?.arr?.map((ele, i) => {
                        return (
                          <div key={i}>
                            <p className="flex items-center  gap-2">
                              <h3 className="text-[#000088] text-[20px] font-semibold">
                                {ele.title}
                              </h3>{" "}
                              <span className="bg-[#000088] h-[4px] w-[16px] rounded-[12px] block self-end"></span>
                            </p>
                            <p className="text-[14px] text-[#707070] mt-2">
                              {ele.subtitle}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    {/* app screen image */}
                    <div className="">
                      <img src={item.img} alt="" className="scale-110 pr-2" />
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
      {/* slider start */}
      {/* <div className="relative">
        <h2 className="absolute -top-6 left-12 text-white bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] w-fit px-5 py-[10px] text-[20px] rounded-[12px]">
          Car Rental App Feature - User
        </h2>
        <div className="flex gap-5 justify-between w-full bg-white rounded-[20px]">
          <div className="w-full px-8 py-14 grid grid-cols-3 gap-4">
            {data.map((item, i) => {
              return (
                <div key={i}>
                  <p className="flex items-center  gap-2">
                    <h3 className="text-[#000088] text-[20px] font-semibold">
                      {item.title}
                    </h3>{" "}
                    <span className="bg-[#000088] h-[4px] w-[16px] rounded-[12px] block self-end"></span>
                  </p>
                  <p className="text-[14px] text-[#707070] mt-2">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
         
          <div>
            <img src={bookRide.src} alt="" className="scale-110 pr-2" />
          </div>
        </div>
      </div> */}
      {/* slider end  */}
    </div>
  );
};

export default CRTFeature;
