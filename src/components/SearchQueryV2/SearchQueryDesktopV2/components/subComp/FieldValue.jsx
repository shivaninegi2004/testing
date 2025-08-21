import React from "react";

const FieldValue = ({ valueText = "" }) => {
  return (
    <>
      <input
        type="text"
        value={valueText}
        readOnly
        className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent capitalize cursor-pointer focus:outline-none"
      />
    </>
  );
};

export default FieldValue;
