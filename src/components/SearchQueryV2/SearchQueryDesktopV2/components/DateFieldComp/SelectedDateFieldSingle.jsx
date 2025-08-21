import MyAutoCompleteV2 from "@/components/MyAutoComeplete/MyAutoCompleteV2/MyAutoCompleteV2";
import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import MySingleDatePicker from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/DateFieldComp/MySingleDatePicker";

const SelectedDateFieldSingle = ({
  startDate,
  onSelectDate = () => {},
  valueText,
  timeZone,
  fieldTitle,
  icon,
  disabled,
}) => {
  const [isOpen, setIOpen] = useState(false);

  const openHandler = () => setIOpen(true);
  const closeHandler = () => setIOpen(false);

  const ref = useRef(null);

  useClickOutside(ref, closeHandler);

  const handlerDateChange = (dateValue) => {
    if (dateValue) {
      onSelectDate(dateValue);
    }
    closeHandler();
  };

  return (
    <>
      <div
        className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5 relative"
        onClick={() => {
          setIOpen(!isOpen);
        }}
        ref={ref}
      >
        <FieldType fieldTitle={fieldTitle} />
        <FieldValue valueText={valueText} />

        {isOpen && (
          <MySingleDatePicker
            disabled={disabled}
            startDate={startDate}
            timeZone={timeZone}
            onSelectDate={handlerDateChange}
          />
        )}
      </div>
    </>
  );
};

export default SelectedDateFieldSingle;
