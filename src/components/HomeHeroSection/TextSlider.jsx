"use client";
import React, { useState, useEffect } from "react";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import StarBorderPurple500OutlinedIcon from "@mui/icons-material/StarBorderPurple500Outlined";
import axiosInstance from "@/service/axiosInstance";
import { baseUrl } from "@/baseUrl";

// import Thumb from "@/assets/image/thumb_up.png";
const TextSlider = () => {
  const [featureText, setFeatureText] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/bookingEngine/getFeature/India`)
      .then((response) => {
        setFeatureText(response.data?.activeFeatures);
        // console.log(response.data?.activeFeatures);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="absolute right-[0%] -translate-x-[0%] -top-[40px] z-50 overflow-hidden w-[17%] ">
      {/* <>
        {featureText.length > 0 && (
          <div className="scrolling-words-container">
            <div className="scrolling-words-box">
              <ul className="scrolling-list text-[#565656]">
                {featureText?.map((item, i) => {
                  // console.log("----------",item)
                  return (
                    <li className="flex items-center gap-2" key={i}>
                      <img
                        src={baseUrl.baseUrl + item?.icon}
                        alt=""
                        style={{ height: "20px", width: "20px" }}
                      />
                      <span>{item?.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </> */}
      <></>
    </div>
  );
};

export default TextSlider;
