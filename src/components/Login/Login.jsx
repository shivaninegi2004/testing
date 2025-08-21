"use client";
import React, { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import RadioButtonCheckedTwoToneIcon from "@mui/icons-material/RadioButtonCheckedTwoTone";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LoginImage from "../../assets/image/LoginImage.svg";
import GoogleImage from "../../assets/image/GoogleImage.png";
import OtpInput from "react-otp-input";
import Link from "next/link";
import axiosInstance from "@/service/axiosInstance";
import { decodeToken, validateEmail } from "@/utils/commonFunction";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch, useSelector } from "react-redux";
import { baseUrl } from "@/baseUrl";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { closeModal } from "@/lib/features/slices/loginModalSlice";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  InputAdornment,
} from "@mui/material";
import { toggleToast } from "@/lib/features/slices/toastSlice";
import CountdownTimer from "./CountdownTimer";
import {
  addUserDetails,
  addUserInfo,
  // setTokens,
  setUserExist,
} from "@/lib/features/slices/userFormSlice";
import { setCookie } from "nookies";
import {
  addUserDetailsOnLogin,
  updateUserLoginBool,
  setTokens,
} from "@/lib/features/slices/userFormSliceV2";

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px", // Adjust the radius as needed
  },
};
const maskNumber = (number) => {
  if (!number) return null;
  return (
    number?.slice(0, 2) + "*".repeat(number?.length - 4) + number?.slice(-2)
  );
};
export const Login = ({ onCloseModal }) => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [phoneNo, setPhoneNo] = useState("");
  const [countryName, setCountryName]=useState("India");
  const [registerPhoneNo, setRegisterPhoneNo] = useState("");
  const [formType, setFormType] = useState({
    userForm: true,
    corporateForm: false,
    travelAgentForm: false,
  });
  const dispatch = useDispatch();
  const [isEnterPhoneNumber, setIsEnterPhoneNumber] = useState(false);
  const [contactCode, setContactCode] = useState("");
  // const state = useSelector((store) => store);
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(30); // 1 minute countdown (60 seconds)
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [userFound, setUserFound] = useState(false);
  const [wrongOTP, setWrongOTP] = useState(false);
  const [name, setName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [gender, setGender] = useState("MALE");
  const [error, setError] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [errEmail, setErrEmail] = useState(false);
  const [errNumber, setErrNumber] = useState(false);

  const handlePhoneChange = (value, country) => {
    // country code
    setCountryName( country.name)
    setContactCode(country.dialCode);
    // phone nunber of user
    const numberOnly = value.startsWith(`${country.dialCode}`)
      ? value.slice(country.dialCode.length).trim()
      : value;
    setRegisterPhoneNo(numberOnly);
  };

  // verify Phone number -----------------------------
  const verifyPhoneNumber = () => {
    let data = JSON.stringify({
      contact: Number(phoneNo),
    });
    if (phoneNo.length > 0) {
      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${baseUrl}/global/app/v1/user/loginViaSms`,
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic aGFyc2g6MTIz",
        },
        data: data,
      };
      dispatch(showLoader());
      axiosInstance
        .post(`/global/app/v1/user/loginViaSms`, {
          contact: Number(phoneNo),
        })
        .then((response) => {
          setUserFound(false);
          if (response.data.userAssociated) {
            setIsEnterPhoneNumber(true);
            dispatch(hideLoader());
          }
        })
        .catch((error) => {
          setUserFound(true);
          dispatch(hideLoader());
          if (!error.response.data.userAssociated) {
            setTimeout(() => {
              setIsLoginForm(false);
              setUserFound(false);
            }, 1000);
          }
          // console.log(error.response.data.result);
        });
    }
  };
  // user OTP verify ---------------------------------
  const verifyOTP = async () => {
    let data = JSON.stringify({
      contact: Number(phoneNo),
      otp: otp,
    });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/user/verifyOtpViaSms`,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic aGFyc2g6MTIz",
      },
      data: data,
    };
    dispatch(showLoader());
    try {
      const res = await axiosInstance.post(
        "/global/app/v1/user/verifyOtpViaSms",
        {
          contact: Number(phoneNo),
          otp: otp,
        }
      );

      if (res.data.auth) {
        //  dispatch()
        dispatch(hideLoader());
        dispatch(updateUserLoginBool(true));
        dispatch(
          setTokens({
            refreshToken: res.data.refreshToken,
            accessToken: res.data.accessToken,
          })
        );
        localStorage.setItem("refreshToken", res.data.refreshToken);
        localStorage.setItem("accessToken", res.data.accessToken);
        setWrongOTP(false);
        const user = await decodeToken(res.data?.accessToken);
        setCookie(null, "authToken", res.data?.accessToken, {
          path: "/", // Allows cookie access for all paths
          maxAge: user.exp,
        });

        console.log(user, "user");

        let userDetails = {
          userObjId: user.user_obj_id,
          userId: user.userID,
          userType: user.role,
          name: user.username,
          number: user.contact,
          email: user.emailID,
          gender: user.gender,
          countryCode: user.countryCode, // not available in login api token
          country: user.country, // not available in login api token
        };

        dispatch(addUserDetailsOnLogin({ userDetails: userDetails }));

        let info = {
          name: user.username,
          number: user.contact,
          email: user.emailID,
          gender: user.gender,
          countryCode: user.countryCode, // not available in login api token
          country: user.country, // not available in login api token
        };

        // const userDetails = {
        //   userId: user.userID,
        //   userObjId: user.user_obj_id,
        //   userType: user.role,
        // };

        dispatch(addUserDetailsOnLogin({ userDetails: userDetails }));

        dispatch(addUserDetails({ userDetails: userDetails }));
        dispatch(addUserInfo({ info: info }));
        onCloseModal();
      }
    } catch (err) {
      setWrongOTP(true);
      dispatch(hideLoader());
      console.log(err);
    }
  };
  // ------------------------------ Resend OTP function
  const resendOTP = () => {
    setTimeRemaining(30);
    let data = JSON.stringify({
      contact: Number(phoneNo),
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/user/resendOtpViaSms`,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic aGFyc2g6MTIz",
      },
      data: data,
    };
    dispatch(showLoader());
    axiosInstance
      .post("/global/app/v1/user/resendOtpViaSms", {
        contact: Number(phoneNo),
      })
      .then((response) => {
        // console.log(response.data);
        setWrongOTP(false);
        dispatch(hideLoader());
        setIsTimeUp(false);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  };

  // ---------------------------------- user Register
  const registerUser = async () => {
    let endPoint = "/global/app/v1/user/createUser";
    let body = {
      firstName: name,
      lastName: "",
      contact: parseInt(registerPhoneNo),
      countryName: countryName,
      contactCode: contactCode,
      address: "",
      city: "",
      gender: gender.toUpperCase(),
      postalCode: "",
      emailID: emailId,
      password: "",
      otp: {
        code: "",
        otpExpiry: "",
      },
    };
    dispatch(showLoader());
    try {
      const res = await axiosInstance.post(endPoint, {
        firstName: name,
        lastName: "",
        contact: parseInt(registerPhoneNo),
        contactCode: contactCode,
        countryName:countryName,
        address: "",
        city: "",
        gender: gender.toUpperCase(),
        postalCode: "",
        emailID: emailId,
        password: "",
        otp: {
          code: "",
          otpExpiry: "",
        },
      });
      // console.log("create USER", res.data);
      dispatch(toggleToast());

      if (res.data.userExist) {
        dispatch(toggleToast("User Exist Already"));
        setError(true);
        setEmailId("");
        setGender("MALE");
        setPhoneNo(registerPhoneNo);
        setName("");
      } else {
        dispatch(toggleToast("User Created Successfully"));
        setError(false);
        setIsLoginForm(true);
        setEmailId("");
        setGender("MALE");
        setName("");
      }
      dispatch(hideLoader());
    } catch (err) {
      dispatch(hideLoader());
      dispatch(toggleToast(err.response.data.result));
      console.log(err.response.data);
    }
  };

  const bgLoginImage = {
    backgroundImage: `url(${LoginImage.src})`,
  };

  return (
    <div className="w-[994px] h-[520px] flex bg-white justify-between rounded-[20px] overflow-hidden">
      {/* Login Side Image */}
      <div
        style={bgLoginImage}
        className="w-2/5 h-full flex items-center justify-center rounded-[20px] bg-cover  overflow-hidden"
      >
        <div>
          <div className="px-16 py-10 border border-[#D6D6D6] text-white rounded-xl flex flex-col gap-3">
            <p>
              Signup to join the
              <br />
              club of
            </p>
            <p className="text-xl font-semibold">
              <span>1 Lakh+ </span>
              Happy
              <br /> Customer
            </p>
          </div>
        </div>
      </div>

      {/* Login Right Side */}
      <div className={`w-3/5 flex flex-col gap-10  p-8 relative`}>
        {/* Modal Close Button */}
        <div className="absolute top-5 right-5">
          <button onClick={() => onCloseModal()}>
            <CloseIcon className="text-[18px] text-[#878787]" />
          </button>
        </div>
        <div className="flex flex-col gap-10">
          {/* Login/ Register Button ----- work on every form scale corporate, user, travel agent */}
          <div className="flex justify-center gap-8">
            {formType.userForm ? (
              <>
                <div>
                  <button
                    className={`
               ${
                 isLoginForm
                   ? "text-[#7878FF] border-b border-b-[#7878FF]"
                   : "text-[#878787]  border-none"
               } font-semibold text-xl`}
                    onClick={() => setIsLoginForm(true)}
                  >
                    Login
                  </button>
                </div>
                <div>
                  <button
                    className={`
               ${
                 isLoginForm
                   ? "text-[#878787] border-none"
                   : "text-[#7878FF] border-b border-b-[#7878FF]"
               } font-semibold text-xl`}
                    onClick={() => setIsLoginForm(false)}
                  >
                    Register
                  </button>
                </div>
              </>
            ) : formType.corporateForm ? (
              <>
                <div>
                  <button
                    className={`
               ${
                 isLoginForm
                   ? "text-[#7878FF] border-b border-b-[#7878FF]"
                   : "text-[#878787]  border-none"
               } font-semibold text-xl`}
                    onClick={() => setIsLoginForm(true)}
                  >
                    Login
                  </button>
                </div>
                <div>
                  <button
                    className={`
               ${
                 isLoginForm
                   ? "text-[#878787] border-none"
                   : "text-[#7878FF] border-b border-b-[#7878FF]"
               } font-semibold text-xl`}
                    onClick={() => setIsLoginForm(false)}
                  >
                    Register
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <button
                    className={` text-[#7878FF] border-b border-b-[#7878FF] font-semibold text-xl`}
                  >
                    Login
                  </button>
                </div>
                <div>
                  <Link
                    href="https://global.wticabs.com/travelagent/signup"
                    target="_blank"
                    className={`text-[#878787] border-none  font-semibold text-xl`}
                  >
                    Register
                  </Link>
                </div>
              </>
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() =>
                setFormType({
                  ...formType,
                  userForm: true,
                  corporateForm: false,
                  travelAgentForm: false,
                })
              }
              className={`${
                formType.userForm
                  ? "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-[#fff]"
                  : "bg-gray-200 text-[#8F8F8F]"
              } flex items-center justify-center font-semibold  gap-2 rounded-lg px-3 py-2`}
            >
              <span>
                {formType.userForm ? (
                  <RadioButtonCheckedTwoToneIcon style={{ fontSize: "16px" }} />
                ) : (
                  <RadioButtonUncheckedIcon style={{ fontSize: "16px" }} />
                )}
              </span>

              <span>As User</span>
            </button>
            {/* <button
              onClick={() =>
                setFormType({
                  ...formType,
                  userForm: false,
                  corporateForm: true,
                  travelAgentForm: false,
                })
              }
              className={`${
                formType.corporateForm
                  ? "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-[#fff]"
                  : "bg-gray-200 text-[#8F8F8F]"
              } flex items-center justify-center gap-2  font-semibold  rounded-lg px-3 py-2`}
            >
              {formType.corporateForm ? (
                <RadioButtonCheckedTwoToneIcon style={{ fontSize: "16px" }} />
              ) : (
                <RadioButtonUncheckedIcon style={{ fontSize: "16px" }} />
              )}

              <span>As Corporate</span>
            </button> */}
            <button
              onClick={() =>
                setFormType({
                  ...formType,
                  userForm: false,
                  corporateForm: false,
                  travelAgentForm: true,
                })
              }
              className={`${
                formType.travelAgentForm
                  ? "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-[#fff]"
                  : "bg-gray-200 text-[#8F8F8F]"
              } flex items-center justify-center gap-2 font-semibold rounded-lg px-3 py-2`}
            >
              {formType.travelAgentForm ? (
                <RadioButtonCheckedTwoToneIcon style={{ fontSize: "16px" }} />
              ) : (
                <RadioButtonUncheckedIcon style={{ fontSize: "16px" }} />
              )}

              <span>As Travel Agent</span>
            </button>
          </div>
        </div>
        {/* Form And Buttons */}
        <div className="flex flex-col gap-10 h-full justify-center">
          {/* Which Form user, corporate, agent Button */}

          {/* Form */}
          <div className="flex flex-col gap-8">
            {formType.userForm ? (
              <>
                {isLoginForm ? (
                  <>
                    {isEnterPhoneNumber ? (
                      <>
                        <div>
                          <div className="flex flex-col space-y-4">
                            <p className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  setIsEnterPhoneNumber(!isEnterPhoneNumber)
                                }
                              >
                                <ArrowBackIcon />
                              </button>
                              <label className="text-lg font-medium">
                                Enter the OTP
                              </label>
                            </p>
                            <OtpInput
                              className=""
                              value={otp}
                              onChange={setOtp}
                              numInputs={6}
                              renderSeparator={<span className="mx-4"></span>}
                              renderInput={(props) => (
                                <input
                                  {...props}
                                  type="number"
                                  className=" text-xl text-center  border-b-2  border-b-[#797979]  focus:outline-none focus:border-blue-500"
                                  maxLength={1}
                                  // placeholder="*"
                                  style={{ width: "60px", height: "40px" }}
                                />
                              )}
                            />
                            {wrongOTP && (
                              <p className="text-[12px] text-red-500">
                                Wrong OTP
                              </p>
                            )}
                          </div>

                          <div className="flex flex-col mt-8 justify-center items-center text-[#797979] text-sm">
                            <p>
                              (OTP has been sent to +91{" "}
                              {maskNumber(phoneNo) ?? "NA"} and registered
                              email)
                            </p>
                            <p className="mt-2">
                              <>
                                Didn&apos;t received OTP?{" "}
                                <button
                                  onClick={() => resendOTP()}
                                  className=" hover:underline font-semibold text-[#7878FF]"
                                  disabled={timeRemaining != 0}
                                >
                                  Resend OTP
                                </button>{" "}
                                {timeRemaining > 0 && (
                                  <>
                                    in
                                    <CountdownTimer
                                      timeRemaining={timeRemaining}
                                      setTimeRemaining={setTimeRemaining}
                                      setIsTimeUp={setIsTimeUp}
                                      isTimeUp={isTimeUp}
                                    />
                                  </>
                                )}
                              </>
                            </p>
                          </div>
                        </div>

                        <div>
                          <button
                            disabled={otp.length > 5 ? false : true}
                            className={`w-full ${
                              otp.length > 5
                                ? "bg-blue-600 cursor-pointer"
                                : "bg-gray-200"
                            } py-3 px-2 rounded-lg text-xl text-white font-semibold`}
                            onClick={verifyOTP}
                          >
                            Validate
                          </button>
                        </div>
                        <p className="text-[#5C5C5C]">
                          <span className="text-red-500">*</span> OTP is Valid
                          for
                          <span className="text-[#0195C6]"> 05 Minutes</span>
                        </p>
                      </>
                    ) : (
                      <>
                        <div>
                          <label
                            htmlFor="Phonenumber"
                            className="block text-lg mb-2"
                          >
                            Login with Phone Number
                          </label>
                          {/* <PhoneInput
                        name="number"
                        required={true}
                        countryCodeEditable={false}
                        country={"in"}
                        placeholder="Phone Number"
                        onChange={(e) => setPhoneNo(e)}
                        inputStyle={{
                          height: "51px",
                          borderRadius: "12px",
                          width: "100%",
                        }}
                        buttonStyle={{ borderRadius: "12px 0 0 12px" }}
                        containerClass="phone-input-custom"
                      /> */}

                          <FormControl fullWidth>
                            <TextField
                              type="number"
                              // label="Mobile Number"
                              placeholder="Enter Your Number"
                              // InputProps={{
                              //   startAdornment: (
                              //     <InputAdornment position="start">
                              //       +91
                              //     </InputAdornment>
                              //   ),
                              // }}
                              sx={inputStyle}
                              value={phoneNo}
                              onChange={(e) => setPhoneNo(e.target.value)}
                            />
                          </FormControl>
                          {userFound && (
                            <p className="text-[12px] text-red-500">
                              User Not Found
                            </p>
                          )}
                        </div>
                        <div>
                          {/*  */}
                          <button
                            className={`w-full  ${
                              phoneNo.length >= 5 && phoneNo.length <= 15
                                ? "bg-blue-600"
                                : "bg-gray-400"
                            }
                         
                            text-white
                         py-3 px-2 rounded-lg text-xl font-semibold`}
                            onClick={verifyPhoneNumber}
                            disabled={
                              !(phoneNo.length >= 5 && phoneNo.length <= 15)
                            }
                          >
                            Continue
                          </button>
                        </div>

                        {/* Login With Google */}
                        {/* <div>
                            <p
                              className="text-center flex justify-center py-3 border  border-[#777] rounded-lg outline-none  gap-2"
                              onClick={handleGoogleLogin}
                            >
                              <img src={GoogleImage.src} alt="" className="h-6" />
                              <button className="font-semibold text-[#878787]">
                                Continue With Google
                              </button>
                            </p>
                          </div> 
                       */}
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col gap-[6px]">
                    {/* Name */}
                    <FormControl fullWidth>
                      <TextField
                        type="text"
                        label="Name"
                        placeholder="Enter Your Name"
                        sx={inputStyle}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </FormControl>
                    {/* E-mail */}
                    <FormControl fullWidth>
                      <TextField
                        type="email"
                        label="Email Id"
                        placeholder="Enter Your Email ID"
                        sx={inputStyle}
                        value={emailId}
                        onChange={(e) => setEmailId(e.target.value)}
                      />
                    </FormControl>
                    {/* Mobile Number */}
                    <PhoneInput
                      name="number"
                      required={true}
                      countryCodeEditable={false}
                      country={"in"}
                      placeholder="Phone Number"
                      // onChange={(e) => setRegisterPhoneNo(e)}
                      onChange={handlePhoneChange}
                      inputStyle={{
                        height: "51px",
                        borderRadius: "12px",
                        width: "100%",
                      }}
                      buttonStyle={{ borderRadius: "12px 0 0 12px" }}
                      containerClass="phone-input-custom"
                    />
                    {/* <FormControl fullWidth>
                  <TextField
                    type="number"
                    label="Mobile Number"
                    placeholder="Enter Your Number"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">+91</InputAdornment>
                      ),
                    }}
                    sx={inputStyle}
                    value={registerPhoneNo}
                    onChange={(e) => setRegisterPhoneNo(e.target.value)}
                  />
                </FormControl> */}

                    {/* Gender */}
                    <FormControl fullWidth>
                      <FormLabel id="demo-controlled-radio-buttons-group">
                        Gender
                      </FormLabel>
                      <RadioGroup
                        row
                        aria-labelledby="demo-controlled-radio-buttons-group"
                        name="controlled-radio-buttons-group"
                        value={gender || ""}
                        onChange={(e) => setGender(e.target.value)}
                      >
                        <FormControlLabel
                          value="MALE"
                          control={
                            <Radio
                              sx={{
                                "& .MuiSvgIcon-root": {
                                  fontSize: 16,
                                },
                              }}
                            />
                          }
                          label="Male"
                          className="text-[#333] text-md"
                        />
                        <FormControlLabel
                          value="FEMALE"
                          control={
                            <Radio
                              sx={{
                                "& .MuiSvgIcon-root": {
                                  fontSize: 16,
                                },
                              }}
                            />
                          }
                          label="Female"
                          className="text-[#333] text-md"
                        />

                        <FormControlLabel
                          value="UNKNOWN"
                          control={
                            <Radio
                              sx={{
                                "& .MuiSvgIcon-root": {
                                  fontSize: 16,
                                },
                              }}
                            />
                          }
                          label="Others"
                          className="text-[#333] text-md"
                        />
                      </RadioGroup>
                    </FormControl>
                    {error && (
                      <p className="text-red-500 text-md">Already Exist User</p>
                    )}
                    <div>
                      <button
                        // className={`w-full  py-3 px-2 rounded-lg text-xl ${
                        //   (registerPhoneNo.startsWith("91") &&
                        //     registerPhoneNo.length >= 12 &&
                        //     registerPhoneNo.length <= 16) ||
                        //   (!registerPhoneNo.startsWith("91") &&
                        //     registerPhoneNo.length > 6 &&
                        //     registerPhoneNo.length <= 15)
                        //     ? "bg-blue-600"
                        //     : "bg-gray-400"
                        // }  text-white font-semibold`}
                        // disabled={
                        //   registerPhoneNo.startsWith("91")
                        //     ? !(
                        //         registerPhoneNo.length >= 12 &&
                        //         registerPhoneNo.length <= 16
                        //       )
                        //     : !(
                        //         registerPhoneNo.length > 4 &&
                        //         registerPhoneNo.length <= 15
                        //       )
                        // }
                        className={`w-full py-3 px-2 rounded-lg text-xl ${
                          (contactCode.includes("91") &&
                            registerPhoneNo.length == 10 &&
                            name.length > 0 &&
                            validateEmail(emailId)) ||
                          (!contactCode.includes("91") &&
                            registerPhoneNo.length > 6 &&
                            registerPhoneNo.length <= 15 &&
                            name.length > 0 &&
                            validateEmail(emailId))
                            ? "bg-blue-600"
                            : "bg-gray-400"
                        } text-white font-semibold`}
                        disabled={
                          contactCode.includes("91")
                            ? !(
                                registerPhoneNo.length == 10 &&
                                name.length > 0 &&
                                validateEmail(emailId)
                              )
                            : !(
                                registerPhoneNo.length > 6 &&
                                registerPhoneNo.length <= 15 &&
                                name.length > 0 &&
                                validateEmail(emailId)
                              )
                        }
                        onClick={registerUser}
                      >
                        Register
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : formType.travelAgentForm ? (
              <TavelLoginForm />
            ) : (
              formType.corporateForm && <>heloo</>
            )}
          </div>
        </div>
        <div className="text-md text=[#222222] font-medium absolute bottom-2">
          By proceeding, you are agree to WTi’s{" "}
          <Link
            href="/privacy-policy"
            className="text-[#0077B6] hover:underline"
            onClick={() => onCloseModal()}
          >
            Privacy Policy
          </Link>
          ,{" "}
          <Link href={""} className="text-[#0077B6]  hover:underline">
            User Agreement{" "}
          </Link>
          and{" "}
          <Link
            href="/terms-of-use"
            className="text-[#0077B6]  hover:underline"
            onClick={() => onCloseModal()}
          >
            T&Cs
          </Link>
        </div>
      </div>
    </div>
  );
};

const TavelLoginForm = () => {
  const [userCred, setUserCred] = useState("");
  const dispatch = useDispatch();
  const [isInputUserCred, setIsInputUserCred] = useState(false);
  const [agentOtp, setAgentOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(30); // 1 minute countdown (60 seconds)
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [wrongOTP, setWrongOTP] = useState(false);
  const [userFound, setUserFound] = useState(false);
  const [error, setError] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const onCloseModal = () => {
    dispatch(closeModal());
  };

  // verify Phone number -----------------------------
  const verifyPhoneNumber = () => {
    setTimeRemaining(30);
    dispatch(showLoader());
    axiosInstance
      .post(`/global/app/v1/b2b/loginB2bUser`, {
        userCred: userCred,
      })
      .then((response) => {
        // console.log(response.data);
        if (response.data.userAssociated) {
          setIsTimeUp(false);
          setIsInputUserCred(true);
          dispatch(hideLoader());
        } else {
          setUserFound(true);
        }
      })
      .catch((error) => {
        setUserFound(true);
        dispatch(hideLoader());
        if (!error.response.data.userAssociated) {
          setTimeout(() => {
            setUserFound(false);
          }, 3000);
        }
        console.log(error.response.data);
      });
  };
  // user OTP verify ---------------------------------
  const verifyOTP = async () => {
    dispatch(showLoader());
    try {
      const res = await axiosInstance.post(
        "/global/app/v1/b2b/verifyOtpB2bUser",
        {
          userCred: userCred,
          loginType: "otp",
          otp: agentOtp,
        }
      );

      if (res.data.auth) {
        dispatch(hideLoader());
        dispatch(updateUserLoginBool(true));
        dispatch(
          setTokens({
            refreshToken: res.data.refreshToken,
            accessToken: res.data.accessToken,
          })
        );
        localStorage.setItem("refreshToken", res.data.refreshToken);
        localStorage.setItem("accessToken", res.data.accessToken);
        setWrongOTP(false);
        const user = await decodeToken(res.data?.accessToken);
        // console.log(user);
        setCookie(null, "authToken", res.data?.accessToken, {
          path: "/", // Allows cookie access for all paths
          maxAge: user.exp,
        });

        let userDetails = {
          userObjId: user.user_obj_id,
          userId: user.userID,
          userType: user.role,
          name: user.username,
          number: user.contact,
          email: user.emailID,
          gender: user.gender,
          countryCode: user.countryCode, // not available in login api token
          country: user.country, // not available in login api token
        };

        // console.log("userDetails =>", userDetails, "user =>", user);

        let info = {
          name: "",
          number: "",
          email: "",
          gender: "",
          countryCode: "", // not available in login api token
          country: "", // not available in login api token
        };
        dispatch(addUserDetailsOnLogin({ userDetails: userDetails }));
        dispatch(addUserDetails({ userDetails: userDetails }));
        dispatch(addUserInfo({ info: info }));
        onCloseModal();
      }
    } catch (err) {
      setWrongOTP(true);

      setTimeout(() => {
        setWrongOTP(false);
      }, 3000);

      dispatch(hideLoader());
      console.log(err.response.data);
    }
  };
  return (
    <div className="flex flex-col gap-8">
      <>
        {isInputUserCred ? (
          <>
            <div>
              <div className="flex flex-col space-y-4">
                <p className="flex items-center gap-2">
                  <button onClick={() => setIsInputUserCred(!isInputUserCred)}>
                    <ArrowBackIcon />
                  </button>
                  <label className="text-lg font-medium">Enter the OTP</label>
                </p>
                <OtpInput
                  className=""
                  value={agentOtp}
                  onChange={setAgentOtp}
                  numInputs={6}
                  renderSeparator={<span className="mx-4"></span>}
                  renderInput={(props) => (
                    <input
                      {...props}
                      type="number"
                      className=" text-xl text-center  border-b-2  border-b-[#797979]  focus:outline-none focus:border-blue-500"
                      maxLength={1}
                      // placeholder="*"
                      style={{ width: "60px", height: "40px" }}
                    />
                  )}
                />
                {wrongOTP && (
                  <p className="text-[12px] text-red-500">Wrong OTP</p>
                )}
              </div>

              <div className="flex flex-col mt-8 justify-center items-center text-[#797979] text-sm">
                <p>
                  (OTP has been sent to
                  <b>
                    {" "}
                    {isNaN(userCred)
                      ? `${userCred} and number`
                      : `+91 ${maskNumber(userCred)} and mail`}
                  </b>{" "}
                  )
                </p>
                <p className="mt-2">
                  <>
                    Didn&apos;t received OTP?{" "}
                    <button
                      onClick={() => verifyPhoneNumber()}
                      className=" hover:underline font-semibold text-[#7878FF]"
                      disabled={timeRemaining != 0}
                    >
                      Resend OTP
                    </button>{" "}
                    {timeRemaining > 0 && (
                      <>
                        in
                        <CountdownTimer
                          timeRemaining={timeRemaining}
                          setTimeRemaining={setTimeRemaining}
                          setIsTimeUp={setIsTimeUp}
                          isTimeUp={isTimeUp}
                        />
                      </>
                    )}
                  </>
                </p>
              </div>
            </div>

            <div>
              <button
                disabled={agentOtp.length > 5 ? false : true}
                className={`w-full ${
                  agentOtp.length > 5
                    ? "bg-blue-600 cursor-pointer"
                    : "bg-gray-200"
                } py-3 px-2 rounded-lg text-xl text-white font-semibold`}
                onClick={verifyOTP}
              >
                Validate
              </button>
            </div>
            <p className="text-[#5C5C5C]">
              <span className="text-red-500">*</span> OTP is Valid for
              <span className="text-[#0195C6]"> 05 Minutes</span>
            </p>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="Phonenumber" className="block text-lg mb-2">
                Login with Email/Phone Number
              </label>
              <FormControl fullWidth>
                <TextField
                  type="text"
                  // label="Mobile Number"
                  placeholder="Enter Your Number"
                  sx={inputStyle}
                  value={userCred}
                  onChange={(e) => setUserCred(e.target.value)}
                />
              </FormControl>
              {userFound && (
                <p className="text-[12px] text-red-500">User Not Found</p>
              )}
            </div>
            <div>
              {/*  */}
              <button
                className={`w-full  ${
                  userCred.length >= 5 && userCred.length <= 30
                    ? "bg-blue-600"
                    : "bg-gray-400"
                } text-white py-3 px-2 rounded-lg text-xl font-semibold`}
                onClick={() => verifyPhoneNumber()}
                // onClick={verifyPhoneNumber}
                // disabled={
                //   !(userCred.length >= 5 && userCred.length <= 15)
                // }
              >
                Continue
              </button>
            </div>
          </>
        )}
      </>
    </div>
  );
};
