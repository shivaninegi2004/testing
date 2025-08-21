import React from 'react'
import advantage1 from "@/assets/image/EV/advantage1.svg"
import advantage2 from "@/assets/image/EV/advantage2.svg"
import { SiTicktick } from "react-icons/si";

const AdvantageSection = () => {
  return (
    <div className="w-full bg-white py-16 px-20">
      <h2 className="text-[#000088] text-[40px] pb-4 font-semibold">Advantages</h2>
      <div className=" grid grid-cols-2 ">
        <img
          src={advantage1.src}
          alt="advantage1"
          className="w-full object-cover rounded-[12px]"
        />
        <img
          src={advantage2.src}
          alt="advantage2"
          className="w-full object-cover rounded-[12px]"
        />
      </div>
      <div className='pr-12 flex flex-col gap-3'>
        <p className='text-[22px] text-[#787878] font-semibold leading-[28px] flex gap-4'><SiTicktick className='pt-1 size-[30px] text-[#6FB206]'/> EV’s inherent engineering provides it with a competitive advantage over ICEs leading to a superior performance over an EV’s Lifetime</p>
        <p className='text-[22px] text-[#787878] font-semibold leading-[28px] flex gap-4'><SiTicktick className='pt-1 size-[30px] text-[#6FB206]'/> Longer life, Safer & comfortable vehicle with  comparable operating costs !</p>
      </div>
    </div>
  );
}

export default AdvantageSection