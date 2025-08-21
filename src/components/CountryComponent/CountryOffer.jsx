"use client";
import Container from "@/components/Container/Container";
import OfferSlider from "@/components/OfferSlider/OfferSlider";
import axios from "axios";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";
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

const CountryOffer = ({ slug }) => {
  const [allOffer, setAllOffer] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    // let config = {
    //   method: "get",
    //   maxBodyLength: Infinity,
    //   url: `https://282e-103-100-219-130.ngrok-free.app/global/app/v1/offers/getOffersByCountryOrCity?country=${slug}`,
    //   headers: {
    //     Authorization: "Basic aGFyc2g6MTIz",
    //     "ngrok-skip-browser-warning": "69420",
    //   },
    // };
    axiosInstance
      .get(`/global/app/v1/offers/getOffersByCountryOrCity?country=${slug}`)
      .then((response) => {
        dispatch(hideLoader());
        setAllOffer(response.data?.data);
        // console.log(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [slug]);
  return (
    <>
    {allOffer.length>0 &&  <Container>
        <div className="w-full flex flex-col items-center gap-6">
          <h2 className="text-[#130B50] text-[32px] font-semibold">
            The Best of{" "}
            <span className={slug.length > 3 ? "capitalize" : "uppercase"}>
              {slug}
            </span>
          </h2>
          <div className="w-full">
            <OfferSlider slidesPerView={3.8} allOffer={allOffer} />
          </div>
        </div>
      </Container>}
    </>
  );
};

export default CountryOffer;
