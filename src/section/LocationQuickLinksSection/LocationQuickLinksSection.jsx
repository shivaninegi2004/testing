"use client";
import Container from "@/components/Container/Container";
import LocationQuickLinks from "@/components/LocationQuickLinks/LocationQuickLinks";
import React from "react";
import { useSelector } from "react-redux";

const LocationQuickLinksSection = () => {
  const tripCode = useSelector((store) => store.tripReducer?.tripCode);
  return (
    <div className="pb-14">
      <Container>
        <div className="bg-[#ffffff] py-[60px] px-12 rounded-[12px]">
          <h2 className="text-[#000088] text-[28px] font-semibold mb-8 text-center">
            {tripCode == 3
              ? "Car Rental Services in India"
              : tripCode == 2
              ? "Airport Cabs in India"
              : tripCode == 1
              ? "Outstation Cabs in India"
              : "Outstation Cabs in India"}
          </h2>
          <LocationQuickLinks />
        </div>
      </Container>
    </div>
  );
};

export default LocationQuickLinksSection;
