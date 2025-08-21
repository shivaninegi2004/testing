import React from "react";
import ChooseExtraImg from "../../assets/image/choose_extra_img.svg";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import Checkbox from "@mui/joy/Checkbox";
import { useDispatch, useSelector } from "react-redux";
import { addExtraSelected } from "@/lib/features/slices/reservationSlice";
import { baseUrl } from "@/baseUrl";
import { userTypeMap } from "@/utils/searchEngineMap";
import CurrencyConverter from "../currencyConveterComponents/CurrencyConverter";

const ChooseExtraCard = (props) => {
  const { item, isGlobal } = props;
  const { name, description, price, img } = item;
  const { selected, setSelected } = props;

  const { extrasSelected } = useSelector((store) => store.reservationReducer);
  const dispatch = useDispatch();
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const { selectedCurrency, multiplier, baseCurrency } = useSelector(
    (store) => store.currencyReducer
  );

  const toggleExtra = (item) => {
    if (isChecked(item._id)) {
      const unselected = extrasSelected.filter(
        (el, index) => el._id != item._id
      );
      dispatch(addExtraSelected([...unselected]));
    } else {

      dispatch(addExtraSelected([...extrasSelected, item]));
    }
  };

  const isChecked = (id) => {
    for (let i = 0; i < extrasSelected.length; i++) {
      if (extrasSelected[i]._id === id) {
        return true;
      }
    }
    return false;
  };

  return (
    <div className="flex flex-col items-start gap-4 w-full bg-white p-4 rounded-[8px] shadow-[0px_3px_30px_0px_#00000029]" >
      {/* <img src={ChooseExtraImg.src} alt="" /> */}
      {isGlobal ? (
        <>{/* <img src={img} alt="" /> */}</>
      ) : (
        <img
          src={
            `${baseUrl.baseUrl}/global/app/v1/aws/getImage/carimages/` +
            img +
            ".svg"
          }
          alt=""
        />
      )}
      {/* <img src={`${baseUrl.baseUrl}/global/app/v1/aws/getImage/carimages/`+img+".svg"} alt="" /> */}
      <div>
        <h4
          className={` ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "text-[#0092FF]"
              : "text-[#222222] "
          } text-[20px] font-semibold leading-[24px]`}
        >
          {/* Meet & Greet */}
          {name}
        </h4>
        <span className="text-[14px] text-[#7E7E7E] font-normal leading-[14px]">
          {/* Unlock the convineance of sharing the wheel with an additional driver. */}
          {description}
        </span>
      </div>
      <div className="flex gap-3 items-center w-full">
        <Checkbox
          checked={isChecked(item._id)}
          label=""
          // variant="solid"
          sx={{ fontFamily: "__Lato_f88387, __Lato_Fallback_f88387" }}
          onChange={() => toggleExtra(item)}
        />
        <span className="text-[#7D7D7D] text-[20px] font-medium leading-[18px]">
          {/* <CurrencyRupeeIcon /> */}
          <CurrencyConverter value={price?.daily} />
          {/* <span>{price?.daily}</span> */}
        </span>
      </div>
    </div>
  );
};

export default ChooseExtraCard;
