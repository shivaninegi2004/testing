import React from "react";

const FieldValue = ({
  valueText = "",
  placeholder = "",
  isError = false,
  ErrorMsg = "",
}) => {
  return (
    <input
      className={`text-[#373737]  border-none outline-none cursor-pointer text-base font-bold bg-transparent placeholder:text-[#686868] placeholder:font-normal placeholder:text-sm mb-[2px]`}
      value={valueText}
      placeholder={placeholder}
      readOnly
    />
  );
};

export default FieldValue;
