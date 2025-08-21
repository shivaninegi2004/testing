import Featurethumbicon from "@/assets/image/featurethumbicon.svg";
import { userTypeMap } from "@/utils/searchEngineMap";
import Image from "next/image";
import { FaThumbsUp } from "react-icons/fa6";
import { useSelector } from "react-redux";

const featureHighlightArr = [
  "Hassle-Free bookings",
  "Best Cab Offers",
  "24x7 Customer Support",
  "Free Cancellation",
];

const FeatureHighlight = () => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;

  return (
    <div className="flex justify-center items-center gap-3">
      {featureHighlightArr.map((item, index) => (
        <div className="flex gap-2 items-center justify-center" key={index}>
          {/* <Image src={Featurethumbicon} alt="" /> */}
          <button
            className={`${
              isTravelAgent ? "ta_bg_color_v2" : "primary_gradient_color_v2"
            } size-7 flex justify-center items-center p-1 rounded-[50%]`}
          >
            <span className="rounded-[50%] border-[1px] border-white p-[4px]">
              <FaThumbsUp className="text-[8px] text-white" />
            </span>
          </button>
          <span
            className={`text-base ${
              isTravelAgent ? "text-[#333333]" : "text-white"
            } `}
          >
            {item}
          </span>

          {featureHighlightArr.length - 1 != index && (
            <span
              className={`text-base${
                isTravelAgent ? "text-[#000000]" : "text-white"
              }`}
            >
              |
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default FeatureHighlight;
