"use client";
import React, { useState, useEffect } from "react";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import LogoutIcon from "@mui/icons-material/Logout";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import Container from "@/components/Container/Container";
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  InputAdornment,
  IconButton,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
// import { logout } from "@/lib/features/slices/userFormSlice"; // ( OLD LOGOUT SLICE )
import { logout } from "@/lib/features/slices/userFormSliceV2";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import UserMale from "@/assets/image/userMale.svg";
import UserFemale from "@/assets/image/userFemale.svg";
import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import {
  addUserDetails,
  addUserInfo,
} from "@/lib/features/slices/userFormSlice";

const MyProfile = () => {
  // const [progress, setPregress] = useState(40);
  // const { userId } = useSelector((store) => store.userReducer);
  const { accessToken, fields, userDetails } = useSelector(
    (store) => store.userFormReducer
  );
  const { userId } = userDetails;
  const router = useRouter();
  const [userDetail, setUserDetail] = useState({});
  const [refreshPage, setRefreshPage] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    setRefreshPage(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl.baseUrl}/global/app/v1/user/getUserDetails`,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };
    dispatch(showLoader());
    axios
      .request(config)
      .then((response) => {
        dispatch(hideLoader());
        // console.log(response.data.result, "response.data.result");
        const {
          _id,
          userID,
          userType,
          firstName,
          contact,
          emailID,
          gender,
          countryCode,
          country,
        } = response.data.result;

    

        let info = {
          name: firstName,
          number: contact,
          email: emailID,
          gender: gender,
          countryCode: countryCode, // not available in login api token
          country: country, // not available in login api token
        };

        let userDetails = {
          userObjId: _id,
          userId: userID,
          userType: userType,
          name: firstName,
          number: contact,
          email: emailID,
          gender: gender,
          countryCode: countryCode, // not available in login api token
          country: country, // not available in login api token
        };

        setUserDetail({ ...userDetails, ...response.data.result });
        dispatch(addUserDetails({ userDetails: userDetails }));
        dispatch(addUserInfo({ info: info }));
      })
      .catch((error) => {
        if (error.response.status == 401) {
          dispatch(showLoader());
         // dispatch(logout()); // ( OLD LOGOUT SLICE )
          dispatch(logout());
          router.push("/");
        }
        dispatch(hideLoader());
        console.log(error.response);
      });
  }, [userId, refreshPage]);

  const handleLogout = () => {
    dispatch(showLoader());
    // dispatch(logout()); // ( OLD LOGOUT SLICE )
    dispatch(logout());
    router.push("/");
  };
  const handleMessage = (message) => {
    dispatch(showToast(message));
    setTimeout(() => {
      dispatch(hideToast());
    }, 2000);
  };
  // user Update
  const handleUserUpdate = () => {
    let data = {
      emailID: userDetail.email,
      firstName: userDetail.name,
      lastName: userDetail?.lastName,
      gender: userDetail.gender,
      contact: userDetail.number,
      countryName: userDetail?.countryName,
      stateName: userDetail.stateName,
      address: userDetail?.address,
      city: userDetail?.city,
      postalCode: userDetail?.postalCode,
      password: userDetail?.password,
    };

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: `${baseUrl.baseUrl}/global/app/v1/user/updateUserDetails`,
      headers: {
        "Content-Type": "application/json",
        // Authorization: "Basic aGFyc2g6MTIz",
        Authorization: `Bearer ${accessToken}`,
      },
      data: data,
    };
    dispatch(showLoader());
    axios
      .request(config)
      .then((response) => {
        dispatch(hideLoader());
        handleMessage("User Updated Successfully");
        setRefreshPage(true);
        // console.log(JSON.stringify(response.data));
      })
      .catch((error) => {
        handleMessage("User can't updated");
        dispatch(hideLoader());
        console.log(error);
      });
  };
  // console.log(userDetail);
  return (
    <>
      <div className="py-16 mx-auto bg-[#EDEDF3]">
        <Container>
          <div className="">
            {/* <div className="p-4">
            <div>BreadCoumb</div>
          </div> */}
            <div className="flex gap-8 w-full py-4 max-md:flex-col">
              {/* left side Bar */}
              <div className="w-1/4 bg-white p-8 rounded-xl shadow-md h-[440px] max-md:w-full">
                <div className="p-4 flex flex-col gap-4 items-center justify-center">
                  <div className="h-28 w-28 rounded-full flex items-center justify-center relative">
                    <img
                      src={
                        fields.gender == "MALE" ? UserMale.src : UserFemale.src
                      }
                      alt="userName"
                      className="object-cover h-28 w-28 rounded-full shadow-lg"
                    />
                    {/* <span className="absolute -right-2 z-50 bottom-1 bg-gray-600 p-1 border-2 border-white rounded-full">
                    <BorderColorOutlinedIcon className="text-white" />
                  </span> */}
                  </div>
                  <div className="text-center">
                    <p className="font-semibold">{fields.name}</p>
                    <p className="text-[#777]">Personal Profile</p>
                  </div>
                </div>
                <div className="p-1">
                  <div>
                    <p className="">
                      <button className=" cursor-pointer  rounded-xl border-none outline-none flex items-center gap-3  w-full hover:bg-blue-100 px-4 py-2 group">
                        <span className=" px-0.5 rounded-md">
                          <PermIdentityIcon className="text-xl text-[#7878FF]" />
                        </span>
                        <span className="text-[#333] font-semibold group-hover:text-black">
                          Profile
                        </span>
                      </button>
                    </p>
                    {/* <p className="">
                    <button className=" cursor-pointer  rounded-xl border-none outline-none flex items-center gap-3  w-full hover:bg-blue-100 px-4 py-2 group">
                      <span className="bg-white px-0.5 rounded-md">
                        <PermIdentityIcon className="text-xl text-[#7878FF]" />
                      </span>
                      <span className="text-[#333] font-semibold group-hover:text-black">
                        Billing- Details
                      </span>
                    </button>
                  </p> */}
                    <p className="">
                      <button
                        onClick={handleLogout}
                        className=" cursor-pointer  rounded-xl border-none outline-none flex items-center gap-3  w-full hover:bg-blue-100 px-4 py-2 group"
                      >
                        <span className=" px-0.5 rounded-md">
                          <LogoutIcon className="text-xl text-[#7878FF]" />
                        </span>
                        <span className="text-[#333] font-semibold group-hover:text-black">
                          Logout
                        </span>
                      </button>
                    </p>
                  </div>
                </div>
              </div>
              {/* right side bar */}
              <div className="flex flex-col gap-8 w-3/4  max-md:w-full">
                {/* Complete profile Percentage -- Part 1*/}
                {/* <div className="bg-white p-8 rounded-xl  shadow-md flex items-center justify-between max-md:flex-col">
                <div>
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold text-black flex justify-between items-center">
                      <span>Complete Your Profile</span>{" "}
                      <span>{`${progress}%`}</span>
                    </p>
                    <div className=" h-2 bg-gray-300 w-[100%] rounded-2xl overflow-hidden">
                      <p
                        className={`bg-[#31B79E] h-2 rounded-2xl`}
                        style={{ width: `${progress}%` }}
                      ></p>
                    </div>
                    <p className="text-[#787878] font-semibold">
                      Get the best out of WTi Cabs by adding the remaining
                      details!
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="flex items-center gap-3">
                    <span>
                      <AddCircleIcon className="text-[#7878FF] text-2xl" />
                    </span>
                    <span className="text-[#575757] font-semibold">
                      Add Your Email ID
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <span>
                      <CheckCircleIcon className="text-[#31B79E] text-xl" />
                    </span>
                    <span className="text-[#7878FF] font-semibold">
                      Verify Mobile Number
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <span>
                      <AddCircleIcon className="text-[#7878FF]" />
                    </span>
                    <span className="text-[#575757] font-semibold">
                      Complete Basic Info
                    </span>
                  </p>
                </div>
              </div> */}
                {/* profile section -- Part 2 */}
                <div className=" bg-white p-8  rounded-xl shadow-md flex flex-col gap-10">
                  <div>
                    <h1 className="font-semibold text-2xl">
                      Personal Information
                    </h1>
                  </div>
                  {/* Form */}
                  <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
                    {/* Mobile Number */}
                    <FormControl fullWidth>
                      <TextField
                        type="tel"
                        label="Mobile Number"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        disabled={true}
                        value={userDetail.number}
                        placeholder="0987654321"
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                style={{ fontSize: "12px", color: "#31B79E" }}
                              >
                                <CheckCircleIcon className=" text-xl" />
                                <span className="ml-1">Verified</span>
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </FormControl>
                    {/* E-mail */}
                    <FormControl fullWidth>
                      <TextField
                        type="email"
                        label="Email Id"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        value={userDetail?.email}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            email: e.target.value,
                          })
                        }
                        placeholder="+add Your Email ID"
                        // InputProps={{
                        //   endAdornment: (
                        //     <InputAdornment position="end">
                        //       <IconButton style={{ fontSize: "12px" }}>
                        //         <span className="ml-1">Verify</span>
                        //       </IconButton>
                        //     </InputAdornment>
                        //   ),
                        // }}
                      />
                    </FormControl>
                    {/* First Name */}
                    <FormControl fullWidth>
                      <TextField
                        type="text"
                        label="Full Name"
                        value={userDetail.name}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            name: e.target.value,
                          })
                        }
                        InputLabelProps={{
                          shrink: true,
                        }}
                        placeholder="Full Name"
                      />
                    </FormControl>
                    {/* Gender */}
                    <FormControl fullWidth>
                      <FormLabel id="demo-controlled-radio-buttons-group">
                        Gender
                      </FormLabel>
                      <RadioGroup
                        row
                        aria-labelledby="demo-controlled-radio-buttons-group"
                        name="controlled-radio-buttons-group"
                        value={fields.gender || ""}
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
                              disabled={userDetail.gender != "MALE"}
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
                              disabled={userDetail.gender != "FEMALE"}
                            />
                          }
                          label="Female"
                          className="text-[#333] text-md"
                        />

                        <FormControlLabel
                          value="OTHERS"
                          control={
                            <Radio
                              sx={{
                                "& .MuiSvgIcon-root": {
                                  fontSize: 16,
                                },
                              }}
                              disabled={userDetail.gender != "OTHERS"}
                            />
                          }
                          label="Unknown"
                          className="text-[#333] text-md"
                        />
                      </RadioGroup>
                    </FormControl>
                  </div>
                  <div className="flex gap-8 items-center">
                    <button
                      className="bg-[#7878FF] text-white font-semibold px-6 py-3 rounded-2xl"
                      onClick={handleUserUpdate}
                    >
                      Update
                    </button>
                  </div>
                </div>
                {/* Biling Section -- Part 3 */}
                <div className=" bg-white p-8 rounded-xl shadow-md flex flex-col gap-10">
                  <div>
                    <h1 className="font-semibold text-2xl">Billing Details</h1>
                  </div>

                  <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
                    <FormControl fullWidth>
                      <TextField
                        type="text"
                        label="Address"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        value={userDetail.address}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            address: e.target.value,
                          })
                        }
                        placeholder="Enter Address"
                      />
                    </FormControl>

                    <FormControl fullWidth>
                      <TextField
                        type="number"
                        label="Postal Code"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        value={userDetail.postalCode}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            postalCode: e.target.value,
                          })
                        }
                        placeholder="Enter Pin Code"
                      />
                    </FormControl>
                    <FormControl fullWidth>
                      <TextField
                        label="State"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        value={userDetail.stateName}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            stateName: e.target.value,
                          })
                        }
                      />
                    </FormControl>

                    <FormControl fullWidth>
                      <TextField
                        label="City"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        value={userDetail.city}
                        onChange={(e) =>
                          setUserDetail({
                            ...userDetail,
                            city: e.target.value,
                          })
                        }
                      />
                    </FormControl>
                  </div>
                  <div className="flex gap-8 items-center">
                    <button
                      className="bg-[#7878FF] text-white font-semibold px-6 py-3 rounded-2xl"
                      onClick={handleUserUpdate}
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};
export default MyProfile;
