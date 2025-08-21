import React from "react";

const FieldValueMobV2 = ({
  valueText = "",
  placeholder = "",
  isError = false,
  ErrorMsg = "",
}) => {
  return (
    <>
      <input
        type="text"
        className="text-[#333333] text-[14px] leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
        value={valueText}
        placeholder={placeholder}
        readOnly
      />
    </>
  );
};

export default FieldValueMobV2;
