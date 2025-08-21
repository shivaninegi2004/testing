import React from "react";

const TripInputFileld = ({
  label,
  type = "text",
  value = "",
  onChange = () => {},
  placeholder = "",
  readOnly = false,
  error = "",
  name = "",
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-[14px] font-medium text-[#222222] my-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className="text-[14px] cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
      />
      {error && (
        <span className="text-[#f54545] text-[12px] font-normal">{error}</span>
      )}
    </div>
  );
};

export default TripInputFileld;
