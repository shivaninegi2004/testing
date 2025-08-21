import React from "react";

const BookNowBtn = ({ onClick = () => {} ,isTravelAgent }) => {
  return (
    <button
      className={`${isTravelAgent ? "ta_bg_color_v2" :  "primary_gradient_color"} py-3 px-4 rounded-[12px] text-white font-medium text-[14px] w-full`}
      onClick={onClick}
    >
      Book Now
    </button>
  );
};

export default BookNowBtn;
