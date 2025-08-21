import { Checkbox } from "@mui/material";
import React from "react";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { useDispatch, useSelector } from "react-redux";
import { addExtraSelected } from "@/lib/features/slices/reservationSlice";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";

const ChooseExtraCardMobile = (props) => {
  const { item } = props;
  const { name, description, price, img } = item;
  const { selected, setSelected } = props;

  const { extrasSelected } = useSelector((store) => store.reservationReducer);
  const dispatch = useDispatch();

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
    <>
      <div className="flex flex-col items-start gap-4 w-full bg-white px-4">
        {/* <div>
          <h4 className="text-[#222222] text-[20px] font-semibold leading-[24px]">
    
            {name}
          </h4>
        </div> */}
        <div className="flex justify-between gap-1 items-center w-full py-4 border-[] border-b">
          <div className="flex items-center gap-1">
            <Checkbox
              checked={isChecked(item._id)}
              label=""
              // variant="solid"
              sx={{ fontFamily: "__Lato_f88387, __Lato_Fallback_f88387" }}
              onChange={() => toggleExtra(item)}
            />
            <h4 className="text-[#222222] text-[20px] font-semibold leading-[24px]">
              {/* Meet & Greet */}
              {name}
            </h4>
          </div>

          <span className="text-[#7D7D7D] text-[20px] font-medium leading-[18px]">
      
            <CurrencyConverter value={price?.daily} />
          </span>
        </div>
      </div>
    </>
  );
};

export default ChooseExtraCardMobile;
