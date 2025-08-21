import React from 'react'
import Support1 from "@/assets/image/EV/Support1.svg"
import Support2 from "@/assets/image/EV/Support2.svg"
import Support3 from "@/assets/image/EV/Support3.svg"
import Support4 from "@/assets/image/EV/Support4.svg"
import Support5 from "@/assets/image/EV/Support5.svg"
import bg_blur_layer from "@/assets/image/EV/bg_blur_layer.svg"
import Container from '@/components/Container/Container'

const SupportForCorporates = () => {
  return (
    <Container>
       <div className="grid grid-cols-3 gap-6 items-center justify-between">
      <div className="flex flex-col gap-2 w-[378px] h-[200px]">
        <h2 className="text-[#000088] text-[40px] font-normal leading-[52px]">
          <span className="text-[40px] font-bold">WTiCabs</span> - Support For
          Corporates
        </h2>
        <h3 className="text-[20px] font-semibold text-[#676767]">
          Focused Approached Towards{" "}
          <span className="font-extrabold text-[#00AD31]">Electric Vehicles</span>{" "}
          
        </h3>
      </div>
      <div className="relative w-[378px] h-[200px] rounded-[12px] shadow-[-10px_3px_20px_0px_#00008833] ">
        <img
          src={bg_blur_layer.src} alt=''
          className="z-10 absolute rounded-[12px] bottom-0 left-0"
        />
        <img
          src={Support1.src}
          alt="Support1"
          className="w-full h-full object-cover"
        />
        <h4 className="z-20 absolute px-3 left-4 bottom-4 font-semibold text-[16px] text-[#FFFFFF]">
          Commercial at par with ICE vehicles and facilation to client for
          charging station
        </h4>
      </div>
      <div className="relative w-[378px] h-[200px] rounded-[12px] shadow-[-10px_3px_20px_0px_#00008833] ">
        <img
          src={bg_blur_layer.src} alt=''
          className="z-10 absolute rounded-[12px] bottom-0 left-0"
        />
        <img
          src={Support2.src}
          alt="Support2"
          className="w-full h-full object-cover"
        />
        <h4 className="z-20 absolute px-3 left-4 bottom-4 font-semibold text-[16px] text-[#FFFFFF]">
          Cost effective solutions with no minimum commercial commitment.
        </h4>
      </div>
      <div className="relative w-[378px] h-[200px] rounded-[12px] shadow-[-10px_3px_20px_0px_#00008833] ">
        <img
          src={bg_blur_layer.src} alt=''
          className="z-10 absolute rounded-[12px] bottom-0 left-0"
        />
        <img
          src={Support3.src}
          alt="Support3"
          className="w-full h-full object-cover"
        />
        <h4 className="z-20 absolute px-3 left-4 bottom-4 font-semibold text-[16px] text-[#FFFFFF]">
          Integrated EV transportation solution with complete ownership for
          delivery
        </h4>
      </div>
      <div className="relative w-[378px] h-[200px] rounded-[12px] shadow-[-10px_3px_20px_0px_#00008833] ">
        <img
          src={bg_blur_layer.src} alt=''
          className="z-10 absolute rounded-[12px] bottom-0 left-0"
        />
        <img
          src={Support4.src}
          alt="Support4"
          className="w-full h-full object-cover"
        />
        <h4 className="z-20 absolute px-3 left-4 bottom-4 font-semibold text-[16px] text-[#FFFFFF]">
          Centralized command center - to monitor the fleet 24x7
        </h4>
      </div>
      <div className="relative w-[378px] h-[200px] rounded-[12px] shadow-[-10px_3px_20px_0px_#00008833] ">
        <img
          src={bg_blur_layer.src} alt=''
          className="z-10 absolute rounded-[12px] bottom-0 left-0"
        />
        <img
          src={Support5.src}
          alt="Support5"
          className="w-full h-full object-cover"
        />
        <h4 className="z-20 absolute px-3 left-4 bottom-4 font-semibold text-[16px] text-[#FFFFFF]">
          Dedicated and experienced team for timely delivery of project.
        </h4>
      </div>
    </div>
    </Container>
   
  );
}

export default SupportForCorporates