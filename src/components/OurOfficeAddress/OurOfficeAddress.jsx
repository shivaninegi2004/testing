import React from "react";
import IndiaFlag from "@/assets/image/IndiaFlag.svg";
import DubaiFlag from "@/assets/image/DubaiFlag.svg";
const CountryData = [
  {
    country: "India",
    image: IndiaFlag.src,
    address:
      "3rd Floor, D21, Corporate Park, Sector-21, Dwarka, New Delhi - 110077",
    contact: "011-45434500, 9250057902",
  },
  {
    country: "UAE",
    image: DubaiFlag.src,
    address: `Smark 9, Zabeel Business Center Building, 302-3 Dubai, UAE`,
    contact: "+971 04 4489295, +971 50 2641477",
  },
];
const OurOfficeAddress = () => {
  return (
    <div className="">
      <div>
        <h2 className="text-center text-[32px] text-[#000088] font-semibold">
          Our Office Address
        </h2>
      </div>
      <div className="grid grid-cols-2 max-lg:grid-cols-1 items-center gap-10 mt-10">
        <div className=" flex gap-5 bg-white px-[43px] py-[38px] rounded-[12px]">
          <div className="object-cover ">
            <p className="  h-[143px] w-[143px] ">
              <img
                src={IndiaFlag.src}
                className="aspect-square rounded-[50%] object-cover "
              />
            </p>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <h3 className="text-[#000000] text-[24px] font-semibold">India</h3>
            <p className="border-b-2 border-[#7878FF] "></p>

            <p className="text-[#616161]">
              3rd Floor, D21, Corporate Park, Sector-21,<br /> Dwarka, New Delhi -
              110077
            </p>
            <p className="text-[20px] text-[#7878FF] font-semibold">
              011-45434500, 9250057902
            </p>
          </div>
        </div>
        <div className=" flex gap-5 bg-white px-[43px] py-[38px] rounded-[12px]">
          <div className="object-cover ">
            <p className="  h-[143px] w-[143px] ">
              <img
                src={DubaiFlag.src}
                className="aspect-square rounded-[50%] object-cover "
              />
            </p>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <h3 className="text-[#000000] text-[24px] font-semibold">UAE</h3>
            <p className="border-b-2 border-[#7878FF] "></p>

            <p className="text-[#616161]">
              Smark 9, Zabeel Business Center Building,<br /> 302-3, AL Karama, Dubai, UAE
            </p>
            <p className="text-[20px] text-[#7878FF] font-semibold">
              +971 04 4489295, +971 50 2641477
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurOfficeAddress;

// <div
// className=" flex gap-10  bg-white px-[43px] py-[38px] rounded-[12px]"
// key={i}
// >
// <div className="flex items-start">
//   <img src={IndiaFlag.src} className="w-[128px] h-[128px] " />
// </div>
// <div className="flex flex-col justify-between gap-4">
//   <p className="text-[#000000] text-[24px] font-semibold">
//     India
//   </p>
//   <p className="border-b border-gray-300 "></p>

//   <p className="text-[#616161]">
//     3rd Floor, D21, Corporate Park, Sector-21, Dwarka, New Delhi -
//     110077
//   </p>
//   <p className="text-[24px] text-[#7878FF] font-semibold">
//     011-45434500, 9250057902
//   </p>
// </div>
// </div>
