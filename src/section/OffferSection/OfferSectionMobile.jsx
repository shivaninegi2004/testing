"use client";
import { baseUrl } from "@/baseUrl";
import Container from "@/components/Container/Container";
import OfferSlicerMobile from "@/components/OfferSlider/OfferSlicerMobile";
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
    text: "Out Station One Way",
    value: "ONE_WAY",
    selectedNumber: 1,
  },
  {
    text: "Out Station Round Trip",
    value: "ROUND_TRIP",
    selectedNumber: 2,
  },

  {
    text: "Airport",
    value: "AIRPORT",
    selectedNumber: 3,
  },
  {
    text: "Hourly rentals",
    value: "HOURLY_RENTALS",
    selectedNumber: 4,
  },
];

const OfferSectionMobile = () => {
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

  useEffect(() => {
    if (selectedOption.value === "ALL") {
      setFilteredOffers(allOffer);
    } else {
      const filtered = allOffer.filter(
        (offer) => offer.tripType === selectedOption.value
      );
      setFilteredOffers(filtered);
    }
  }, [selectedOption, allOffer]);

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
    <div className="w-full px-3 mt-14">
      {allOffer?.length > 0 && (
        <div className="w-full flex flex-col items-start gap-2">
          <div className="flex justify-between items-center w-full">
            <div className="bg-gradient-to-r from-[#6420AA] to-[#FF3EA5] rounded-bl-[2px] rounded-br-[12px] rounded-t-[12px] py-1 px-2">
              <h2 className="text-[#FFFFFF] text-[16px] font-semibold">
                Offers for you
              </h2>
            </div>
            {/* <div>
              <Link href="/offers" className="text-blue-800">
                View All
              </Link>
            </div> */}
          </div>

          <div className="w-full flex gap-3 justify-between items-start overflow-x-scroll">
            <div className="flex gap-3 my-5">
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
          </div>
          <div className="w-full">
            <OfferSlicerMobile slidesPerView={1.1} allOffer={filteredOffers} />
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferSectionMobile;

const OfferOption = (props) => {
  const { item, i, selectedOption, setSelectedOption } = props;
  return (
    <>
      <div
        className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
          selectedOption.selectedNumber == item.selectedNumber
            ? "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]"
            : "bg-white"
        }`}
        onClick={() => setSelectedOption(item)}
      >
        <span
          className={`${
            selectedOption.selectedNumber == item.selectedNumber
              ? "text-[#fff]"
              : "text-[#969696]"
          } text-[16px] font-medium whitespace-nowrap`}
        >
          {item?.text}
        </span>
      </div>
    </>
  );
};
