import React from "react";
import Star from "@/assets/image/B2bImages/Star.svg";
const CorporateTestimonialsCard = ({ item }) => {
  return (
    <div className=" rounded-[16px]">
      <div className=" relative">
        <p className="bg-[#fff] rounded-full h-[100px] w-[100px] overflow-hidden flex items-center justify-center absolute right-6 z-10 -top-[50px] shadow-xl">
          <img src={item?.img} alt="" />
        </p>
        <div className="bg-[#fff] p-8 flex flex-col gap-3 rounded-[16px] ">
          <h4 className="font-semibold">{item?.title}</h4>
          <p>
            <img src={Star.src} alt="" className="h-[16px]" />
          </p>
          <p className={`text-[14px] font-medium text-[#6B6B6B] line-clamp-3 `}>
            {item?.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CorporateTestimonialsCard;
