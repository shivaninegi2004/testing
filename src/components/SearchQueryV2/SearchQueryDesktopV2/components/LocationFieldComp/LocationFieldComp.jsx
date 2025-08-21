import MyAutoCompleteV2 from "@/components/MyAutoComeplete/MyAutoCompleteV2/MyAutoCompleteV2";
import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const LocationFieldComp = ({
  valueText,
  fieldTitle,
  icon,
  setLocation,
  placeholder = "from",
  fieldType,
  isError = false,
  errorMessage = "",
}) => {
  const [isOpen, setIOpen] = useState(false);

  const openHandler = () => setIOpen(true);
  const closeHandler = () => setIOpen(false);

  const ref = useRef(null);

  useClickOutside(ref, closeHandler);

  const onSelectionLocationHandler = (value) => {
   

    closeHandler();
    setLocation(value);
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
        {/* ERROR MESSAGE DISPLAY */}
        {isError && (
          <span className="text-[#f24d4d] absolute bottom-1 text-[10px] font-medium">
            {errorMessage}
          </span>
        )}

        {isOpen && (
          <MyAutoCompleteV2
            placeholder={placeholder}
            fieldType={fieldType}
            onClick={onSelectionLocationHandler}
          />
        )}
      </div>
    </>
  );
};

export default LocationFieldComp;
