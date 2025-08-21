import React from "react";
import AppStore from "@/assets/image/B2bImages/AppStore.svg";
import GooglePlay from "@/assets/image/B2bImages/GooglePlay.svg";
import PhoneVersion from "@/assets/image/B2bImages/phoneVersion.svg";
import Link from "next/link";
const ETSCommuteApp = () => {
  return (
    <div className="py-[60px] rounded-[12px] w-full">
      <div className="flex items-center gap-10">
        <div className="w-[60%] flex flex-col gap-8">
          <div className="flex items-center gap-0">
            <h2 className="text-[24px] text-[#fff] font-semibold bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-l-[16px] w-fit clipTrap1  pl-[12px] pr-[26px] py-[16px]">
              Complete Automation for Your Employee Commute Services
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-[36px] text-[#285AD5] font-semibold">
              End to End People Corporate Transport Management Software
            </h2>
            <p className="text-[16px] font-semibold flex items-center gap-5">
              <button className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] px-4 py-3 rounded-[12px] text-[#fff]">
                Schedule A Demo
              </button>
              <Link href="/employee-transportation-technology"
                className="bg-white px-4 py-3 rounded-[12px] text-[#4B4B4B]"
                style={{
                  boxShadow: "rgba(100, 100, 111, 0.1) 0px 7px 29px 0px",
                }}
              >
                Click Here To Know More
              </Link>
            </p>

            <div
              className="flex flex-col gap-3 bg-white p-5 rounded-[16px] w-fit"
              style={{
                boxShadow: "rgba(100, 100, 111, 0.1) 0px 7px 29px 0px",
              }}
            >
              <div className="text-[#000088] text-[20px] flex gap-5">
                <h4 className="flex gap-2 items-center">
                  <span>1.</span>
                  <span>User App</span>
                </h4>
                |
                <h4 className="flex gap-2 items-center">
                  <span>2.</span>
                  <span>Driver App</span>
                </h4>
                |
                <h4 className="flex gap-2 items-center">
                  <span>3.</span>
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
          <img src={PhoneVersion.src} alt="" className="object-fit" />
        </div>
      </div>
    </div>
  );
};

export default ETSCommuteApp;
