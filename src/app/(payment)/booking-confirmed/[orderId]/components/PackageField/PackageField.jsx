import React from "react";

const PackageField = ({ packageText }) => {
  return (
    <div className="flex flex-col gap-2">
        <h3 className="text-[#7878FF] flex items-center text-[16px] font-semibold">Package</h3>
      <span>{packageText}</span>
    </div>
  );
};

export default PackageField;
