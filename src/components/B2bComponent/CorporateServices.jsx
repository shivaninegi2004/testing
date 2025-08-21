import React from 'react'
import Link from 'next/link'

const CorporateServices = () => {

    const corporateArr = [
      {
        text: "Corporate Car Rental Services in Delhi NCR",
        slug: "corporate-car-rental-in-delhi-ncr"
      },
      {
        text: "Corporate Car Rental Services in Bangalore",
        slug: "corporate-car-rental-in-bangalore"
      },
      {
        text: "Corporate Car Rental Services in Hyderabad",
        slug: "corporate-car-rental-in-hyderabad"
      },
      {
        text: "Corporate Car Rental Services in Pune",
        slug: "corporate-car-rental-in-pune"
      },
      {
        text: "Corporate Car Rental Services in Mumbai",
        slug: "corporate-car-rental-in-mumbai"
      },
      {
        text: "Corporate Car Rental Services in Kolkata",
        slug: "corporate-car-rental-in-kolkata"
      },
      {
        text: "Corporate Car Rental Services in Chennai",
        slug: "corporate-car-rental-in-chennai"
      }
    ];

  return (
    <div className='py-[60px]'>
      <h2 className="font-semibold text-[32px] text-center text-[#000088] pb-8">
        Corporate Car Rental Service In India
      </h2>
      <div className='w-full flex flex-wrap'>
        {corporateArr.map((item, i) => {
            return (
              <div className="w-3/12 pe-4 mt-4" key={i}>
                <Link href={item.slug} key={i}>
                  <h4
                    key={i}
                    className="text-nowrap text-[#393939] text-[14px] font-bold leading-[16px]"
                  >
                    {item.text}
                  </h4>
                </Link>
              </div>
            );
        })}
      </div>
    </div>
  );
}

export default CorporateServices