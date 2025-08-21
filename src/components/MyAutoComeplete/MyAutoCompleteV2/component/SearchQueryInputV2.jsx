import React, { useState } from "react";
import { IoSearchCircleOutline } from "react-icons/io5";

const SearchQueryInputV2 = ({
  placeholder = "",
  query = "",
  setQuery = () => {},
}) => {
  return (
    <>
      <div className="flex bg-white relative z-50 h-[44px] shadow-[0px_2px_3px_0px_#0000001A]  rounded-t-[4px]">
        <div className="w-[36px] flex justify-center items-center">
          <IoSearchCircleOutline className="text-[16px]" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          autoFocus={true}
          className="rounded-t-[4px] grow py-2 pe-2 text-[16px] font-medium text-[#4b4b4b] focus:outline-none  placeholder:text-[16px] placeholder:font-medium placeholder:text-[#6b6b6b]"
          placeholder={`${placeholder} ...`}
        />
      </div>
    </>
  );
};

export default SearchQueryInputV2;
