import axiosInstance from "@/service/axiosInstance";
import { userTypeMap } from "@/utils/searchEngineMap";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const useGetCoupons = ({}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [couponsList, getCouponsList] = useState([]);

  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType, user_obj_id } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const getGlobalCoupons = async () => {
    setIsLoading(true);
    const body = {
      userID: "",
      role: userType,
    };

    if (isTravelAgent) {
      body.userID = user_obj_id;
    }
    try {
      const res = await axiosInstance.post(
        `/global/app/v1/couponCodes/getGlobalCouponCodes`,
        body
      );

      console.log(res, "res18");

      if (res.status === 200) {
        const { data } = res.data || {};
        getCouponsList(data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getGlobalCoupons();
  }, []);

  return {
    isLoading,
    couponsList,
  };
};

export default useGetCoupons;
