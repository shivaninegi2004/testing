import React, { useRef, useState } from "react";
import FieldTitleMobV2 from "../SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "../SubCompMob/FieldValueMobV2";
import HourlyRentalPackageList from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/SubComp/HourlyRentalPackageList";
import useClickOutside from "@/lib/hooks/useClickOutSide";

const SelectPackageFieldCompMobV2 = ({
  fieldTitle,
  valueText,
  placeholder,
  list = [],
  onClick
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const openHandler = () => setIsOpen(true);
  const closeHandler = () => setIsOpen(false);

  // const isFocusSelectPackageRef = useRef(null);
  // const clickoutSideHandler = () => setIsOpen(false);

  // useClickOutside(isFocusSelectPackageRef, clickoutSideHandler);

  const onSelectPackageHandler = (value) => {
    onClick(value);
    // clickoutSideHandler();
    closeHandler()
  };




  return (
    <>
      <div
        className="flex flex-col gap-1 py-2 px-2 border border-[#E9E9FF] rounded-[8px] w-full"
        onClick={openHandler}
      >
        <FieldTitleMobV2 fieldTitle={fieldTitle} />
        <FieldValueMobV2 valueText={valueText} placeholder={placeholder} />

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

export default SelectPackageFieldCompMobV2;
