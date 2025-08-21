import React from "react";
import { useSelector } from "react-redux";
import SearchCouponFieldGLobal from "./SearchCouponField/SearchCouponField";
import CouponsListContainer from "../ApplyCouponPanelIndia/CouponsListContainer/CouponsListContainer";

const ApplyCouponPanelGlobal = ({ couponsList }) => {
  const appliedCoupons = useSelector(
    (store) => store.reservationGlobalSliceV2.appliedCouponsGlobal
  );

  const appliedCoupon = appliedCoupons && appliedCoupons?.length > 0 && appliedCoupons[0];
  const appliedCouponID =
    appliedCoupons && appliedCoupons.length > 0 ? appliedCoupons[0]?._id : "";

  const { codeName } = appliedCoupon || "";
  return (
    <>
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-[#000000]">Enter Coupon Code</h3>
        <SearchCouponFieldGLobal codeName={codeName} />

        <CouponsListContainer
          couponsList={couponsList}
          appliedCouponID={appliedCouponID}
        />
      </div>
    </>
  );
};

export default ApplyCouponPanelGlobal;
