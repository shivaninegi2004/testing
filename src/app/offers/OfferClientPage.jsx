"use client";
import Container from "@/components/Container/Container";
import React, { useState, useEffect } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import OfferBanner1 from "@/assets/image/OfferBanner1.svg";
import OfferBanner2 from "@/assets/image/OfferBanner2.svg";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import OfferCard from "@/components/OfferPageComponent/OfferCard";
import CircleIcon from "@mui/icons-material/Circle";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { Pagination, Stack } from "@mui/material";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/service/axiosInstance";

const OfferClientPage = () => {
  const [allOffer, setAllOffer] = useState([]);
  // console.log(allOffer)
  const dispatch = useDispatch();
  const [totalPage, setTotalPage] = useState(10);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };
  const handleCityChange = (city) => {
    setSelectedCity((prevCity) => (prevCity === city ? "" : city));
  };
  // const cities = [
  //   { name: "New York", id: 1 },
  //   { name: "Los Angeles", id: 2 },
  //   { name: "Chicago", id: 3 },
  //   { name: "Houston", id: 4 },
  //   { name: "Phoenix", id: 5 },
  // ];
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/offers/getAllOffers?page=${page}`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    dispatch(showLoader());

    axiosInstance
      .get(`/global/app/v1/offers/getAllOffers?page=${page}`)
      .then((response) => {
        dispatch(hideLoader());
        setAllOffer(response.data?.data);
        setTotalPage(response.data?.totalPages);
        // console.log(response.data);
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  }, [page]);
  useEffect(() => {
    if (allOffer.length > 0) {
      const uniqueLocationsSet = new Set(
        allOffer.flatMap((item) => [
          String(item.source)?.trim(),
          String(item.destination)?.trim(),
        ])
      );
      const uniqueCityArray = Array.from(uniqueLocationsSet);
      setCities(uniqueCityArray);
    }
  }, [allOffer.length]);

  const orderedPackets = [
    ...allOffer.filter(
      (packet) =>
        packet.source === selectedCity || packet.destination === selectedCity
    ),
    ...allOffer.filter(
      (packet) =>
        packet.source !== selectedCity && packet.destination !== selectedCity
    ),
  ];

  return (
    <>
      <div className="py-16 mx-auto bg-[#EDEDF3]">
        <Container>
          <div className="flex justify-between gap-7 mt-16  w-full">
            {/* left filter */}
            <div className="w-[240px] max-h-fit bg-white shadow-2xl rounded-[20px] p-6 flex flex-col -gap-1 ">
              <div className="flex justify-between ">
                <h2 className="text-[#130B50] text-xl font-bold">Filters</h2>
                <button className="text-[#6B6B6B] text-[14px] ">
                  Clear All
                </button>
              </div>
              <div className="w-full border-b border-[#D5D5D5] mt-2"></div>
              {/* Cities */}
              <div className="">
                <Accordion
                  defaultExpanded
                  sx={{
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    margin: "0px",
                    padding: "0px",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<KeyboardArrowDownIcon />}
                    aria-controls="cities-content"
                    id="cities-header"
                    sx={{
                      backgroundColor: "transparent",
                      padding: "0px",
                      margin: 0,
                    }}
                  >
                    <p className="text-lg font-semibold p-0 text-[#4B4B4B]">
                      Cities
                    </p>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      backgroundColor: "transparent",
                      padding: "0px",
                      margin: 0,
                    }}
                  >
                    {cities.map((city, i) => (
                      <p key={i}>
                        <FormControlLabel
                          key={i}
                          control={<Checkbox sx={{ margin: 0 }} />}
                          label={city}
                          className="text-md block"
                          checked={selectedCity === city}
                          onChange={() => handleCityChange(city)}
                        />
                      </p>
                    ))}
                  </AccordionDetails>
                </Accordion>
              </div>
              {/* Trending Offers */}
              {/* <div>
              <Accordion
                defaultExpanded
                sx={{
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  margin: "0px 0",
                  padding: "0px",
                }}
              >
                <AccordionSummary
                  expandIcon={<KeyboardArrowDownIcon />}
                  aria-controls="cities-content"
                  id="cities-header"
                  sx={{ backgroundColor: "transparent", padding: "0px 0px" }}
                >
                  <p className="text-lg font-semibold text-[#4B4B4B]">
                    Trending Offers
                  </p>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    backgroundColor: "transparent",
                    padding: "0px",
                    margin: 0,
                  }}
                >
                  {cities.map((city) => (
                    <FormControlLabel
                      key={city.id}
                      control={
                        <Checkbox
                          sx={{ margin: 0, padding: 1, display: "block" }}
                        />
                      }
                      label={city.name}
                      sx={{ margin: "0px 0px" }}
                      className="text-md block"
                    />
                  ))}
                </AccordionDetails>
              </Accordion>
            </div> */}
            </div>
            {/* Right Offers card */}
            <div className="w-full">
              <div>
                <h1 className="text-[28px] text-[#6F6F6F]">
                  <span className="text-[#130B50] font-semibold">
                    Ride More, Save More!
                  </span>{" "}
                  <span>Exclusive Deals Just for You</span>
                </h1>
              </div>

              {/* {i == 2 && (
                      <div className="grid grid-cols-2 col-span-3 gap-3 w-full h-48 ">
                        <div className="bg-white w-full h-[172px] rounded-xl overflow-hidden">
                          <img
                            src={OfferBanner1.src}
                            alt=""
                            className="object-cover h-full w-full"
                          />
                        </div>
                        <div className="bg-white w-full  h-[172px] rounded-xl overflow-hidden">
                          <img
                            src={OfferBanner2.src}
                            alt=""
                            className="object-cover h-full w-full"
                          />
                        </div>
                      </div>
                    )} */}

              {/* Cards */}
              <div className="grid grid-cols-3 gap-8 mt-5 w-full ">
                {orderedPackets?.map((item, i) => {
                  return (
                    <React.Fragment key={i}>
                      <OfferCard item={item} />
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="flex items-center justify-center mt-4">
                <Stack>
                  <Pagination
                    count={totalPage}
                    page={page}
                    onChange={handleChange}
                    sx={{
                      "& .Mui-selected": {
                        backgroundColor: "white",
                        borderRadius: "4px",
                        color: "black", // To make sure the text is visible on a white background
                      },
                      "& .MuiPaginationItem-root": {
                        backgroundColor: "white",
                        borderRadius: "4px",
                      },
                    }}
                  />
                </Stack>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default OfferClientPage;
