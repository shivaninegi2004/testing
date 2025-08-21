"use client";
import React, { useEffect, useState } from "react";
import { Checkbox, FormControlLabel, Radio, RadioGroup } from "@mui/material";

import "react-phone-input-2/lib/style.css";
import { Formik } from "formik";
import PhoneInput from "react-phone-input-2";
import { useDispatch, useSelector } from "react-redux";
import {
  addContactCode,
  addCountryName,
  addUserInfo,
  updateField,
} from "@/lib/features/slices/userFormSlice";
import Link from "next/link";
import { closeModal } from "@/lib/features/slices/loginModalSlice";
import { userTypeMap } from "@/utils/searchEngineMap";

const initialValues = {
  name: "",
  pickLocation: "",
  dropLocation: "",
  number: "",
  email: "",
  gender: "",
};

// source ={source}
// destination = {destination}

const TripDetailForm = (props) => {
  const { source, destination, trip_type_details } = props;

  // console.log(source , " source 26")
  const [phoneNumber, setPhoneNumber] = useState("");

  const [isClient, setIsClient] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const userDetails = useSelector((store) => store.userFormReducer.userDetails);
  const userFields = useSelector((store) => store.userFormReducer.fields);

  const errors = useSelector((state) => state.userFormReducer.errors);

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateField({ name, value }));
  };

  useEffect(() => {
    setIsClient(true);
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  useEffect(() => {
    dispatch(
      updateField({
        name: "number",
        value: phoneNumber.substring(userFields?.contactCode.toString().length),
      })
    );
  }, [phoneNumber]);

  const phoneNumberHandler = (value, data) => {
    setPhoneNumber(value);
    dispatch(addCountryName(data.dial));
    dispatch(addContactCode(data.dialCode));
  };

  useEffect(() => {
    if (userDetails.userType === userTypeMap.TRAVEL_AGENT) {
      dispatch(
        addUserInfo({
          info: {
            userName: "",
            number: "",
            email: "",
            gender: "",
            country: "",
          },
        })
      );
    }
  }, [userDetails]);

  const { airport_type } = trip_type_details || {};

  console.log(errors, "errors99");

  return (
    <>
      <div
        className="w-full bg-white px-7 pt-7 pb-[200px] rounded-[12px] shadow-[0px_3px_20px_0px_#0000001F]"
        id="userForm"
      >
        <div className="flex flex-col w-full">
          <div
            id="formTitle"
            className="text-[32px] text-[#222222] font-medium my-2"
          >
            Trip Details
          </div>
          <div id="formInput">
            {/* Source */}
            <div className="w-full">
              <div className="font-medium text-[#222222] my-2">
                Pick-up Address
              </div>
              <input
                type="text"
                name="pickLocation"
                placeholder="Pickup address"
                value={source.sourceTitle}
                onChange={handleChange}
                readOnly
                className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
              />
              {/* <span className="text-[#f54545] text-[12px] font-normal">
                {errors.pickLocation}
              </span> */}
            </div>
            {/* Destination */}
            <div className="w-full">
              <div className="font-medium text-[#222222] my-2">
                Drop-off Address
              </div>
              <input
                type="text"
                name="dropLocation"
                placeholder="Drop-off address"
                value={destination.destinationTitle}
                onChange={handleChange}
                readOnly
                className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
              />
              {/* <span className="text-[#f54545] text-[12px] font-normal">
                {errors.dropLocation}
              </span> */}
            </div>

            {/* Name and Gender */}
            <div
              className={`${
                windowDimensions.width > 1200 ? "w-full flex gap-6" : ""
              }`}
            >
              <div
                className={`${
                  windowDimensions.width > 1200 ? "w-[55%]" : "w-full"
                }`}
              >
                <div className="w-full font-medium text-[#222222] my-2">
                  Name
                </div>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  name="name"
                  value={userFields.name}
                  onChange={handleChange}
                  className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
                />
                <span className="text-[#f54545] text-[12px] font-normal">
                  {errors.name}
                </span>
              </div>
              <div
                className={`${
                  windowDimensions.width > 1200 ? "w-[45%]" : "w-full"
                }`}
              >
                <div className="w-full font-medium text-[#222222] my-2">
                  Gender
                </div>
                <div className="flex flex-row font-normal text-[#222222] text-[16px]">
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="gender"
                    value={userFields.gender}
                    onChange={handleChange}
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
                        fontFamily:
                          "__Lato_f88387, __Lato_Fallback_f88387 !important",
                      }}
                    />
                    <span className="text-[#f54545] text-[12px] font-normal">
                      {errors.gender}
                    </span>
                  </RadioGroup>
                </div>
              </div>
            </div>

            {/* Email and Contact */}
            <div
              className={`${
                windowDimensions.width > 1200 ? "w-full flex gap-6" : ""
              }`}
            >
              <div
                className={`${
                  windowDimensions.width > 1200 ? "w-[55%]" : "w-full"
                }`}
              >
                <div className="w-full font-medium text-[#222222] my-2">
                  Email Id{" "}
                  <span className="text-[#909090] font-normal text-[16px]">
                    (your booking confirmation will be sent here)
                  </span>
                </div>
                <input
                  type="text"
                  placeholder="Enter email Id"
                  name="email"
                  value={userFields.email}
                  onChange={handleChange}
                  className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
                />
                <span className="text-[#f54545] text-[12px] font-normal">
                  {errors.email}
                </span>
              </div>
              <div
                className={`${
                  windowDimensions.width > 1200 ? "w-[45%]" : "w-full"
                }`}
              >
                <div className="w-full font-medium text-[#222222] my-2">
                  Contact No.
                </div>
                <div className="w-full font-normal h-[51px] text-[#6F6F6F] text-[16px]">
                  <PhoneInput
                    name="number"
                    required={true}
                    countryCodeEditable={false}
                    country={"in"}
                    placeholder="Phone Number"
                    onChange={phoneNumberHandler}
                    // onChange={() => setPhoneNumber(phoneNumber)}
                    inputStyle={{
                      height: "51px",
                      borderRadius: "12px",
                      width: "100%",
                    }}
                    buttonStyle={{ borderRadius: "12px 0 0 12px" }}
                    containerClass="phone-input-custom"
                  />

                  <span className="text-[#f54545] text-[12px] font-normal">
                    {errors.number}
                  </span>
                </div>
              </div>
            </div>

            {/* flight number and remark */}
            <div className="w-full flex gap-6">
              <div
                className={`${
                  windowDimensions.width > 1200 ? "w-[55%]" : "w-full"
                }`}
              >
                <div className="font-medium text-[#222222] my-2">
                  Remark (Optional)
                </div>
                <input
                  type="text"
                  placeholder="remark"
                  name="remark"
                  value={userFields.remark}
                  onChange={handleChange}
                  className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
                />
                {/* <span className="text-[#f54545] text-[12px] font-normal">
                {errors.dropLocation}
              </span> */}
              </div>
              <React.Fragment>
                {airport_type != "NONE" && (
                  <div
                    className={`${
                      windowDimensions.width > 1200 ? "w-[45%]" : "w-full"
                    }`}
                  >
                    <div className="font-medium text-[#222222] my-2">
                      Flight Number (Optional)
                    </div>
                    <input
                      type="text"
                      placeholder="Enter Flight Number"
                      name="flightnumber"
                      onChange={handleChange}
                      value={userFields.flightnumber}
                      className="cursor-pointer w-full border rounded-[12px] border-[#D8D8D8] focus:outline-none text-[#6F6F6F] font-normal p-3"
                    />
                    <span className="text-[#f54545] text-[12px] font-normal">
                      {errors.flightnumber}
                    </span>
                  </div>
                )}
              </React.Fragment>
            </div>

            <div id="tncChecks" className="mb-2 mt-4">
              <div className="flex items-center">
                <FormControlLabel control={<Checkbox defaultChecked />} />
                <div className="text-[#717171] text-[14px] font-normal">
                  By proceeding to book, I Agree to WTi Cabs{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={() => dispatch(closeModal())}
                  >
                    Privacy Policy
                  </Link>
                  , User Agreement and{" "}
                  <Link
                    href="/terms-of-use"
                    onClick={() => dispatch(closeModal())}
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
              <div className="flex items-center">
                <FormControlLabel control={<Checkbox defaultChecked />} />
                <div className="text-[#717171] text-[14px] font-normal">
                  Use Pickup Location as billing address
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TripDetailForm;
