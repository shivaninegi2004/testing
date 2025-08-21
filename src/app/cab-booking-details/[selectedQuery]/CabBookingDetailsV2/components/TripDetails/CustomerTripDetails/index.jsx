import React, { useEffect, useState } from "react";
import TripInputFileld from "../TripInputFileld/TripInputFileld";
import SelectGenderGroup from "../SelectGenderGroup/SelectGenderGroup";
import ContactField from "../ContactField/ContactField";
import TermsAndCondition from "../TermsAndCondition/TermsAndCondition";
import { useDispatch, useSelector } from "react-redux";
import {
  addContactCode,
  addFieldOnChange,
  resetError,
} from "@/lib/features/slices/userFormSliceV2";
import VerifyGstNumberBtn from "../VerifyGstNumberBtn/VerifyGstNumberBtn";
import { Checkbox } from "@mui/material";
import useVerifyGstNumber from "../../../hooks/useVerifyGstNumber";
import useWindowDimession from "@/lib/hooks/useWindowDimession";

const CustomerTripDetails = ({
  sourceTitle,
  destinationTitle,
  isAirportType,
}) => {
  const { isDesktop } = useWindowDimession();
  const dispatch = useDispatch();
  const [isGstNumberFieldVisible, setIsGstNumberFieldVisible] = useState(false);

  const { gstNumberVal, gstErrorMsg, setGstNumberValHanderl } =
    useVerifyGstNumber({});

  const userReducerV2 = useSelector((store) => store.userReducerV2);

  const { userDetails, error } = userReducerV2 || {};
  const {
    name,
    gender,
    email,
    contact,
    remark,
    flightNumber,
    gstNumber,
    contactCode,
  } = userDetails || {};

  const {
    name: nameError,
    gender: genderError,
    email: emailError,
    contact: contactError,
    remark: remarkError,
    flightNumber: flightNumberError,
    gstNumber: gstNumberError,
  } = error || {};

  useEffect(() => {
    dispatch(addFieldOnChange({ name: "contact", value: "" }));
    dispatch(addContactCode(""));
    dispatch(resetError());
  }, []);

  // TEXT FIELD
  const onChangeHandler = (e) => {
    const { name, value } = e.target || {};
    dispatch(addFieldOnChange({ name: name, value: value }));
  };

  // CONTACT CHANGE HANDLER
  const onChangeContactHandler = ({ contactCodeVal, contactVal }) => {
    dispatch(addFieldOnChange({ name: "contact", value: contactVal }));
    dispatch(addContactCode(contactCodeVal));
  };

  // GST NUMBER TOGGLE HANDLER
  const gstNumberFieldVisibleToggleHandler = (e) => {
    setIsGstNumberFieldVisible(e.target.checked);
  };

  const formFieldAlignmentGrid = isDesktop ? "grid-cols-2" : "grid-cols-1";

  return (
    <div
      className="flex flex-col gap-2 w-full bg-white px-7 pt-7 pb-[80px] rounded-[12px] shadow-[0px_3px_20px_0px_#0000001F]"
      id="userFormV2"
    >
      <div className="text-[32px] text-[#222222] font-medium">Trip Details</div>
      <div className="flex flex-col gap-2 w-full">
        {/* LOCALTION GROUP */}
        <React.Fragment>
          <TripInputFileld
            label="Pick-up Address"
            type="text"
            error=""
            value={sourceTitle || ""}
            placeholder={"Source"}
          />
          <TripInputFileld
            label="Drop-off Address"
            type="text"
            error=""
            value={destinationTitle || ""}
            placeholder={"Destination"}
          />
        </React.Fragment>

        {/* NAME AND GENDER GROUP */}
        <React.Fragment>
          <div className={`grid ${formFieldAlignmentGrid} gap-8`}>
            <TripInputFileld
              label="Name"
              type="text"
              name="name"
              value={name || ""}
              onChange={onChangeHandler}
              error={nameError || ""}
              placeholder={"Enter your name"}
            />
            <SelectGenderGroup
              label="Gender"
              name="gender"
              value={gender || ""}
              onChange={onChangeHandler}
              error={genderError || ""}
            />
          </div>
        </React.Fragment>

        {/* EMAIL AND CONTACT GROUP */}
        <React.Fragment>
          <div className={`grid ${formFieldAlignmentGrid} gap-8`}>
            <TripInputFileld
              label="Email Id (your booking confirmation will be sent here)"
              type="text"
              error={emailError || ""}
              name="email"
              value={email || ""}
              onChange={onChangeHandler}
              placeholder={"Enter your email"}
            />

            <ContactField
              label="Contact No"
              name="contact"
              value={""}
              error={contactError || ""}
              onChange={onChangeContactHandler}
            />
          </div>
        </React.Fragment>

        {/* REMARK AND FLIGHT NUMBER GROUP */}
        <React.Fragment>
          <div className={`grid ${formFieldAlignmentGrid} gap-8`}>
            <TripInputFileld
              label="Remark (Optional)"
              type="text"
              name="remark"
              error=""
              value={remark || ""}
              onChange={onChangeHandler}
              placeholder={"remarks"}
            />
            {isAirportType && (
              <TripInputFileld
                label="Flight Number (Optional)"
                type="text"
                name="flightNumber"
                error=""
                value={flightNumber || ""}
                onChange={onChangeHandler}
                placeholder={"flight number"}
              />
            )}
          </div>
        </React.Fragment>

        {/* GST NUMBER GROUP */}
        <React.Fragment>
          {/*  */}
          <div className="flex items-start flex-col w-full">
            {/* CHECK BOX */}
            <div className="flex gap-0 items-center">
              <Checkbox
                checked={isGstNumberFieldVisible}
                onChange={gstNumberFieldVisibleToggleHandler}
              />
              <span className="text-[14px] font-normal text-[#222222]">
                I have a GST number (Optional)
              </span>
            </div>

            {isGstNumberFieldVisible && (
              <div className={`grid ${formFieldAlignmentGrid} gap-8 w-full`}>
                <TripInputFileld
                  label="GST Number"
                  type="text"
                  name="gstNumber"
                  error={gstErrorMsg}
                  value={gstNumberVal || ""}
                  onChange={(e) => setGstNumberValHanderl(e.target.value)}
                  placeholder={"GST number"}
                />
              </div>
            )}
          </div>
        </React.Fragment>

        <TermsAndCondition />
      </div>
    </div>
  );
};

export default CustomerTripDetails;
