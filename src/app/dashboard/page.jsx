"use client";
import React, { useEffect, useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useSearchParams } from "next/navigation";
import {
  addUserDetails,
  addUserInfo,
  logout,
} from "@/lib/features/slices/userFormSlice";
import {
  addUserDetailsOnLogin,
  updateUserLoginBool,
  setTokens,
} from "@/lib/features/slices/userFormSliceV2";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { decodeToken } from "@/utils/commonFunction";
import { setCookie } from "nookies";
import { useRouter } from "next/navigation";

const Page = () => {
  // const { token } = searchParams;
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  useEffect(() => {
    if (token) {
      let config = {
        method: "get",
        maxBodyLength: Infinity,
        url: `${baseUrl.baseUrl}/global/app/v1/authorization/validatePanelToken`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      //   {
      //     "isAuthorized": true,
      //     "newAccessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX29ial9pZCI6IjY3YWIxM2JjNjRiMjk4NmU1NWQ4MWY5ZSIsInVzZXJJRCI6IlVTSU5EMTczOTI2NDg5NzMzMiIsImNvbnRhY3QiOjYzODMwMTEzNzMsImVtYWlsSUQiOiJ2aWthc0B5b3BtYWlsLmNvbSIsInByb2ZpbGVJbWciOiIiLCJyb2xlIjoiVEEiLCJnZW5kZXIiOiJVTktOT1dOIiwiaWF0IjoxNzM5MzYwMDU1LCJleHAiOjE3NDA2NTYwNTV9.Q1e-Pi9p_unP4K-_m2k0843cCFhbuKRxLLrNkdmXtCM",
      //     "newRefreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX29ial9pZCI6IjY3YWIxM2JjNjRiMjk4NmU1NWQ4MWY5ZSIsInVzZXJJRCI6IlVTSU5EMTczOTI2NDg5NzMzMiIsImNvbnRhY3QiOjYzODMwMTEzNzMsImVtYWlsSUQiOiJ2aWthc0B5b3BtYWlsLmNvbSIsInVzZXJuYW1lIjoiVmlrYXMgSmFpc3dhciIsInByb2ZpbGVJbWciOiIiLCJyb2xlIjoiVEEiLCJnZW5kZXIiOiJVTktOT1dOIiwiaWF0IjoxNzM5Mjc0OTEyLCJleHAiOjE3NDA1NzA5MTJ9.utFkJm0igvN0p5swIens6ryWZopuXYEDcjdmy8eNF8k",
      //     "message": "Token validated successfully"
      // }
      dispatch(showLoader());
      axios
        .request(config)
        .then((res) => {
          // console.log(res.data);
          if (res.data.isAuthorized) {
            dispatch(hideLoader());
            dispatch(updateUserLoginBool(true));
            dispatch(
              setTokens({
                refreshToken: res.data.newRefreshToken,
                accessToken: res.data.newAccessToken,
              })
            );
            localStorage.setItem("refreshToken", res.data.newRefreshToken);
            localStorage.setItem("accessToken", res.data.newAccessToken);
            (async () => {
              const user = await decodeToken(res.data?.newAccessToken);
              // console.log(user);
              setCookie(null, "authToken", res.data?.newAccessToken, {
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
            })();
             router.push("/");
          }
        })
        .catch((error) => {
          console.log(error.response);
          dispatch(hideLoader());
          dispatch(logout());
          router.push("/");
        });
    } else {
      dispatch(hideLoader());
      router.push("/");
    }
  }, [token]);

  return (
    <div className="py-16">
      <h1 className="text-center mt-16">Redirecting...</h1>
    </div>
  );
};

export default Page;
