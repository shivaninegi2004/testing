"use client";
import React, { useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import { useDispatch } from "react-redux";
import {
  addUserDetails,
  addUserInfo,
  setTokens,
  setUserExist,
  logout,
} from "@/lib/features/slices/userFormSlice";
import { decodeToken } from "@/utils/commonFunction";
import axios from "axios";

const AuthProvider = ({ children }) => {
  let accessToken = localStorage.getItem("accessToken");
  let refreshToken = localStorage.getItem("refreshToken");
  
  const path = window.location.pathname;
// console.log(path);
  const dispatch = useDispatch();
  async function generateAccessToken() {
    let refreshConfig = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl.baseUrl}/global/app/v1/authorization/generateNewAccesTokenFromRefresh`,
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    };
    try {
      const res = await axios.request(refreshConfig);
      if (res.data.isAuthorized) {
        dispatch(setUserExist(true));
        dispatch(
          setTokens({
            refreshToken: refreshToken,
            accessToken: res.data.token,
          })
        );
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("accessToken", res.data.token);
        const user = await decodeToken(res.data?.token);
        // console.log(user);
        setCookie(null, "authToken", res.data?.token, {
          path: "/", // Allows cookie access for all paths
          maxAge: user.exp,
        });

        const info = {
          userName: user.username,
          userProfile: user.profileImg ?? "",
          number: user.contact,
          email: user.emailID,
          gender: user.gender ?? "",
        };

        const userDetails = {
          userId: user.userID,
          userObjId: user.user_obj_id,
          userType: user.role,
        };
        dispatch(addUserDetails({ userDetails: userDetails }));
        dispatch(addUserInfo({ info: info }));
      }
    } catch (err) {
      dispatch(logout());
      dispatch(setUserExist(false));
      dispatch(
        setTokens({
          refreshToken: "",
          accessToken: "",
        })
      );
      localStorage.setItem("refreshToken", null);
      localStorage.setItem("accessToken", null);
    }
  }

  useEffect(() => {
    // console.log(path, "path80", path.includes("/dashboard"));
    // console.log(accessToken, refreshToken)
    if (!(path.includes("/dashboard") ||  path.includes("/delete_account"))) {
      if (accessToken!=null || refreshToken!=null) {
        let config = {
          method: "get",
          maxBodyLength: Infinity,
          url: `${baseUrl.baseUrl}/global/app/v1/authorization/checkAccessTokenExpiry`,
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        };

        axios
          .request(config)
          .then((res) => {
            console.log(res.data.message);
          })
          .catch((error) => {
            if (!error.response.data.isValid) {
              generateAccessToken();
            }
            // console.log("Access Token is Expire  -  ", error.response);
          });
      }
    }
  }, [accessToken]);

  return <>{children}</>;
};

// const AuthProvider = ({ children }) => {
//   return <>{children}</>;
// }

export default AuthProvider;
