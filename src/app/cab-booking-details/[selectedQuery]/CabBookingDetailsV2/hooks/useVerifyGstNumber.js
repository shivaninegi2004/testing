import { addFieldOnChange } from "@/lib/features/slices/userFormSliceV2";
import axiosInstance from "@/service/axiosInstance";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const useVerifyGstNumber = ({}) => {
  const [gstNumberVal, setgstValNumber] = useState("");
  const [gstErrorMsg, setGstErrorMsg] = useState("");

  const dispatch = useDispatch();

  const setGstNumberValHanderl = (val) => {
    setgstValNumber(val);
  };

  const getAuthTokenToVerifyGstNumber = async () => {
    const body = {
      access_key: "4e5b0d7b-6029-488b-a386-fc3218e8c61d",
    };
    try {
      const res = await axiosInstance.post(`/global/app/v1/auth/token`, body);

      const { success, token } = res.data || {};
      if (res.status === 200 && res) {
        console.log(res, "res");
        getVerifiedGstNumer({ token, gstNumber: gstNumberVal });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const getVerifiedGstNumer = async ({ token, gstNumber }) => {
    const body = {
      gstin: gstNumber,
    };

    const headers = { headers: { Authorization: `Bearer ${token}` } };

    try {
      const res = await axios.post(
        `https://test.wticabs.com:5001/global/app/v1/eInvoiceRoute/checkAndVerifyGST`,
        body,
        headers
      );

      const { success, message } = res.data || {};
      if (res.status === 200) {
        if (success === true) {
          dispatch(
            addFieldOnChange({ name: "gstNumber", value: gstNumberVal })
          );
        }
      } else if (res.status === 400) {
        setGstErrorMsg(message || "");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (gstNumberVal.length === 15) {
      getAuthTokenToVerifyGstNumber();
    } else {
      if (gstNumberVal.length >= 15) {
        setGstErrorMsg("GST number can not be 15 more than 15 characters");
      } else if (gstNumberVal.length === 0) {
        setGstErrorMsg("");
      }
    }
  }, [gstNumberVal]);
  return {
    gstNumberVal: gstNumberVal,
    gstErrorMsg,
    setGstNumberValHanderl: setGstNumberValHanderl,
  };
};

export default useVerifyGstNumber;
