import React from "react";

const DateText = ({ icon, dateTextVal }) => {
  return (
    <div className="flex items-center gap-2 my-2">
      {icon}
      <span>{`${dateTextVal}`}</span>
    </div>
  );
};

export default DateText;
