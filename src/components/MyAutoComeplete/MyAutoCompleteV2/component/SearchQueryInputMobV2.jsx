import React from "react";

const SearchQueryInputMobV2 = ({ query, setQuery, placeholder }) => {
  return (
    <>
      <div className="flex flex-col gap-1 py-3 px-4 border bg-[#fff] border-[#E9E9FF] rounded-[8px]">
        <span className="text-[#656565] text-[14px] font-bold leading-3">
          {/* From */}
          {placeholder}
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="text-[#585858] text-[16px] py-2 leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
          placeholder={`Enter ${placeholder} up location`}
          autoFocus={true}
        />
      </div>
    </>
  );
};

export default SearchQueryInputMobV2;
