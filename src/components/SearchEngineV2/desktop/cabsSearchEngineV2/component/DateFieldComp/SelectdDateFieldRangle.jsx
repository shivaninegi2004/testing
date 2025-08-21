import React, { useRef, useState } from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";
import MyRangeDatePicker from "./MyRangeDatePicker";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const SelectdDateFieldRange = ({
  ref,
  startDate,
  valueText,
  timeZone,
  dateType,
  fieldTitle,
  icon,
  disabled,
  range,
  onSelectDate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isFocusDateSinglePickerRef = useRef(null);

  const closeHandler = () => setIsOpen(false);
  const openHandler = () => setIsOpen(true);

  useClickOutside(isFocusDateSinglePickerRef, closeHandler);

  const handlerDateChange = (dateValue) => {
    onSelectDate(dateValue);
  };

  return (
    <>
      <div
        ref={isFocusDateSinglePickerRef}
        onClick={(e) => {
         
          setIsOpen(!isOpen);
        }}
        className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-6 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative"
      >
        <FieldTitle fieldTitle={fieldTitle} icon={icon} />
        <FieldValue valueText={valueText} />

        {isOpen && (
          <MyRangeDatePicker
            title={fieldTitle}
            animate={true}
            disabled={disabled}
            range={range}
            timeZone={timeZone}
            handlerClose={closeHandler}
            dateType={dateType}
            onSelectDate={handlerDateChange}
          />
        )}
      </div>
    </>
  );
};

export default SelectdDateFieldRange;
