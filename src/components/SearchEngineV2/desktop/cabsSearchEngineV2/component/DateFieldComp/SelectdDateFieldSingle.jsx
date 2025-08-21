import { useRef, useState } from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";
import MySingleDatePicker from "./MySingleDatePicker";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const SelectdDateFieldSingle = ({
  startDate,
  onSelectDate = () => {},
  valueText,
  timeZone,
  fieldTitle,
  icon,
  disabled,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isFocusDateSinglePickerRef = useRef(null);

  const clickoutSideHandler = () => setIsOpen(false);

  useClickOutside(isFocusDateSinglePickerRef, clickoutSideHandler);

  const handlerDateChange = (dateValue) => {
    if (dateValue) {
      onSelectDate(dateValue);
    }
    clickoutSideHandler();
  };

  return (
    <div
      ref={isFocusDateSinglePickerRef}
      onClick={() => setIsOpen(!isOpen)}
      className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-6 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative"
    >
      <FieldTitle fieldTitle={fieldTitle} icon={icon} />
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
  );
};

export default SelectdDateFieldSingle;
