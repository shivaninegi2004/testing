import { getFilteredExtrasId, getSumOfChooseExtra } from "@/utils/util";
import { useSelector } from "react-redux";
import useMakePaymentForGlobal from "../../hooks/useMakePaymentForGlobal";
import PageSkletionMobile from "@/app/cab-booking-details/pageSkletionMobile";
import { useState } from "react";
import CarCardDetailGlobal from "../../components/CarCardDetailGlobal";
import WhatIncludedExcludedGlobalV2 from "../../components/WhatIncludedExcludedGlobalV2";
import ChooseExtrasGlobalMobile from "../../components/ChooseExtrasGlobalMobile";
import TripDetails from "../../components/TripDetails";
import PaymentCartGlobalMobile from "../../components/PaymentCardMobile/PaymentCardGlobalMobile";
import ApplyCouponPanelGlobalMobile from "../../components/ApplyCouponPanelGlobalMobile";

const CabBookingDetailMobileGlobalV2 = ({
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
  couponsList = [],
  isAirportType,
}) => {
  const [paymentType, setPaymentType] = useState("FULL");

  const handlePaymentTypeChange = (e) => {
    setPaymentType(e.target.value);
  };

  const { baseFare, destination, source } = fareBreakUpDetailsGlobal || {};

  const reservationGlobalSliceV2 = useSelector(
    (store) => store.reservationGlobalSliceV2
  );

  const { grandTotalPayAmount, chooseExtraGlobal, tax, sellerDiscountGlobal } =
    reservationGlobalSliceV2 || {};

  const totalFareAfterDisCount = grandTotalPayAmount; // TOTAL FARE SUM AFTER DISCOUNT ( LIKE COUPONS )
  const chooseExtraIdArr = getFilteredExtrasId(chooseExtraGlobal);
  const addonCharges = getSumOfChooseExtra(chooseExtraGlobal, 1);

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
    <>
      <section className="py-16 bg-[#EDEDF3]">
        {isLoadingPage ? (
          <PageSkletionMobile />
        ) : (
          <>
            <div className="flex flex-col gap-3 w-full">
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
              <ChooseExtrasGlobalMobile extraArray={extraArray} />

              <ApplyCouponPanelGlobalMobile couponsList={couponsList} />

              <TripDetails
                sourceTitle={source}
                destinationTitle={destination}
                isAirportType={isAirportType}
              />

              <PaymentCartGlobalMobile
                paymentType={paymentType}
                isLoading={isLoading}
                fullPayAmount={fullPayAmount}
                baseFare={baseFare}
                tax={tax}
                discount={sellerDiscountGlobal}
                totalFareGlobal={totalFareGlobal}
                chooseExtraGlobal={chooseExtraGlobal}
                amountNeedToPay={amountNeedToPay}
                onChange={handlePaymentTypeChange}
                onClickToMakePayment={makePaymentForGlobalHandler}
              />
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default CabBookingDetailMobileGlobalV2;
