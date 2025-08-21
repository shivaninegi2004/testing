import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import TripTypeList from "../subComp/TripTypeList";

const tripTypesText = {
  0: "OutStation One Way",
  1: "OutStation Round Trip",
  2: "Airport Transfer",
  3: "Hourly Rental",
};

const SelectTripType = ({ fieldTitle = "", tripCode = null, onClick }) => {
  const [isOpen, setIOpen] = useState(false);

  const openHandler = () => setIOpen(true);
  const closeHandler = () => setIOpen(false);

  const ref = useRef(null);

  useClickOutside(ref, closeHandler);

  const onSelectTripType = (trypCodeVal) => {
    onClick(trypCodeVal);
    closeHandler();
  };

  const tripTypeStr = Object.values(tripTypesText)[tripCode] || "";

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
        {/* <FieldValue valueText={Object.values[tripTypesText][tripCode]} /> */}
        <FieldValue valueText={tripTypeStr} />

        {isOpen && <TripTypeList onClick={onSelectTripType} />}
      </div>
    </>
  );
};

export default SelectTripType;
