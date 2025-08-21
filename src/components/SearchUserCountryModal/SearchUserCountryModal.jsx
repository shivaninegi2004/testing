import React, { useEffect } from "react";
import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
// import countryList from "country-list";
import { useCookies } from "react-cookie";
import { Box, Divider, Modal } from "@mui/material";
import { getAllCountryAvailableService } from "@/lib/api_calls/searchInventory/api_calls_function";

import Image from "next/image";
import { availableCountry } from "./countryMap";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 1200,
  bgcolor: "white",
  outline: "none",
};

const SearchUserCountryModal = () => {
  const [cookies, setCookie, removeCookie] = useCookies([
    "availableBookingService",
  ]);

  // Get the country data
  const countries = availableCountry; // This returns an array of { code, name }

  const [isSelectedCountryModalOpen, setIsSelectedCountryModalOpen] =
    useState(false);

  const closeModalHandler = () => {
    setIsSelectedCountryModalOpen(false);
  };
  const openModalHandler = () => {
    setIsSelectedCountryModalOpen(true);
  };

  useEffect(() => {

    setTimeout(() => {
      if (!Boolean(cookies.selectedCountry)) {
        setIsSelectedCountryModalOpen(true);
      } else {
        setIsSelectedCountryModalOpen(false);
      }
    }, 2000);
  }, []);

  const selectedCountryHandler = (country) => {
    const now = new Date();
    const expireTime = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    setCookie("selectedCountry", country, {
      path: "/", // The cookie is accessible throughout the website
      expires: expireTime, // Expiry date for 2 weeks
    });

    closeModalHandler();

    window.location.reload();
  };

  return (
    <React.Fragment>
      <Modal
        open={isSelectedCountryModalOpen}
        onClose={closeModalHandler}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="rounded-[4px]">
          <div className="w-full py-6 px-8 rounded-[12px] bg-[#FFFFFF]">
            <div className="flex items-center flex-col w-full mb-3">
              <h3 className="text-[#000] font-semibold text-[24px]">
                Select Your Country
              </h3>
            </div>
            <Divider />
            <div className="grid grid-cols-4 gap-8 flex-wrap w-full mt-3 py-3">
              {countries.map((item, index) => {
                return (
                  <div
                    className="w-full"
                    key={index}
                    onClick={() => selectedCountryHandler(item)}
                  >
                    <div className="flex items-center justify-start p-3 border border-[#fff] hover:border-[#F3F3F3] rounded-[4px] shadow-[0px_4px_12px_0px_#0000001F] cursor-pointer bg-[#F9F9F9] hover:bg-white">
                      <div className="rounded-[4px]">
                        <img
                          src={item.flag.src}
                          width={60}
                          height={32}
                          className="rounded-[4px]"
                        />

                        {/* <span>{item.flag.src}</span> */}
                      </div>
                      <p className="text-[#333333] text-[16px] font-medium ms-2">
                        {item.CountryName}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Box>
      </Modal>
    </React.Fragment>
  );
};

export default SearchUserCountryModal;

{
  /* <div className="py-2 px-3 shadow-[rgba(17,_17,_26,_0.1)_0px_1px_0px]">
<h3 className="text-[16px] text-[#484848] font-semibold ">
  Select Country
</h3>
</div>
<div className="flex flex-col w-full h-[400px] overflow-y-scroll ">
{countries.flat(Infinity).map((item, index) => {
  return (
    <button
      onClick={() => selectedCountryHandler(item)}
      className="font-semibold text-[16px] flex justify-start items-center py-2 px-3 hover:bg-[#ff9a47] hover:rounded-[4px] w-full hover:text-[#fff] text-[#1a1a1a77] leading-[24px]"
    >
      {item.CountryName}
    </button>
  );
})}
</div> */
}
