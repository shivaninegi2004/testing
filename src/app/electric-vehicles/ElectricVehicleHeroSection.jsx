import React from 'react'
import Container from '@/components/Container/Container';
import Link from 'next/link';


const ElectricVehicleHeroSection = ({title, desc, bgBannerImage}) => {
  return (
    <div
      className="w-[100%] h-[532px] relative flex items-center justify-center py-[18px] bg-cover"
      style={bgBannerImage}
    >
      <Container>
        <div className="flex justify-center items-center h-full w-full my-20">
          <div className="text-white flex flex-col items-center justify-center">
            <h1 className=" rounded-[4px] w-fit text-[36px] font-black px-4 py-3">
              {title}
            </h1>
            <h2 className="w-[90%] px-6 py-3 flex items-center justify-center text-center rounded-[8px] text-[24px] font-normal mt-[10px] mb-[24px]">
              {desc}
            </h2>
            <button className="w-fit rounded-[12px] bg-gradient-to-tr from-[#EB840C] to-[#EF5600] text-white px-4 py-2 text-[24px] font-semibold">
              <Link href="/contact-us">Get Quote</Link>
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default ElectricVehicleHeroSection
