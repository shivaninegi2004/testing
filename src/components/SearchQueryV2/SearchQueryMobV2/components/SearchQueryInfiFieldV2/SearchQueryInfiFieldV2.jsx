import Image from "next/image";
import React from "react";

const SearchQueryInfiFieldV2 = ({ icon, textValue }) => {
  return (
    <div className="flex gap-2 items-center">
      <Image src={icon} alt="image" />
      <input
        type="text"
        className="px-2 text-[16px] text-[#333333] font-bold w-full border-b border-[EBEBEB] pb-[8px]"
        value={textValue}
        readOnly
      />
    </div>
  );
};

export default SearchQueryInfiFieldV2;
