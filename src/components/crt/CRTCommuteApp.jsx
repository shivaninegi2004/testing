import React from "react";
import AppStore from "@/assets/image/B2bImages/AppStore.svg";
import GooglePlay from "@/assets/image/B2bImages/GooglePlay.svg";
import liveTrack from "@/assets/image/crtImages/liveTrack.svg";
import Link from "next/link";
import adminApp from "@/assets/image/iconsImage/adminApp.svg";
import driverApp from "@/assets/image/iconsImage/driverApp.svg";
import userApp from "@/assets/image/iconsImage/userApp.svg";
import Clock from "@/assets/image/mobilitySolution/Clock.svg";
import Mechanism from "@/assets/image/mobilitySolution/mechanism.svg";
import App from "@/assets/image/mobilitySolution/app.svg";
import Custom from "@/assets/image/mobilitySolution/custom.svg";

const CRTCommuteApp = () => {
  const data = [
    {
      title: "1- Manage Multiple Vendors & Drivers",
      description: `Built-in Google Maps Navigation Feature I Transparent Trip Counts I Manage Payments I Customized Billing Module for respective vendors I MIS & Reports I SLA Management & Penalties`,
    },
    {
      title: "2- Centralized Command Center",
      description: `Built-in Google Maps Navigation Feature I Transparent Trip Counts I Manage Payments I Customized Billing Module for respective vendors I MIS & Reports I SLA Management & Penalties`,
    },
    {
      title: "3 - Convenient Workplace Commute Services",
      description: `Built-in Google Maps Navigation Feature I Transparent Trip Counts I Manage Payments I Customized Billing Module for respective vendors I MIS & Reports I SLA Management & Penalties`,
    },
  ];
  const arr = [
    {
      title: "Time and Cost Efficient",
      img: Clock.src,
    },
    {
      title: "Robust Booking Mechanism",
      img: Mechanism.src,
    },
    {
      title: "Trinity of Apps",
      img: App.src,
    },
    {
      title: "Custom made Solution",
      img: Custom.src,
    },
  ];
  return (
    <div className="py-[60px] rounded-[12px] w-full">
      <div className="flex items-center gap-10">
        <div className="w-[60%] flex flex-col gap-8">
          <div className="flex items-center gap-0">
            <h2 className="text-[24px] text-[#fff] font-semibold bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-l-[16px] w-fit clipTrap1  pl-[12px] pr-[26px] py-[16px]">
              An App & Web based Solution
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-[36px] text-[#285AD5] font-semibold">
              Corporate Car Rental Solution
            </h2>
            <p className="font-semibold text-[#333]">
              Complete automation for your Spot Rental Service - An endeavor to
              use experience and technology to transform the car rental
              operations and help build the services as per your business
              requirements.
            </p>
            <p className="text-[16px] font-semibold flex items-center gap-5">
              <button className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] px-4 py-3 rounded-[12px] text-[#fff]">
                Schedule A Demo
              </button>
            </p>

            <div
              className="flex flex-col gap-3 bg-white p-5 rounded-[16px] w-fit"
              style={{
                boxShadow: "rgba(100, 100, 111, 0.1) 0px 7px 29px 0px",
              }}
            >
              <div className="text-[#000088] text-[20px] flex gap-5">
                <h4 className="flex gap-2 items-center">
                  <span className="bg-[#f5f5f5] p-2 rounded-[12px]">
                    <img src={driverApp.src} alt="" />
                  </span>
                  <span>Driver App</span>
                </h4>
                <span className="text-[#e6e6e6]">|</span>
                <h4 className="flex gap-2 items-center">
                  <span className="bg-[#f5f5f5] p-2 rounded-[12px]">
                    <img src={userApp.src} alt="" />
                  </span>
                  <span>User App</span>
                </h4>
                <span className="text-[#e6e6e6]">|</span>
                <h4 className="flex gap-2 items-center">
                  <span className="bg-[#f5f5f5] p-2 rounded-[12px]">
                    <img src={adminApp.src} alt="" />
                  </span>
                  <span>Admin App</span>
                </h4>
              </div>

              <p></p>
              <p className="flex items-center gap-5">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.etsemployee&hl=en_IN&pli=1"
                  rel="noopener noreferrer"
                >
                  <img
                    src={GooglePlay.src}
                    alt=""
                    className="w-[180px] h-[52px]"
                  />
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/commutr-aaveg/id1480822936"
                  rel="noopener noreferrer"
                >
                  <img
                    src={AppStore.src}
                    alt=""
                    className="w-[180px] h-[52px]"
                  />
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="w-[40%]">
          <img src={liveTrack.src} alt="" className="object-fit" />
        </div>
      </div>
      <div className="bg-[#F5F5FD] rounded-[12px] p-8 border border-[#E1E1FF] mt-10">
        <div className="grid grid-cols-3 gap-5">
          {data.map((item, i) => {
            return (
              <div key={i}>
                <h3 className="text-[#7878FF] text-[18px] font-bold">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#333] mt-3">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-4 gap-5 bg-white items-center justify-center px-6 py-4 mt-8 rounded-[12px] border border-[#e1e1ff]">
          {arr.map((item, i) => {
            return (
              <div key={i} className="flex items-center gap-3">
                <img
                  src={item.img}
                  alt=""
                  className="bg-[#f5f5fd] p-2 rounded-[8px]"
                />

                <p className="text-[#7878FF] text-[20px]">{item.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CRTCommuteApp;
