import React from "react";
import FieldTitle from "../SubComp/FieldTitle";
import FieldValue from "../SubComp/FieldValue";

const ShowTripType = ({
  valueText,

  fieldTitle,
}) => {
  return (
    <div className="flex flex-col border grow-1 border-[#DCDCDC] rounded-lg py-1 px-2 bg-transparent hover:bg-[#e9f1fe] cursor-pointer relative">
      <FieldTitle fieldTitle={fieldTitle} />
      <FieldValue valueText={valueText} />
    </div>
  );
};

export default ShowTripType;
