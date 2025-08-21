import React from "react";
import PhoneInput from "react-phone-input-2";

const ContactField = ({
  label,
  type = "text",
  value = "",
  onChange = () => {},
  placeholder = "",
  readOnly = false,
  error = "",
}) => {
  const numberChangeHandler = (value, data) => {
    onChange({
      contactCodeVal: data?.dialCode,
      contactVal: value?.substring(data?.dialCode?.length),
    });
  };

  return (
    <>
      <div className="flex flex-col gap-1 w-full">
        <label className="text-[14px] font-medium text-[#222222] my-1">
          {label}
        </label>
        <PhoneInput
          name="number"
          required={true}
          country={"in"}
          countryCodeEditable={false}
          placeholder="Phone Number"
          inputStyle={{
            height: "48px",
            borderRadius: "12px",
            width: "100%",
          }}
          onChange={(value, data) => numberChangeHandler(value, data)}
          buttonStyle={{ borderRadius: "12px 0 0 12px" }}
        />

        {error && (
          <span className="text-[#f54545] text-[12px] font-normal">
            {error}
          </span>
        )}
      </div>
    </>
  );
};

export default ContactField;
