import Image from "next/image";
import React from "react";

const FieldTitle = ({ fieldTitle, icon }) => {
  return (
    <div className="flex items-center gap-2">
      <h4 className="text-[#373737] font-medium text-base">{fieldTitle}</h4>
      {icon && <Image src={icon} width={20} height={20} alt=""/>}
    </div>
  );
};

export default FieldTitle;
