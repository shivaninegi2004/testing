import { userTypeMap } from "@/utils/searchEngineMap";
import { useRouter } from "next/navigation";
import React from "react";
import { BiRadioCircleMarked } from "react-icons/bi";
import { IoMdRadioButtonOff, IoMdRadioButtonOn } from "react-icons/io";
import { useSelector } from "react-redux";

const CabsServicesTabOptionMobV2 = ({ item, selected, onClick = () => {} }) => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;

  const router = useRouter();
  return (
    <>
      <div className="grow">
        <div
          className={`flex gap-2 justify-center items-center py-[10px] px-1 rounded-[4px] cursor-pointer bg-white 
          ${
            selected?.to == item?.to
              ? isTravelAgent
                ? "text-[#0075FF]"
                : "text-[#3939FF]"
              : "text-[#555555]"
          } font-semibold  `}
          onClick={() => {
            router.push(item?.to);
            onClick(item);
          }}
        >
          <span
            className={`flex gap-1 items-center text-[12px] font-semibold tracking-[1px] text-center "border-x-[2px] border-[#ECECEC] pe-4"
            `}
          >
            {selected?.to == item?.to ? (
              <IoMdRadioButtonOn
                className={` "text-transparent"
                text-[16px]`}
              />
            ) : (
              <IoMdRadioButtonOff
                className={` "text-transparent"
                text-[16px]`}
              />
            )}

            {item?.text}
          </span>
        </div>
      </div>
    </>
  );
};

export default CabsServicesTabOptionMobV2;
