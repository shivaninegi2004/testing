import React from "react";
import CouponsCard from "../CouponsCard/CouponsCard";
import { useSelector } from "react-redux";

const CouponsListContainer = ({ couponsList  , appliedCouponID }) => {
  

 
  return (
    <div>
      {Array.isArray(couponsList) &&
        couponsList.map((item, i) => {
          return (
            <CouponsCard
              item={item}
              key={i}
              appliedCouponID={appliedCouponID}
            />
          );
        })}
    </div>
  );
};

export default CouponsListContainer;
