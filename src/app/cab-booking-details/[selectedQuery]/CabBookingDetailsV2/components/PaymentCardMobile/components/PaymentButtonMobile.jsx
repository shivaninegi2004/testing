import CircularThinLoader from "@/components/Loader/Loader";
import React from "react";

const PaymentButtonMobile = ({ isLoading = false, onClick, isTravelAgent }) => {
  return (
    <>
      <button
        onClick={onClick}
        className={`${
          isTravelAgent ? "ta_bg_color_v2" : "primary_gradient_color"
        }  rounded-[8px] tracking-[1px] flex text-[20px] font-normal items-center justify-center shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 px-3  w-[120px]`}
      >
        {isLoading && <CircularThinLoader />}
        Pay Now
      </button>
    </>
  );
};

export default PaymentButtonMobile;
