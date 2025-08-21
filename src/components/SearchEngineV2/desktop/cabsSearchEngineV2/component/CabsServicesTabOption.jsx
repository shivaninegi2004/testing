import CheckedRadioButtonImg from "@/assets/image/radio_button_checked_img.svg";
// import UncheckedRadioButtonImg from "../../../assets/image/radio_button_unchecked_img.svg";
import UncheckedRadioButtonImg from "@/assets/image/radio_button_unchecked_img.svg";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const CabsServicesTabOption = ({ item, onClick, selected }) => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;


  return (
    <>
      <button
        onClick={() => onClick(item)}
        className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
          selected?.to === item?.to
            ? isTravelAgent
              ? "ta_bg_color_v2  text-[#fff]"
              : "primary_gradient_color_v2 text-white"
            : "bg-white"
        } font-semibold  opacity-90 text-sm`}
        // className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
        //   selected?.to === item?.to
        //     ? "primary_gradient_color_v2 text-white"
        //     : "bg-white text-[#373737]"
        // } font-semibold  opacity-90 text-sm`}
      >
        <img
          src={
            selected?.to === item?.to
              ? CheckedRadioButtonImg.src
              : UncheckedRadioButtonImg.src
          }
          alt=""
        />
        <span>{item.text}</span>
      </button>
    </>
  );
};

export default CabsServicesTabOption;
