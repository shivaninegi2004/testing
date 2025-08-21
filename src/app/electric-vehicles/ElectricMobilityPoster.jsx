import React from 'react'
import ElectricMobilityImg from "@/assets/image/EV/ElectricMobilityPoster.svg"

const ElectricMobilityPoster = () => {
  return (
    <div className="pt-16">
      <div className="relative w-full   ">
        <img
          src={ElectricMobilityImg.src}
          alt="ElectricMobilityPoster"
          className="rounded-[12px] object-cover"
        />
        <div className="w-full h-full pl-8 pr-6 flex items-center absolute top-[0rem] ">
            <div className='w-[70%] flex flex-col gap-3'>
                <h2 className="text-[32px] text-[#FFFFFF] font-bold leading-[44px]">
                    Driving towards <span className='bg-white text-[#000088] rounded-[12px] px-1 py-1'>Electric Mobility</span> targets that is sustainable and
                    inclusive.
                </h2>
                <div className='text-white text-[20px] font-normal py-2 px-3 bg-[#FFFFFF33] w-fit'>Interested to Know More!</div>
            </div>
          <div className="w-[30%] text-[32px] font-bold flex justify-end">
            <button className="bg-[#FFFFFF] text-[#000088] text-[20px] font-bold rounded-[12px] py-3 px-4">
              Contact Us Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElectricMobilityPoster