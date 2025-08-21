import Container from "@/components/Container/Container";
import React, { useEffect, useState } from "react";
import CarCardDetail from "../../components/CarCardDetail/CarCardDetail";
import WhatIncludedExcludedIndiaV2 from "../../components/WhatIncludedExcludedIndiaV2";
import ChooseExtrasIndia from "../../components/ChooseExtrasIndia";
import TripDetails from "../../components/TripDetails";
import PaymentCardIndia from "../../components/PaymentCard/PaymentCardIndia";
import useMakePaymentForIndia from "../../hooks/useMakePaymentForIndia";
import { useSelector } from "react-redux";
import { getFilteredExtrasId, getSumOfChooseExtra } from "@/utils/util";
import PageSkeleton from "@/app/cab-booking-details/pageSkeleton";

// sourceTitle={source.address || ""}
// destinationTitle={destination.address || ""}

const CabBookingDetailDesktopIndiaV2 = ({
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
  const totalFareAfterDisCount = grandTotalPayAmount; // TOTAL FARE SUM AFTER DISCOUNT ( LIKE COUPONS )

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

  const {
    isLoading,
    makePaymentForIndiaHandler,
    makePaymentForIndiaUsingWalletHandler,
  } = useMakePaymentForIndia({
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

  console.log(isAirportType, "isAirportType96");

  return (
    <section className="py-16 bg-[#EDEDF3]">
      {isLoadingPage ? (
        <PageSkeleton />
      ) : (
        <Container>
          <div className={`grid grid-cols-[68%_auto] gap-5`}>
            {/* LEFT SIDE CAR CARD ,( INCLUSIONS & EXCLUSIONS ) , CHOOSE EXTRA  TRIP DETAILS AND OFFSER */}

            <div className="flex flex-col gap-7">
              <CarCardDetail carDetailCardData={carDetailCardData} />
              <WhatIncludedExcludedIndiaV2
                totalKilometers={totalKilometers}
                inclusionsCharges={inclusionsCharges}
                exclusionsCharges={exclusionsCharges}
                per_km_extra_charge={per_km_extra_charge}
              />

              <ChooseExtrasIndia extraArray={extraArray} />

              <TripDetails
                sourceTitle={sourceTitle}
                destinationTitle={destinationTitle}
                isAirportType={isAirportType}
              />
            </div>

            {/* RIGHT SIDE PRICE AND OFFSER */}
            <div>
              <PaymentCardIndia
                isLoading={isLoading}
                paymentType={paymentType}
                amountNeedToPay={amountNeedToPay}
                discount={sellerDiscountIndia}
                inclusionsCharges={inclusionsCharges}
                tax={tax}
                driverCharge={total_driver_charges}
                baseFare={base_fare}
                chooseExtraIndia={chooseExtraIndia}
                fullPayAmount={fullPayAmount}
                partPayAmount={partPayAmount}
                handlePaymentTypeChange={handlePaymentTypeChange}
                onClickToMakePayment={makePaymentForIndiaHandler}
                makePaymentForIndiaUsingWalletHandler={
                  makePaymentForIndiaUsingWalletHandler
                }
                couponsList={couponsList}
              />
            </div>
          </div>
        </Container>
      )}
    </section>
  );
};

export default CabBookingDetailDesktopIndiaV2;
