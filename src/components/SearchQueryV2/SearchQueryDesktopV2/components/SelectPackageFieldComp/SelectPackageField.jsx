import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import HourlyRentalPackageList from "../subComp/HourlyRentalPackageList";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const SelectPackageField = ({
  list = [],
  onClick = () => {},
  fieldTitle = "",
  valueText = "",
  icon,
}) => {
  const [isOpen, setIOpen] = useState(false);
  const openHandler = () => setIOpen(true);
  const closeHandler = () => setIOpen(false);

  const ref = useRef(null);

  useClickOutside(ref, closeHandler);

  const onSelectPackageHandler = (value) => {
    onClick(value);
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
          <HourlyRentalPackageList
            list={list}
            onClick={onSelectPackageHandler}
          />
        )}
      </div>
    </>
  );
};

export default SelectPackageField;
