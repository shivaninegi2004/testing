import React from "react";
import CouponsListContainer from "./CouponsListContainer/CouponsListContainer";
import { useSelector } from "react-redux";
import SearchCouponField from "../ApplyCouponPanelIndia/SearchCouponField/SearchCouponField";

const ApplyCouponPanelIndiaMobile = ({ couponsList = [] }) => {
  const appliedCoupons = useSelector(
    (store) => store.reservationIndiaSliceV2.appliedCoupons
  );

  const appliedCoupon = appliedCoupons && appliedCoupons?.length > 0 && appliedCoupons[0];
  const appliedCouponID =
    appliedCoupons && appliedCoupons?.length > 0 ? appliedCoupons[0]?._id : "";

  const { codeName } = appliedCoupon || "";
  return (
    <div className="flex flex-col gap-2 bg-white px-3 py-4">
      <h3 className="font-semibold text-[#000000]">Enter Coupon Code</h3>

      <SearchCouponField codeName={codeName} />

      <CouponsListContainer
        couponsList={couponsList}
        appliedCouponID={appliedCouponID}
      />
    </div>
  );
};

export default ApplyCouponPanelIndiaMobile;
