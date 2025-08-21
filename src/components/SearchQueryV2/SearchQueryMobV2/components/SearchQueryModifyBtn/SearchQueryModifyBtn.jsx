import React from "react";

const SearchQueryModifyBtn = ({onClick}) => {
  return (
    <>
      <button
        // disabled={!isValidToGetInventroy()}
        className={`text-[#fff] text-[20px] py-4 rounded-[16px]  primary_gradient_color shadow-[0px_3px_12px_0px_#EE59014D] font-semibold`}
        onClick={onClick}
      >
        Search Modify
      </button>
    </>
  );
};

export default SearchQueryModifyBtn;
