import React from "react";

const DateTimeTextComp = ({ label, val }) => {
  return (
    <div className="text-[14px] text-[#808080] font-semibold">
      {label}: <span className="text-[#2E2E2E]">{val}</span>
    </div>
  );
};

export default DateTimeTextComp;
