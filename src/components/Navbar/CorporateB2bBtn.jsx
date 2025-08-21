import Image from "next/image";
import React, { useRef, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import WtiImgCircle from "@/assets/image/wit_img_circle.svg";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import { useRouter } from "next/navigation";

const CorporateB2bBtn = ({
  isScrolled,
  navBarDesignBasedOnCondition,
  isTravelAgent,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();

  const handlerClose = () => setIsOpen(false);
  const handlerOpen = () => setIsOpen(true);

  const ref = useRef(null);

  useClickOutside(ref, handlerClose);

  const navigateToB2b = () => {
    router.push("/workplace-commute");
  };

  const navigateToVendorRegistration = () => {
    router.push("/car-attachment");
  };

  const colorChangedBasedOnCondition =
    isScrolled || navBarDesignBasedOnCondition() || isTravelAgent;

  const bgcolorBasedOnCond = colorChangedBasedOnCondition
    ? "bg-[#EAEAEA21]"
    : "bg-[#FFFFFF21]";
  const borderColorBasedOnCond = colorChangedBasedOnCondition
    ? "border-[#26262621]"
    : "border-transparent";
  const textColorBasedOnCond = colorChangedBasedOnCondition
    ? "text-[##222222]"
    : "text-white";

  return (
    <>
      <button
        ref={ref}
        className={`flex gap-2 items-center p-2 rounded-[4px] hover:bg-[#f4f4f414] ${bgcolorBasedOnCond} border ${borderColorBasedOnCond} backdrop-blur-[8px] relative`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Image src={WtiImgCircle} alt="" />
        <div className="flex flex-col items-center gap-0">
          <span className="text-[8px] font-normal leading-3 text-white">
            {/* Choose Currency */}
          </span>
          <span
            className={`flex items-center text-[12px] font-normal leading-[0px] ${textColorBasedOnCond}`}
          >
            {/* Buzz Travel */}
            Corporate Mobility Solution
            <MdKeyboardArrowDown className="text-[16px]" />
          </span>
        </div>

        {isOpen && (
          <div className="flex flex-col bg-white rounded shadow absolute top-[112%] z-[99] py-4 px-2">
            <div
              className="flex py-1 w-full hover:bg-[#c9def3] rounded px-1"
              onClick={navigateToB2b}
            >
              <span className="text-[10px] text-[#000000] font-semibold text-left">
                B2B
              </span>
            </div>
            <div className="flex w-full rounded">
              <hr className="border-t w-full border-[#F3F3F3]" />
            </div>
            <div
              className="flex py-1 w-full hover:bg-[#c9def3] rounded px-1"
              onClick={navigateToVendorRegistration}
            >
              <span className="text-[10px] text-[#000000]  font-semibold whitespace-nowrap text-left">
                Vendor Registration
              </span>
            </div>
          </div>
        )}
      </button>
    </>
  );
};

export default CorporateB2bBtn;
