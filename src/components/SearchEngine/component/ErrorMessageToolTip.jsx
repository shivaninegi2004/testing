import React from "react";
export const ErrorMessageToolTip = React.memo(({ message, toolMsgCls }) => {
  return (
    <div className={toolMsgCls}>
      <div className="px-2 py-2 bg-[#ea2626] rounded-[4px] relative z-50">
        <span className="text-[#fff] text-[14px]">{message}</span>
      </div>
      <div className="size-[16px] bg-[#ea2626] rotate-[45deg] absolute top-[-20%] left-[24px]"></div>
    </div>
  );
});

ErrorMessageToolTip.displayName = 'ErrorMessageToolTip';
