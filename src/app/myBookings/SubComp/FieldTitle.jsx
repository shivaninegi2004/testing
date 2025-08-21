import Image from "next/image";
import React from "react";

const FieldTitle = ({ fieldTitle }) => {
  return (
    <div className="flex items-center">
      <h4 className="text-[#373737] font-medium text-base">{fieldTitle}</h4>
    </div>
  );
};

export default FieldTitle;
