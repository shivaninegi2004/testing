import React from "react";

const OfficeCountryCard = (props) => {
  const { country, image, address, contact } = props;
  return (
    <div
      className=" flex gap-10  bg-white px-[43px] py-[38px] rounded-[12px]"
   
    >
      <div className="flex items-start">
        <img src={image} className="w-[128px] h-[128px] " alt="" />
      </div>
      <div className="flex flex-col justify-between gap-4">
        <p className="text-[#000000] text-[24px] font-semibold">{country}</p>
        <p className="border-b border-gray-300 "></p>

        <p className="text-[#616161]">{address}</p>
        <p className="text-[24px] text-[#7878FF] font-semibold">{contact}</p>
      </div>
    </div>
  );
};

export default OfficeCountryCard;
