import React from "react";
import { IoWarningOutline } from "react-icons/io5";

const ErrorMessageToolTopMobile = ({ message = "", toolMsgCls = "" }) => {
  return (
    <>
      <div className={`${toolMsgCls} w-full relative`}>
        <div className="flex gap-3 px-2 py-2 bg-[#cc3333] rounded-[4px] relative z-50">
          <IoWarningOutline className="text-[#fff] text-[20px] font-bold" />
          <span className="text-[#fff] text-[14px]">{message}</span>
        </div>
        <div className="size-[16px] bg-[#cc3333] left-[24px] absolute top-[-8px] rotate-[45deg]"></div>
      </div>
    </>
  );
};

export default ErrorMessageToolTopMobile;
