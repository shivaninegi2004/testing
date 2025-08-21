import React from 'react'
import CorporateCarRentalSolutionImg from "@/assets/image/corporate-car-rental/CorporateCarRentalSolutionImg.svg"
import GooglePlay from "@/assets/image/B2bImages/GooglePlay.svg"
import AppStore from "@/assets/image/B2bImages/AppStore.svg"

const CorporateCarRentalSolution = () => {
  return (
    <div className="py-[60px] relative">
      <img
        src={CorporateCarRentalSolutionImg.src}
        alt=""
        className="z-10 absolute rounded-[14px] bottom-[9%] left-0 w-[194px] h-[430px] shadow-[20px_12px_20px_0px_#0000881F]"
      />
      <div className="relative bg-white py-12 pr-8 pl-[22%] rounded-[12px] flex flex-col gap-6  border-e-[4px] border-b-[4px] border-[#7878FF]">
        <h2 className="text-[32px] font-semibold text-[#000088]">
          Corporate Car Rental Solution
        </h2>
        <p className="text-[#333333] font-normal text-[20px]">
          Complete automation for your Employee Transportation and Office
          Commute Service - An endeavor to use experience and technology to
          transform the staff transportation operations and help build the
          solutions as per your business requirements.
        </p>
        <button className="w-fit bg-gradient-to-tr from-[#EB840C] to-[#EF5600] px-4 py-3 font-semibold text-white rounded-[12px] flex items-center justify-center">
          Schedule Demo
        </button>
        <div className="flex gap-6 items-center justify-center self-end">
          <div className="font-normal text-[20px] text-[#9A9A9A]">
            Available On
          </div>
          <img src={GooglePlay.src} alt="" />
          <img src={AppStore.src} alt="" />
        </div>
      </div>
    </div>
  );
}

export default CorporateCarRentalSolution