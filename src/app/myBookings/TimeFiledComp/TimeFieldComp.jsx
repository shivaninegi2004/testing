import React from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";
import TimeSlabList from "../SubComp/TimeSlabList";

const TimeFieldComp = ({
  fieldTitle = "",
  valueText = "",
  icon,
  timeSlabsList = [],
  onClick = () => {},
}) => {
  return (
    <div className="flex flex-col border grow-1 border-[#DCDCDC] rounded-lg py-1 px-2 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden">
      <FieldTitle fieldTitle={fieldTitle} icon={icon} />
      {valueText && <FieldValue valueText={valueText} />}
      <TimeSlabList timeSlabsList={timeSlabsList} onClick={onClick} />
    </div>
  );
};

export default TimeFieldComp;
