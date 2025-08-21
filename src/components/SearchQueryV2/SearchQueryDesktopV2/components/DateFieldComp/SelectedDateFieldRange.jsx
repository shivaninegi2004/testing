import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import MyRangeDatePicker from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/DateFieldComp/MyRangeDatePicker";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const SelectedDateFieldRange = ({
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
  const ref = useRef(null);

  const closeHandler = () => setIsOpen(false);
  const openHandler = () => setIsOpen(true);

  useClickOutside(ref, closeHandler);

  const handlerDateChange = (dateValue) => {
    onSelectDate(dateValue);
  };

  return (
    <>
      <div
        className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5 relative"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        ref={ref}
      >
        <FieldType fieldTitle={fieldTitle} />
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

export default SelectedDateFieldRange;
