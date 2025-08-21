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
    <div className="flex flex-col border border-[#DCDCDC] rounded-lg py-4 px-6 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden">
      <FieldTitle fieldTitle={fieldTitle} icon={icon} />
      {valueText && <FieldValue valueText={valueText} />}
      <TimeSlabList timeSlabsList={timeSlabsList} onClick={onClick} />
    </div>
  );
};

export default TimeFieldComp;
