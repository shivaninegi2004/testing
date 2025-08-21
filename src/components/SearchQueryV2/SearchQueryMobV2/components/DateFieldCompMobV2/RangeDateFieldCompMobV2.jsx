import MyRangeDatePickerMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/DateFieldCompMobV2/MyRangeDatePickerMobV2";
import FieldTitleMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldValueMobV2";
import React, { useState } from "react";

const RangeDateFieldCompMobV2 = ({
  fieldTitle = "",
  disabled,
  timeZone,
  range,
  onSelectDate,
  valueText = "",
  icon = "",
  dateType,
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
    <div className="grow">
      <div
        className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-4 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden w-full"
        onClick={handlerOpenModal}
      >
        <FieldTitleMobV2 fieldTitle={fieldTitle} icon={icon} />
        {valueText && <FieldValueMobV2 valueText={valueText} />}
        <MyRangeDatePickerMobV2
          isOpen={isOpenModal}
          range={range}
          disabled={disabled}
          dateType={dateType}
          closeOnBack={handlerCloseModal}
          onDateRangeSelection={onDateRangeSelection}
        />
      </div>
    </div>
  );
};

export default RangeDateFieldCompMobV2;
