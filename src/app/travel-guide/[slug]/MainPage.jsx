"use client";
import React, { useState, useEffect } from "react";
import ThingsToDoBanner from "@/section/ThingsToDo/ThingsToDoBanner";
import { BreadcrumbThings } from "@/components/Breadcrumb/Breadcrumb";
import TableOfContent from "@/section/ThingsToDo/TableOfContent";
import { ThingsToDo } from "@/section/ThingsToDo/ThingsToDo";
import axiosInstance from "@/lib/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import { baseUrl } from "@/baseUrl";
import axios from "axios";

const MainPage = ({ slug }) => {
  slug = decodeURIComponent(slug);
  const [thingData, setThingData] = useState([]);
  const dispatch = useDispatch();
  const [latlng, setlatlng] = useState({});
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/thingsToDo/getThingsAndPlacesToDoContent/${slug}`)
      .then((response) => {
        dispatch(hideLoader());
        setThingData(response.data.result);
      })
      .catch((err) => {
        console.log(err.response);
        dispatch(hideLoader());
      });
  }, [slug]);
  useEffect(() => {
    let query = slug.split("-");
    let searchQuery = query[query.length - 1];
    axios
      .get(
        `https://nominatim.openstreetmap.org/search?q=${searchQuery}&format=json`
      )
      .then((res) => setlatlng(res.data[0]))
      .catch((err) => console.log(err.response));
  }, [slug]);

  let schemaData = slug.includes("things-to-do")
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${thingData[0]?.metatitle} - WTicabs Travel Guide`,
        url: `https://www.wticabs.com/travel-guide/${slug}`,
        about: {
          "@type": "TouristDestination",
          touristType: "Travelers, Tourists, Culture Enthusiasts",
          name: `${
            String(thingData[0]?.cityName).charAt(0).toUpperCase() +
            String(thingData[0]?.cityName).slice(1)
          }`,
          description: `Explore the top things to do in ${
            String(thingData[0]?.cityName).charAt(0).toUpperCase() +
            String(thingData[0]?.cityName).slice(1)
          }, including historical landmarks, cultural sites, food experiences, and more.`,
          url: `https://www.wticabs.com/travel-guide/${slug}`,
          image:
            "https://www.wticabs.com:3001/global/app/v1/aws/getImage/offerimages/1737705681760_Things_to_Do_in_Delhi.png",
          geo: {
            "@type": "GeoCoordinates",
            latitude: latlng?.lat,
            longitude: latlng?.lon,
          },
        },
        publisher: {
          "@type": "Organization",
          name: "WTicabs",
          url: "https://www.wticabs.com/",
          logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
        },
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${thingData[0]?.metatitle} - WTicabs Travel Guide`,
        url: `https://www.wticabs.com/travel-guide/${slug}`,
        about: {
          "@type": "TouristDestination",
          touristType: "Travelers, Tourists, Culture Enthusiasts",
          name: `${
            String(thingData[0]?.cityName).charAt(0).toUpperCase() +
            String(thingData[0]?.cityName).slice(1)
          }`,
          description: `Discover the best places to visit in ${
            String(thingData[0]?.cityName).charAt(0).toUpperCase() +
            String(thingData[0]?.cityName).slice(1)
          }, from historical monuments to cultural attractions and vibrant markets.`,
          url: `https://www.wticabs.com/travel-guide/${slug}`,
          image: `${baseUrl?.baseUrl}${thingData[0]?.mainImg}`,
          geo: {
            "@type": "GeoCoordinates",
            latitude: latlng?.lat ?? "NA",
            longitude: latlng?.lon ?? "NA",
          },
        },
        publisher: {
          "@type": "Organization",
          name: "WTicabs",
          url: "https://www.wticabs.com/",
          logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
        },
      };
  return (
    <div className="mx-auto bg-[#fff] py-[60px]">
      {thingData.length > 0 && (
        <>
          <ScriptSchema schemaData={schemaData} />
          <ThingsToDoBanner data={thingData[0]} />
          <div className="bg-[#EDEDF3]">
            <BreadcrumbThings country={thingData[0].countryName} />
          </div>
          <TableOfContent data={thingData[0]} />
          <ThingsToDo />
        </>
      )}
    </div>
  );
};

export default MainPage;
