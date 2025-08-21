import React from "react";
import { FaCircleCheck } from "react-icons/fa6";

const FreeCancellationTagV2 = () => {
  return (
    <div className="flex items-center gap-2 bg-[#D4FFC9] py-1 px-2 rounded-[4px] my-1">
      <FaCircleCheck className="text-[#21A000] text-[14px]" />
      <span className="text-[#21A000] text-[12px] font-normal leading-4">
        Free Cancellation
      </span>
    </div>
  );
};

export default FreeCancellationTagV2;
