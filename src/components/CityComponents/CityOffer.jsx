"use client";
import Container from "@/components/Container/Container";
import OfferSlider from "@/components/OfferSlider/OfferSlider";
import axios from "axios";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";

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

const CityOffer = ({slug}) => {
  const [allOffer, setAllOffer] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/offers/getOffersByCountryOrCity?city=${slug}`)
      .then((response) => {
        dispatch(hideLoader());
        setAllOffer(response.data?.data);
     
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  }, []);
  return (
    <>
      <Container>
        <div className="w-full flex flex-col gap-6 pt-[40px] pb-[60px]">
          <h2 className="text-[#130B50] text-[32px] font-bold">
            The Best of {slug}
          </h2>
          <div className="w-full">
            <OfferSlider slidesPerView={3.8} allOffer={allOffer} />
          </div>
        </div>
      </Container>
    </>
  );
};

export default CityOffer;
