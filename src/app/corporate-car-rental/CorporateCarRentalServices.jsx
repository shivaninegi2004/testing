import React from 'react'
import service1 from "@/assets/image/corporate-car-rental/service1.svg"
import service2 from "@/assets/image/corporate-car-rental/service2.svg"
import serving from "@/assets/image/corporate-car-rental/serving.svg"
import presence from "@/assets/image/corporate-car-rental/presence.svg"

const CorporateCarRentalServices = ({servicesTitle, servicesContent1, servicesContent2}) => {
  return (
    <div className="flex py-[60px] gap-6" name="section2">
          <div name="left" className="flex flex-col gap-6">
            <h2 className="text-[28px] font-semibold text-[#000088]">
              {servicesTitle}
            </h2>
            <p className="text-[16px] text-[#333333] font-normal">
              {servicesContent1}
            </p>
            <p className="text-[16px] text-[#333333] font-normal">
              {servicesContent2}
            </p>
            <div className="flex gap-6">
              <div className="bg-[#EAFFEC] flex gap-2 px-4 py-2 rounded-[8px]">
                <img src={serving.src} alt="" />
                <span className="font-normal text-[20px]">
                  Serving <span className="font-black">500+</span> Clients
                </span>
              </div>
              <div className="bg-[#FFFEE9] flex gap-2 px-4 py-2 rounded-[8px]">
                <img src={presence.src} alt="" />
                <span className="font-normal text-[20px]">
                  Present in <span className="font-black">200+</span> Cities
                </span>
              </div>
            </div>
          </div>
          <div name="right" className="flex gap-8">
            <div className="w-[276px] h-[322px] bg-white rounded-[12px] shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-center gap-4">
              <img src={service1.src} alt="service1" className="p-4" />
              <h4 className="text-[20px] text-[#000088] font-normal text-center">
                Luxury Car Hire for VIPs, Guests & Senior Personnel
              </h4>
            </div>
            <div className="w-[276px] h-[322px] bg-white rounded-[12px] shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-center gap-4">
              <img src={service2.src} alt="service1" className="p-4" />
              <h4 className="text-[20px] text-[#000088] font-normal text-center">
                Presence at major Airport Counters
              </h4>
            </div>
          </div>
        </div>
  )
}

export default CorporateCarRentalServices