import React, { useRef, useState } from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import MyAutoCompleteV2 from "@/components/MyAutoComeplete/MyAutoCompleteV2/MyAutoCompleteV2";

const LocationField = ({
  valueText,
  fieldTitle,
  icon,
  ref,
  setLocation,
  placeholder = "from",
  fieldType,
  isError = false,
  errorMessage = "",
  popularAirport = [],
  popularCities = [],
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isFocusAutoCompleteRef = useRef(null);

  // to close autocomplete handler
  const clickoutSideHandler = () => setIsOpen(false);

  useClickOutside(isFocusAutoCompleteRef, clickoutSideHandler);

  const onSelectionLocationHandler = (value) => {
    clickoutSideHandler();
    setLocation(value);
  };

  return (
    <div className="relative">
      <div
        ref={isFocusAutoCompleteRef}
        className={`flex flex-col border  rounded-lg py-4 px-6 bg-transparent hover:bg-[#e9f1fe] cursor-pointer ${
          isError ? "border-[#f24d4d]" : "border-[#DCDCDC]"
        } `}
        onClick={() => setIsOpen(!isOpen)}
      >
        <FieldTitle fieldTitle={fieldTitle} icon={icon} />
        <FieldValue valueText={valueText} placeholder={placeholder} />

        {/* ERROR MESSAGE DISPLAY */}
        {isError && (
          <span className="text-[#f24d4d] absolute bottom-1 text-[12px] font-bold">
            {errorMessage}
          </span>
        )}
        {isOpen && (
          <MyAutoCompleteV2
            placeholder={placeholder}
            fieldType={fieldType}
            onClick={onSelectionLocationHandler}
            popularAirport={popularAirport}
            popularCities={popularCities}
          />
        )}
      </div>
    </div>
  );
};

export default LocationField;
