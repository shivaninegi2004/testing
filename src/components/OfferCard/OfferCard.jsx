import React from "react";
import OfferImg from "../../assets/image/offer_img.svg";
import CalenderImg from "../../assets/image/calendar_img.svg";

const OfferCard = () => {
  return (
    <div className=" bg-white relative p-3 rounded-[16px] border border-[#E1E7EE] shadow-[0px_3px_12px_0px_#0000001F]">
      <span className="inline-block py-1 px-2 rounded-[30px] bg-[#0062F5] absolute top-0 left-3 z-50 text-[14px] text-[#fff]">
        50% Off
      </span>
      <div className="flex flex-col w-full">
        <div className="mb-4 relative w-full rounded-[12px] overflow-hidden">
          {/* <div className="bg-white opacity-70  h-full absolute skew-x-[-12deg] left-[-25px] rounded-xl">
                <div className="skew-x-[12] pl-[25px] pr-10">
                    Delhi to JNfjdbakgjdbkjasdbgjk
                </div>
            </div> */}

          <div className="offer_card_gradient_color absolute top-0 left-[-44px] skew-x-[-24deg] h-full pl-16 pr-6 rounded-tr-[16px]">
            <div className="flex flex-col mt-4 h-full skew-x-[24deg]">
              <div className="flex flex-col my-2">
                <h3 className="text-[#FFFFFF] text-[20px] font-semibold">
                  Delhi to Jaipur
                </h3>
                <h4 className="bg-[#fff] text-[#000088] mt-2 font-medium text-[14px] py-1 px-2 rounded-tl-[6px] rounded-br-[8px]">
                  4 days Package
                </h4>
              </div>
              <div className="flex flex-col mb-3">
                <span className="text-[#fff] text-[16px] font-semibold">
                  <span className="text-[#C9C2FD] text-[12px] font-light line-through">
                    ₹20,000
                  </span>{" "}
                  Just at
                </span>
                <span className="text-[#fff] text-[16px] font-semibold">
                  ₹9,999
                </span>
              </div>
            </div>
          </div>
          <img src={OfferImg.src} className="w-full" alt="" />
        </div>
        <div className="flex flex-col justify-between w-full">
          <div className="flex items-start justify-between w-full">
            <div className="flex gap-2 items-center">
              <span className="contents text-[14px] text-[#7878FF] font-normal">
                <span className="block w-[6px] h-[6px] rounded-[50%] bg-[#7878FF]"></span>{" "}
                <span>Sedan</span>
              </span>
              <span className="contents text-[14px] text-[#7878FF] font-normal">
                <span className="block w-[6px] h-[6px] rounded-[50%] bg-[#7878FF]"></span>{" "}
                <span>4 days package</span>
              </span>
            </div>
            <span className="text-[#242424] text-[20px] font-semibold leading-[24px]">
              ₹19,999
            </span>
          </div>
          <div className="flex justify-between items-end">
            <div className="flex flex-col ">
              <span>Outstations Cabs From</span>
              <span className="text-[#717171] text-[16px] font-normal">
                <span className="font-bold">Delhi</span> to{" "}
                <span className="font-bold">Jaipur</span>
              </span>
              <span className="flex mt-2">
                <img src={CalenderImg.src} className="w-[16px]" alt="" />
                <span className="ms-2 text-[#46484D] text-[14px] font-normal">Valid till 18th Jul&apos;24</span>
              </span>
            </div>
            <button className="primary_gradient_color py-2 px-4 rounded-[12px] text-[#FFFFFF] text-[16px]">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
