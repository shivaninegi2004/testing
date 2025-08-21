import { useRef, useState } from "react";
// import FieldTitle from "../SubComp/FieldTitle";
// import FieldValue from "../SubComp/FieldValue";
// import MySingleDatePicker from "./MySingleDatePicker";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import FieldTitle from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/SubComp/FieldTitle";
import FieldValue from "@/components/SearchQueryV2/SearchQueryDesktopV2/components/subComp/FieldValue";
import MySingleDatePicker from "./MySingleDatePicker";

const SelectdDateFieldSingle = ({
  startDate,
  onSelectDate = () => {},
  valueText,
  timeZone,
  fieldTitle,
  icon,
  disabled,
  numberOfMonths=2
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
      className="flex flex-col border border-[#DCDCDC] rounded-lg py-2 px-2 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative"
    >
      <FieldTitle fieldTitle={fieldTitle} icon={icon} />
      <FieldValue valueText={valueText} />

      {isOpen && (
        <MySingleDatePicker
          disabled={disabled}
          startDate={startDate}
          onSelectDate={handlerDateChange}
          numberOfMonths={numberOfMonths}
        />
      )}
    </div>
  );
};

export default SelectdDateFieldSingle;
