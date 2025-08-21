import PageSkeleton from "@/app/cab-booking-details/pageSkeleton";
import Container from "@/components/Container/Container";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import React, { useState } from "react";
import CarCardDetail from "../../components/CarCardDetail/CarCardDetail";
import CarCardDetailGlobal from "../../components/CarCardDetailGlobal";
import WhatIncludedExcludedGlobalV2 from "../../components/WhatIncludedExcludedGlobalV2";
import TripDetails from "../../components/TripDetails";
import ChooseExtrasGlobal from "../../components/ChooseExtrasGlobal";
import PaymentCardGlobal from "../../components/PaymentCard/PaymentCardGlobal";
import useMakePaymentForGlobal from "../../hooks/useMakePaymentForGlobal";
import { useSelector } from "react-redux";
import { getFilteredExtrasId, getSumOfChooseExtra } from "@/utils/util";

const CabBookingDetailDesktopGlobalV2 = ({
  isLoadingPage,
  carDetailCardData,
  extraArray,
  sourceTitle,
  destinationTitle,
  totalKilometers,
  tripType,
  inclusionsCharges,
  exclusionsCharges,
  waitingCharge,
  freeWaitingTime,
  waitingInterval,
  vehicleDetailsGlobal,
  fareBreakUpDetailsGlobal,
  totalFareGlobal,
  couponsList = couponsList,
  isAirportType,
}) => {
  const [paymentType, setPaymentType] = useState("FULL");

  const handlePaymentTypeChange = (e) => {
    setPaymentType(e.target.value);
  };

  const reservationGlobalSliceV2 = useSelector(
    (store) => store.reservationGlobalSliceV2
  );

  const { grandTotalPayAmount, chooseExtraGlobal, tax, sellerDiscountGlobal } =
    reservationGlobalSliceV2 || {};

  const totalFareAfterDisCount = grandTotalPayAmount; // TOTAL FARE SUM AFTER DISCOUNT ( LIKE COUPONS )
  const chooseExtraIdArr = getFilteredExtrasId(chooseExtraGlobal);
  const addonCharges = getSumOfChooseExtra(chooseExtraGlobal, 1);

  const { baseFare, destination, source } = fareBreakUpDetailsGlobal || {};

  const { isLoading, makePaymentForGlobalHandler } = useMakePaymentForGlobal({
    vehicleDetailsGlobal: vehicleDetailsGlobal,
    grandTotalAmount: grandTotalPayAmount,
    amountNeedToPay: totalFareAfterDisCount,
    addonCharges: addonCharges,
    chooseExtraIdArr: chooseExtraIdArr,
    sellerDiscountGlobal: sellerDiscountGlobal,
    fareBreakUpDetailsGlobal: fareBreakUpDetailsGlobal,
    paymentType: paymentType,
  });

  const amountNeedToPay = grandTotalPayAmount;
  const fullPayAmount = amountNeedToPay;

  return (
    <section className="py-16 bg-[#EDEDF3]">
      {isLoadingPage ? (
        <PageSkeleton />
      ) : (
        <>
          <Container>
            <div className={`grid grid-cols-[68%_auto] gap-5`}>
              {/* LEFT SIDE CAR CARD ,( INCLUSIONS & EXCLUSIONS ) , CHOOSE EXTRA  TRIP DETAILS AND OFFSER */}
              <div className="flex flex-col gap-7">
                <CarCardDetailGlobal carDetailCardData={carDetailCardData} />

                <WhatIncludedExcludedGlobalV2
                  inclusionsCharges={inclusionsCharges}
                  tripType={tripType}
                  exclusionsCharges={exclusionsCharges}
                  totalKilometers={totalKilometers}
                  waitingCharge={waitingCharge}
                  freeWaitingTime={freeWaitingTime}
                  waitingInterval={waitingInterval}
                />

                <ChooseExtrasGlobal extraArray={extraArray} />

                <TripDetails
                  sourceTitle={source}
                  destinationTitle={destination}
                  isAirportType={isAirportType}
                />
              </div>

              {/* RIGHT SIDE PRICE AND OFFSER */}
              <PaymentCardGlobal
                paymentType={paymentType}
                isLoading={isLoading}
                baseFare={baseFare}
                tax={tax}
                discount={sellerDiscountGlobal}
                totalFareGlobal={totalFareGlobal}
                chooseExtraGlobal={chooseExtraGlobal}
                onChange={handlePaymentTypeChange}
                fullPayAmount={fullPayAmount}
                amountNeedToPay={amountNeedToPay}
                couponsList={couponsList}
                onClickToMakePayment={makePaymentForGlobalHandler}
              />
            </div>
          </Container>
        </>
      )}
    </section>
  );
};

export default CabBookingDetailDesktopGlobalV2;
