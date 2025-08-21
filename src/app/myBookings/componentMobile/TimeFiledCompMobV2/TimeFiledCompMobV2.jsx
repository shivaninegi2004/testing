import React from "react";
import FieldTitleMobV2 from "../SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "../SubCompMob/FieldValueMobV2";
import TimeSlabList from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/SubComp/TimeSlabList";

const TimeFiledCompMobV2 = ({
  fieldTitle = "",
  valueText = "",
  icon,
  timeSlabsList = [],
  onClick = () => {},
}) => {
  return (
    <div className="flex flex-col border border-[#DCDCDC] rounded-lg py-2 px-2 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative overflow-hidden w-full">
      <FieldTitleMobV2 fieldTitle={fieldTitle} icon={icon} />
      {valueText && <FieldValueMobV2 valueText={valueText} />}
      <TimeSlabList timeSlabsList={timeSlabsList} onClick={onClick} />
    </div>
  );
};

export default TimeFiledCompMobV2;
