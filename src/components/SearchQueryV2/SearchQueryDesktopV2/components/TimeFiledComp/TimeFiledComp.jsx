import React, { useRef, useState } from "react";
import FieldType from "../subComp/FieldType";
import FieldValue from "../subComp/FieldValue";
import TimeSlabList from "../subComp/TimeSlabList";

const TimeFiledComp = ({
  fieldTitle = "",
  valueText = "",
  icon,
  timeSlabsList = [],
  onClick = () => {},
}) => {
  const [isOpen, setIOpen] = useState(false);

  const openHandler = () => setIOpen(true);
  const closeHandler = () => setIOpen(false);

  return (
    <>
      <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5 relative overflow-hidden">
        <FieldType fieldTitle={fieldTitle} icon={icon} />
        {valueText && <FieldValue valueText={valueText} />}
        <TimeSlabList timeSlabsList={timeSlabsList} onClick={onClick} />
      </div>
    </>
  );
};

export default TimeFiledComp;
