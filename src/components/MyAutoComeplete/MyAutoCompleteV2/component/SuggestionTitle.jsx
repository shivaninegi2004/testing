import React from "react";

const SuggestionTitle = ({ title = "" }) => {
  return (
    <span className="text-[#706f6f] text-[14px] font-bold ps-3 pt-2 uppercase pb-1">
      {title}
    </span>
  );
};

export default SuggestionTitle;
