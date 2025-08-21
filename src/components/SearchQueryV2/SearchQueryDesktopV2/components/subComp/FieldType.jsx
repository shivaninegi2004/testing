import React from "react";

const FieldType = ({ fieldTitle = "" }) => {
  return (
    <div className=" mb-[6px]">
      <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
        {fieldTitle}
      </span>
    </div>
  );
};

export default FieldType;
