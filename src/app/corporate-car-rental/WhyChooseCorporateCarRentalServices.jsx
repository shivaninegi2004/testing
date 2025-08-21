import React from 'react'

import sectionThree_1 from "@/assets/image/corporate-car-rental/sectionThree_1.svg"
import sectionThree_2 from "@/assets/image/corporate-car-rental/sectionThree_2.svg"
import sectionThree_3 from "@/assets/image/corporate-car-rental/sectionThree_3.svg"
import sectionThree_4 from "@/assets/image/corporate-car-rental/sectionThree_4.svg"

const WhyChooseCorporateCarRentalServices = () => {
    
    const corporateData = [
        {
          title: "6000+ Cabs",
          description: `More than 6000 Cabs Pan India Range of Fleet present across the country servicing for 20+ years.`,
          img: sectionThree_1.src,
        },
        {
          title: "Customized Car Rental Solution for Corporates",
          description: `We offer Customized Solutions for our clients spot rental needs, for both Short term and Long term Car rentals.`,
          img: sectionThree_2.src,
        },
        {
          title: "Reliable, Flexible & Secure",
          description: `We have adopted a service strategy based on a tripod of flexibility, scalability and safety, supported by a unique process`,
          img: sectionThree_3.src,
        },
        {
          title: "Powered by Technology",
          description: `We have adopted a service strategy based on a tripod of flexibility, scalability and safety, supported by a unique process`,
          img: sectionThree_4.src,
        },
      ];

  return (
    
    <div className='pb-16'>
      <h2 className="text-center text-[32px] font-semibold text-[#000088]">
        Why Choose Corporate Car Rental Services with WTicabs?
      </h2>
      <div className="mt-8 flex gap-7 justify-center">
        {corporateData?.map((item, i) => (
          <div
            key={i}
            className="p-5 rounded-[16px] w-[276px] h-[334px] flex flex-col gap-5 items-center justify-center bg-white"
            style={{
              boxShadow:
                "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px",
            }}
          >
            <img src={item.img} alt="" className="h-[80px] w-[80px]" />
            <div className="flex flex-col gap-3">
              <h4 className="text-[20px] font-semibold text-[#000088] text-center">
                {item.title}
              </h4>

              <p className="text-[#787878] text-center">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WhyChooseCorporateCarRentalServices