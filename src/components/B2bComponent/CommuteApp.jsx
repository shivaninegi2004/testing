import React from "react";
import AppStore from "@/assets/image/B2bImages/AppStore.svg";
import GooglePlay from "@/assets/image/B2bImages/GooglePlay.svg";
import PhoneVersion from "@/assets/image/B2bImages/phoneVersion.svg";
import Link from "next/link";
const CommuteApp = () => {
  return (
    <div className="py-[60px] rounded-[12px] w-full">
      <div className="flex items-center gap-10">
        <div className="w-[60%] flex flex-col gap-8">
          <div className="flex items-center gap-0">
            <h3 className="text-[24px] text-[#fff] font-semibold bg-gradient-to-r from-[#EB840C] to-[#EF5600] w-fit clipTrap1  pl-[20px] pr-[26px] py-[23px]">
              Download Our Commutr App
            </h3>
            <span className="h-[80px] w-[23px] inline-block bg-[#EF5600] opacity-60 clipTrap2 p-5">
              {" "}
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-[36px] text-[#285AD5] font-semibold">
              Complete Automation For Your Employee Transportation and Spot
              Rental Service
            </h2>
            <h4 className="text-[24px] font-semibold">
              Streamlined Efficiency, Seamless Operations
            </h4>
            <p className="text-[#6E6E6E] text-justify">
              Simplify your transportation management with our cutting-edge app
              designed to handle employee <br /> transportation and spot rental
              services effortlessly. From scheduling to tracking, we{"’"}ve got
              it all covered.
            </p>
            <p className="flex items-center gap-5">
            <Link href='https://play.google.com/store/apps/details?id=com.etsemployee&hl=en_IN&pli=1' rel="noopener noreferrer">
                <img
                  src={GooglePlay.src}
                  alt=""
                  className="w-[180px] h-[52px]"
                />
              </Link>
              <Link href='https://apps.apple.com/in/app/commutr-aaveg/id1480822936' rel="noopener noreferrer">
                <img src={AppStore.src} alt="" className="w-[180px] h-[52px]" />
              </Link>
            </p>
          </div>
        </div>
        <div className="w-[40%]">
          <img src={PhoneVersion.src} alt="" className="object-fit" />
        </div>
      </div>
    </div>
  );
};

export default CommuteApp;
