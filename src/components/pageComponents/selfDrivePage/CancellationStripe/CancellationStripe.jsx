import React from "react";
import CancellationImg from "../../../../assets/image/cancellation_img.svg";
import { useParams } from "next/navigation";

const CancellationStripe = () => {
  const params = useParams();
  const {isGlobal} = JSON.parse(decodeURIComponent(params.searchQuery));


  return (
    <div className="w-full border-[3px] border-[#fff] rounded-[8px]">
      <div className="flex gap-2 w-full bg-[#FFF2DB] rounded-[8px]  p-3 ">
        <img src={CancellationImg.src} className="size-[40px]" alt="" />
        <div className="flex flex-col gap-[8px]">
          <h3 className="text-[#FF6200] text-[20px] leading-[20px] font-semibold">
            FREE Cancellation{" "}
          </h3>
          <p className="text-[14px] text-[#6D6D6D] leading-[20px] font-normal">
            {/* Book today, lock the price. You can cancel for free within the{" "}
            <span className="font-bold">19 September 2024</span> and get a full
            refund of the transfer. */}
            Book today and lock the price. Enjoy free cancellation with a full
            refund up to{" "}
            <span className="font-bold text-[#2b2b2b]">{isGlobal ? "24 Hours" : "1 Hour"} </span> before
            the scheduled start date and time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CancellationStripe;
