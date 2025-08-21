import React, { useEffect, useRef, useState } from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import HourlyRentalPackageList from "../SubComp/HourlyRentalPackageList";

const SelectPackageField = ({
  list = [],
  onClick = () => {},
  fieldTitle = "",
  valueText = "",
  icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const isFocusSelectPackageRef = useRef(null);
  const clickoutSideHandler = () => setIsOpen(false);

  useClickOutside(isFocusSelectPackageRef, clickoutSideHandler);

  const onSelectPackageHandler = (value) => {
    onClick(value);
    clickoutSideHandler();
  };

  return (
    <div className="relative">
      <div
        ref={isFocusSelectPackageRef}
        className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-6 bg-transparent hover:bg-[#e9f1fe] cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FieldTitle fieldTitle={fieldTitle} icon={icon} />
        <FieldValue valueText={valueText} />
        {isOpen && (
          <HourlyRentalPackageList
            list={list}
            onClick={onSelectPackageHandler}
          />
        )}
      </div>
    </div>
  );
};

export default SelectPackageField;
