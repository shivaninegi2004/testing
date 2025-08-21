import React, { useState } from "react";
import FieldTitleMobV2 from "../SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "../SubCompMob/FieldValueMobV2";
import MySingleDatePickerMobV2 from "./MySingleDatePickerMobV2";


const DateFieldCompMobV2 = ({
  fieldTitle = "",
  startDate,
  disabled,
  timeZone,
  onSelectDate,
  valueText = "",
  icon = "",
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handlerOpenModal = () => setIsOpenModal(true);
  const handlerCloseModal = () => setIsOpenModal(false);

  const onDateSelectHandler = (newDateValue) => {
    onSelectDate(newDateValue);
    handlerCloseModal();
  };



  return (
    <div
      className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-4 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden w-full"
      onClick={handlerOpenModal}
    >
      <FieldTitleMobV2 fieldTitle={fieldTitle} icon={icon} />
      {valueText && <FieldValueMobV2 valueText={valueText} />}

      <MySingleDatePickerMobV2
        isOpen={isOpenModal}
        startDate={startDate}
        disabled ={disabled}
        closeHandler={handlerCloseModal}
        onClick={onDateSelectHandler}
      />
    </div>
  );
};

export default DateFieldCompMobV2;
