import React from "react";

const SearchCouponFieldGLobal = ({ codeName }) => {
  return (
    <div className="flex font-semibold rounded-[12px] border border-[#B9B9B9] justify-between items-center py-3 px-2 my-2">
      <div className="flex flex-col">
        <input
          type="text"
          placeholder="Enter offer code"
          // value={apply_coupon.length > 0 ? apply_coupon[0].codeName : ""}
          value={codeName}
          onChange={(e) => {}}
          className=" text-[#343434] placeholder:text-[#B6B6B6] focus:outline-none w-[80%] pl-2"
        />{" "}
        {/* SUCCESS APPLIED NSG */}
        <span></span>
        {/* FAIL ERRO NSG */}
        <span></span>
      </div>
      {/* <button className="text-[#7878FF] pr-2" onClick={() => {}}>
        Apply
      </button> */}
    </div>
  );
};

export default SearchCouponFieldGLobal;
