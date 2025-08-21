import TimeSlabList from "@/components/SearchEngineV2/desktop/cabsSearchEngineV2/component/SubComp/TimeSlabList";
import FieldTitleMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldTitleMobV2";
import FieldValueMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SubCompMob/FieldValueMobV2";
import React from "react";
import { MdAccessTime } from "react-icons/md";

const TimePickerComp = ({
  fieldTitle = "",
  valueText = "",
  icon,
  timeSlabsList = [],
  onClick = () => {},
}) => {
  return (
    <div className="relative grow items-center py-3 px-4 border border-[#E9E9FF] rounded-[8px] overflow-hidden">
      <div className="flex justify-between items-center w-full">
        <div className="flex flex-col gap-2 w-full">
          <FieldTitleMobV2 fieldTitle={fieldTitle} />
          <FieldValueMobV2 valueText={valueText} />
        </div>

        <TimeSlabList timeSlabsList={timeSlabsList} onClick={onClick} />
      </div>
    </div>
  );
};

export default TimePickerComp;
