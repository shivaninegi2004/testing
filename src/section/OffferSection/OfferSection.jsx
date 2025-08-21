"use client";
import { baseUrl } from "@/baseUrl";
import Container from "@/components/Container/Container";
import OfferSlider from "@/components/OfferSlider/OfferSlider";
import axiosInstance from "@/service/axiosInstance";
import axios from "axios";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";


// const offerArr = ["All", "Hourly rentals", "Jagannath Yatra", "Kawad Yatra"];
const offerArr = [
  {
    text: "All",
    value: "ALL",
    selectedNumber: 0,
  },
  {
    text: "Outstation One Way",
    value: "ONE_WAY",
    selectedNumber: 1,
  },
  {
    text: "Outstation Round Trip",
    value: "ROUND_TRIP",
    selectedNumber: 2,
  },

  {
    text: "Airport",
    value: "AIRPORT",
    selectedNumber: 3,
  },
  {
    text: "Hourly Rentals",
    value: "HOURLY_RENTALS",
    selectedNumber: 4,
  },
];

const OfferSection = () => {
  const [selectedOption, setSelectedOption] = useState(offerArr[0]);
  const [allOffer, setAllOffer] = useState([]);
  const [filteredOffers, setFilteredOffers] = useState([]);

  const tripCode = useSelector((store) => store.tripReducer.tripCode);

  useEffect(() => {
    const tripType =
      tripCode == 3
        ? "LOCAL_RENTAL"
        : tripCode == 2
        ? "AIRPORT"
        : tripCode == 1
        ? "ROUND_TRIP"
        : "ONE_WAY";

    axiosInstance
      .post("/global/app/v1/offers/getAllOffersByCriteria", {
        tripType: tripType,
      })
      .then((response) => {
        setAllOffer(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [tripCode]);

  // useEffect(() => {
  //   if (selectedOption.value === "ALL") {
  //     setFilteredOffers(allOffer);
  //   } else {
  //     const filtered = allOffer.filter(
  //       (offer) => offer.tripType === selectedOption.value
  //     );
  //     setFilteredOffers(filtered);
  //   }
  // }, [selectedOption, allOffer]);

  useEffect(() => {
    // if (selectedOption.value !== "All") {
    // }
    let selectedOffers = allOffer.filter(
      (item) => item.tripType == selectedOption.value
    );
    let unSelectedOffers = allOffer.filter(
      (item) => item.tripType !== selectedOption.value
    );

    setFilteredOffers([...selectedOffers, ...unSelectedOffers]);
  }, [selectedOption, allOffer]);

  return (
    <>
      <Container>
        {allOffer?.length > 0 && (
          <div className="w-full flex flex-col items-center gap-6">
            <h2 className="text-[#000088] text-[28px] font-semibold">
              Offers for you
            </h2>
            <div className="w-full flex gap-3 mb-8 justify-between items-start">
              <div className="flex gap-3">
                {/* {offerArr.map((item, index) => {
                  return (
                    <OfferOption
                      item={item}
                      key={index}
                      i={index}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                    />
                  );
                })} */}

                {offerArr.map((item, index) => {
                  return (
                    <OfferOption
                      item={item}
                      key={index}
                      i={index}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                    />
                  );
                })}
              </div>
              <div>
                <Link href="/offers" className="text-blue-800">
                  View All
                </Link>
              </div>
            </div>
            <div className="w-full">
              <OfferSlider slidesPerView={3.8} allOffer={filteredOffers} />
            </div>
          </div>
        )}
      </Container>
    </>
  );
};

export default OfferSection;

const OfferOption = (props) => {
  const { item, i, selectedOption, setSelectedOption } = props;
  return (
    <>
      <div
        className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
          selectedOption.selectedNumber == item.selectedNumber
            ? "primary_gradient_color"
            : "bg-white"
        }`}
        onClick={() => setSelectedOption(item)}
      >
        <span
          className={`${
            selectedOption.selectedNumber == item.selectedNumber
              ? "text-[#fff]"
              : "text-[#969696]"
          } text-[16px] font-medium`}
        >
          {item?.text}
        </span>
      </div>
    </>
  );
};
