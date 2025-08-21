import PageSkletionMobile from "@/app/cab-booking-details/pageSkletionMobile";
import React, { useState } from "react";
import CarCardDetail from "../../components/CarCardDetail/CarCardDetail";
import WhatIncludedExcludedIndiaV2 from "../../components/WhatIncludedExcludedIndiaV2";
import ChooseExtrasIndiaMobile from "../../components/ChooseExtrasIndiaMobile";
import TripDetails from "../../components/TripDetails";
import PaymentCartIndiaMobile from "../../components/PaymentCardMobile/PaymentCartIndiaMobile";
import useMakePaymentForIndia from "../../hooks/useMakePaymentForIndia";
import { getFilteredExtrasId, getSumOfChooseExtra } from "@/utils/util";
import { useSelector } from "react-redux";
import ApplyCouponPanelIndiaMobile from "../../components/ApplyCouponPanelIndiaMobile";

const CabBookingDetailMobileIndiaV2 = ({
  carDetailCardData,
  totalKilometers,
  inclusionsCharges,
  fareDetails,
  exclusionsCharges,
  per_km_extra_charge,
  extraArray = [],
  sourceTitle,
  destinationTitle,
  inventory,
  tripType,
  isLoadingPage, // IS
  couponsList = [],
  isAirportType,
}) => {
  const [paymentType, setPaymentType] = useState("FULL");

  const handlePaymentTypeChange = (e) => {
    setPaymentType(e.target.value);
  };

  const { selectedCurrency, multiplier } = useSelector(
    (store) => store.currencyReducer
  );

  const reservationIndiaSliceV2 = useSelector(
    (store) => store.reservationIndiaSliceV2
  );

  const {
    grandTotalPayAmount,
    discountedTotalPayAmount,
    chooseExtraIndia,
    sellerDiscountIndia,
    tax,
  } = reservationIndiaSliceV2 || {};

  const { base_fare, total_driver_charges } = fareDetails || {};

  const grandTotalAmount = grandTotalPayAmount; // GRAND TOTAL SUM OF ALL FARE COMPONENT
  const totalFareAfterDisCount = grandTotalPayAmount - sellerDiscountIndia; // TOTAL FARE SUM AFTER DISCOUNT ( LIKE COUPONS )

  const amountUserPaid = (paymentTypeValue) => {
    const amountObj = {
      PART: (totalFareAfterDisCount * 0.2).toFixed(2),
      FULL: totalFareAfterDisCount.toFixed(2),
    };
    return Number(amountObj[paymentTypeValue]);
  };

  const chooseExtraIdArr = getFilteredExtrasId(chooseExtraIndia);
  const addonCharges = getSumOfChooseExtra(chooseExtraIndia, 1);

  const fullPayAmount = amountUserPaid("FULL");
  const partPayAmount = amountUserPaid("PART");

  const amountNeedToPay = amountUserPaid(paymentType);

  let remainingAmount = fullPayAmount - partPayAmount; // REMAINING AMOUNT ( AMOUNT NEED TO COLLECT FROM DRIVER )

  if (paymentType === "FULL") {
    remainingAmount = 0;
  }

  const { isLoading, makePaymentForIndiaHandler } = useMakePaymentForIndia({
    addonCharges: addonCharges,
    carDetailCardData: carDetailCardData,
    grandTotalAmount: grandTotalAmount,
    amountNeedToPay: amountNeedToPay,
    sellerDiscountIndia: sellerDiscountIndia,
    chooseExtraIdArr,
    tax: tax,
    fareDetails: fareDetails,
    paymentType: paymentType,
    remainingAmount: remainingAmount,
    inventory,
    tripType,
  });

  return (
    <>
      <section className="py-16 bg-[#EDEDF3]">
        {isLoadingPage ? (
          <PageSkletionMobile />
        ) : (
          <>
            <div className="flex flex-col gap-3 w-full">
              <CarCardDetail carDetailCardData={carDetailCardData} />
              <WhatIncludedExcludedIndiaV2
                totalKilometers={totalKilometers}
                inclusionsCharges={inclusionsCharges}
                exclusionsCharges={exclusionsCharges}
                per_km_extra_charge={per_km_extra_charge}
              />
              <ChooseExtrasIndiaMobile extraArray={extraArray} />

              <ApplyCouponPanelIndiaMobile couponsList={couponsList} />
              <TripDetails
                sourceTitle={sourceTitle}
                destinationTitle={destinationTitle}
                isAirportType={isAirportType}
              />

              <PaymentCartIndiaMobile
                isLoading={isLoading}
                paymentType={paymentType}
                amountNeedToPay={amountNeedToPay}
                inclusionsCharges={inclusionsCharges}
                discount={sellerDiscountIndia}
                tax={tax}
                driverCharge={total_driver_charges}
                baseFare={base_fare}
                chooseExtraIndia={chooseExtraIndia}
                fullPayAmount={fullPayAmount}
                partPayAmount={partPayAmount}
                handlePaymentTypeChange={handlePaymentTypeChange}
                onClickToMakePayment={makePaymentForIndiaHandler}
              />
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default CabBookingDetailMobileIndiaV2;
