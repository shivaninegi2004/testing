import React from "react";
import CouponsCard from "../../ApplyCouponPanelIndia/CouponsCard/CouponsCard";

const CouponsListContainer = ({ couponsList , appliedCouponID }) => {
  return (
    <div>
      {couponsList.map((item, i) => {
        return <CouponsCard item={item} key={i} appliedCouponID ={appliedCouponID}/>;
      })}
    </div>
  );
};

export default CouponsListContainer;
