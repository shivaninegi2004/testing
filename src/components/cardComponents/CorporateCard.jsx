"use client";
import React, { useState } from "react";
const CorporateCard = ({ item, idx }) => {
  const [readMore, setReadMore] = useState(-1);
  const onReadMoreClick = (index) => {
    setReadMore(readMore == index ? -1 : index);
  };
  return (
    <div
      className={`w-[276px] ${
        readMore == idx ? "h-full" : "h-[312px]"
      }  bg-white rounded-[12px] overflow-hidden shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-start gap-3 p-4`}
    >
      <div>
        <img src={item.img} alt="our_services1" className="rounded-[12px]" />
      </div>
      <div className="px-4 pb-4">
        <h3 className="text-[16px] text-[#000088] font-bold">{item.title}</h3>
        <p className="w-full font-normal text-[14px] text-[#333333] leading-[18px] mt-3">
          {readMore == idx ? item.desc : item.desc?.substring(0, 60)}
        </p>
        <button
          className="text-[#7878FF] text-[14px] font-normal underline mt-1"
          onClick={() => onReadMoreClick(idx)}
        >
          {readMore == idx ? "Read Less" : "Read more"}
        </button>
      </div>
    </div>
  );
};

export default CorporateCard;
