import React from "react";
import { GiPathDistance } from "react-icons/gi";

const TotalKmsText = ({ totalKmsTextVal }) => {
  return (
    <div className="flex gap-2 items-center my-2">
      <GiPathDistance className="font-extrabold" /> {totalKmsTextVal}
    </div>
  );
};

export default TotalKmsText;
