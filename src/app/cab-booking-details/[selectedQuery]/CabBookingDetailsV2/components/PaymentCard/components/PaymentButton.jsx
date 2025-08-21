import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { CircularProgress } from "@mui/material";
import React from "react";

// isLoading={isLoading}
//       onClick={makePaymentForIndiaHandler}
const PaymentButton = ({
  isLoading,
  onClick = () => {},
  amountNeedToPay,
  isTravelAgent,
}) => {
  // let btnBgColor = isLoading ? "bg-[#eb700ccc]" : "bg-gradient-to-tr from-[#EB840C] to-[#EF5600]"

  let btnBgColor =  isTravelAgent ? "ta_bg_color_v2" : "bg-gradient-to-tr from-[#EB840C] to-[#EF5600]";
  return (
    <>
      <button
        disabled={isLoading}
        className={`${btnBgColor} rounded-[8px] tracking-[1px] flex text-[24px] font-normal items-center justify-center shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-2 w-full`}
        onClick={onClick}
      >
        Pay{" "}
        {isLoading && (
          <CircularProgress
            size={28}
            sx={{ marginLeft: 1, marginRight: 1, color: "white" }}
          />
        )}
        <span className="text-[24px] font-extrabold px-1">
          <CurrencyConverterRazer value={amountNeedToPay} />
        </span>{" "}
        Now
      </button>
    </>
  );
};

export default PaymentButton;
