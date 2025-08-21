import React, { useState } from "react";
import FieldTitleMobV2 from "../SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "../SubCompMob/FieldValueMobV2";
import MyRangeDatePickerMobV2 from "./MyRangeDatePickerMobV2";

const RangeDateFieldCompMobV2 = ({
  fieldTitle = "",
  disabled,
  timeZone,
  range,
  onSelectDate,
  valueText = "",
  icon = "",
  dateType
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handlerOpenModal = () => setIsOpenModal(true);
  const handlerCloseModal = () => setIsOpenModal(false);

  const onDateRangeSelection = (dateRangeValue) => {
    if (dateRangeValue?.from && dateRangeValue?.to) {
      onSelectDate(dateRangeValue);
    }
  };

  return (
    <>
      <div
        className="flex flex-col border border-[#DCDCDC] rounded-lg py-2 px-2 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden w-full"
        onClick={handlerOpenModal}
      >
        <FieldTitleMobV2 fieldTitle={fieldTitle} icon={icon} />
        {valueText && <FieldValueMobV2 valueText={valueText} />}
        <MyRangeDatePickerMobV2
          isOpen={isOpenModal}
          range={range}
          disabled={disabled}
          dateType ={dateType}
          closeOnBack={handlerCloseModal}
          onDateRangeSelection={onDateRangeSelection}
        />
      </div>
    </>
  );
};

export default RangeDateFieldCompMobV2;
