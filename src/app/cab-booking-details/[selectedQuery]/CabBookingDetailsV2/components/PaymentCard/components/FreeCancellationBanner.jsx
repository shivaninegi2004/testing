import React from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const FreeCancellationBanner = ({isTravelAgent}) => {
  return (
    <>
      <div
        className={`w-full ${
          isTravelAgent
            ? "bg-[#E1EFFF] text-[#535353]"
            : "bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD]  text-[#FFFFFF] "
        } text-[16px] font-medium py-5 flex items-center justify-center rounded-t-[12px]`}
      >
        {/* Free cancellation before 30 Apr 2024{" "} */}
        <span>Free cancellation before</span>{" "}
        <span className=" font-semibold inline-block ms-1"> ONE Hour</span>
        <ErrorOutlineIcon className="p-[3px] ml-2" />
      </div>
    </>
  );
};

export default FreeCancellationBanner;
