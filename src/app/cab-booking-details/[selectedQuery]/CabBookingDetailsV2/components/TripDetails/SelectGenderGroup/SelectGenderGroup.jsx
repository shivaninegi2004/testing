import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React from "react";

const SelectGenderGroup = ({
  label,
  value,
  error = "",
  name = "",
  onChange,
}) => {
  return (
    <div className="flex flex-col justify-end">
      <label htmlFor="">{label}</label>
      <div className="flex justify-between items-center">
        <RadioGroup
          row
          aria-labelledby="demo-row-radio-buttons-group-label"
          name={name}
          onChange={onChange}
          value={value}
        >
          <FormControlLabel
            value="MALE"
            control={<Radio />}
            label="Male"
            sx={{
              fontFamily: "__Lato_f88387, __Lato_Fallback_f88387",
            }}
          />
          <FormControlLabel
            value="FEMALE"
            control={<Radio />}
            label="Female"
            sx={{
              fontFamily: "__Lato_f88387, __Lato_Fallback_f88387",
            }}
          />
          <FormControlLabel
            value="UNKNOWN"
            control={<Radio />}
            label="Others"
            sx={{
              fontFamily: "__Lato_f88387, __Lato_Fallback_f88387 !important",
            }}
          />
        </RadioGroup>
      </div>
      {error && (
        <span className="text-[#f54545] text-[12px] font-normal">{error}</span>
      )}
    </div>
  );
};

export default SelectGenderGroup;
