import Container from "@/components/Container/Container";
import carPromotionalImage from "@/assets/image/carPromotionalImg.png";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import React from "react";
import BookingCard from "../components/BookingCard";

const BookingConfirmedPageDesktop = ({
  bookingSummaryData,
  bookingPickUpData,
  bookingDropData,
  trip_type,
  carImageUrl
}) => {
  const { isDesktop } = useWindowDimession();

  return (
    <section className="bg-[#EDEDF3] py-16 px-3">
      <Container>
        <div className={`grid ${isDesktop ? "grid-cols-[8fr_4fr] " : "grid-cols-1"}  py-8 gap-8 w-full`}>
          <BookingCard
            bookingSummaryData={bookingSummaryData}
            bookingPickUpData={bookingPickUpData}
            bookingDropData={bookingDropData}
            trip_type={trip_type}
            carImageUrl ={carImageUrl}
          />

          {/*  */}

          {isDesktop && (
            <React.Fragment>
              <div className="flex flex-col gap-6">
                <img
                  src={carPromotionalImage.src}
                  alt="Car Offer Promotion"
                  className="bg-white h-[602px] rounded-[12px] w-full object-cover shadow-[0px_3px_24px_0px_#0000001F]"
                />
                <div className="h-[300px] rounded-[12px] w-full bg-white flex flex-col gap-4 items-start justify-center pl-[10%]">
                  <div className="text-[#000000] text-[20px] font-bold ">
                    Need Help ?
                  </div>
                  <div className="w-[60%] h-[1px] bg-[#D6D6D6] opacity-50"></div>
                  {[1, 2, 3].map((index) => {
                    return (
                      <div key={index} className="flex gap-2">
                        <img src="" alt="" />{" "}
                        <div className="flex flex-col">
                          <span className="font-bold text-[#474747] text-[16px]">
                            Start a chat
                          </span>
                          <span className="text-[#585858] text-[14px]">
                            We are always online
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </React.Fragment>
          )}
        </div>
      </Container>
    </section>
  );
};

export default BookingConfirmedPageDesktop;
