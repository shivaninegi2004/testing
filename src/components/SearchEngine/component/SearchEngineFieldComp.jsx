import { Tooltip } from "@mui/material";
import React, { memo } from "react";

const SearchInput = memo(
  ({ label = null, fieldValue = null, placeholder = null, errors = null }) => {
    return (
      <>
        <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
          {/* From */}
          {label}
        </span>
        <Tooltip title={fieldValue?.primary_text}>
          <input
            type="text"
            className="text-[28px] w-full bg-transparent focus:outline-none cursor-pointer text-[#373737] placeholder:text-[#373737] placeholder:font-extrabold  leading-[28px] font-bold"
            value={
              Object?.keys(fieldValue).length > 0
                ? fieldValue?.primary_text?.substring(0, 16) + "..."
                : ""
            }
            placeholder={placeholder}
            readOnly
          />
        </Tooltip>
        <span className="text-[14px] text-transparent leading-[16px] font-normal">
          Wti Pickup Hub
        </span>
        <p className="text-[14px] text-[#eb2d2d] absolute bottom-[8px]">
          {errors}
        </p>
      </>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export default SearchInput;
