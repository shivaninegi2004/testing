import MySingleDatePickerMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/DateFieldCompMobV2/MySingleDatePickerMobV2";
import FieldTitleMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldValueMobV2";
import DateFiledBoxMobile from "@/mobile/components/SearchQueryMobile/DateFiledBoxMobile";
import React, { useState } from "react";
import { FaCalendarDays } from "react-icons/fa6";

const SingleDateFieldCompMobV2 = ({
  startDate,
  disabled,
  onSelectDate = () => {},
  fieldTitle = "Departure",
  timeZone,
  placeholder = "",
  valueText,
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handlerOpenModal = () => setIsOpenModal(true);
  const handlerCloseModal = () => setIsOpenModal(false);

  const onDateSelectHandler = (newDateValue) => {
    onSelectDate(newDateValue);
    handlerCloseModal();
  };

  return (
    <>
      <div
        className="grow py-3 px-4 border border-[#E9E9FF] rounded-[8px] overflow-hidden"
        onClick={handlerOpenModal}
      >
        <div className="flex justify-between items-center w-full">
          <div className="flex flex-col gap-2 w-full">
            <FieldTitleMobV2 fieldTitle={fieldTitle} />
            <FieldValueMobV2 valueText={valueText} placeholder={placeholder} />
          </div>

          <MySingleDatePickerMobV2
            isOpen={isOpenModal}
            startDate={startDate}
            disabled={disabled}
            closeHandler={handlerCloseModal}
            onClick={onDateSelectHandler}
          />
        </div>
      </div>
    </>
  );
};

export default SingleDateFieldCompMobV2;
