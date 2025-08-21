import Image from "next/image";
import FleetProImgCircle from "@/assets/image/fleet_pro_circle_img.svg";
import { useRouter } from "next/navigation";
import Link from "next/link";

const FleetProBtn = ({
  isScrolled,
  navBarDesignBasedOnCondition,
  isTravelAgent,
}) => {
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
    <button
      className={`rounded-[4px] hover:bg-[#f4f4f414] border ${borderColorBasedOnCond} ${bgcolorBasedOnCond} backdrop-blur-[8px]`}
    >
      <Link className="flex items-center gap-2 p-2" href="/fleet-pro">
        <Image src={FleetProImgCircle} alt="" />
        <div className="flex  flex-col items-center gap-2">
          {/* <span className="text-[8px] font-normal leading-3 text-white">
            Choose Currency
          </span> */}
          <span
            className={`flex items-center text-[12px] font-normal leading-[0px] ${textColorBasedOnCond}`}
          >
            FleetPro
          </span>
        </div>
      </Link>
    </button>
  );
};

export default FleetProBtn;
