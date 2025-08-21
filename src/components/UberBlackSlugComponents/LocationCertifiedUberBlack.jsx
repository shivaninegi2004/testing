"use client";
import React from "react";
import { useParams } from "next/navigation";
import { capitalizeWords } from "@/utils/commonFunction";

import delhiImage from "@/assets/UberBlackImages/delhi_content.svg";
import mumbaiImage from "@/assets/UberBlackImages/mumbai_content.svg";
import bangaloreImage from "@/assets/UberBlackImages/bangalore_content.svg";

const cityContentMap = {
  delhi: {
    image: delhiImage,
    description1: (
        <>
          As a trusted <strong>Uber Black service provider in Delhi</strong>, FleetPro brings you the perfect blend of luxury, reliability, and professionalism. Whether you're heading to an important meeting or need a seamless airport transfer, our premium fleet is designed to deliver a first-class experience every time. Each vehicle is Uber Black-approved, offering executive-grade interiors, smooth rides, and all the comfort you expect from a top-tier mobility solution.
        </>
      ),
    description2: `Our chauffeurs are professionally trained, well-groomed, and committed to delivering discreet, courteous service. From timely pickups to tailored travel experiences, we ensure every ride reflects the high standards of the Uber Black brand. Choose FleetPro for a sophisticated travel experience in Delhi—where luxury meets dependability on every trip.`,
  },
  mumbai: {
    image: mumbaiImage,
    description1: (
        <>
          As a leading <strong>Uber Black service provider in Mumbai</strong>, FleetPro offers premium ride experiences tailored for business professionals, frequent travelers, and anyone who values luxury and reliability. Our Uber Black-certified fleet includes high-end vehicles with plush interiors, smooth performance, and on-board amenities—perfect for navigating Mumbai’s fast-paced lifestyle in comfort and style.
        </>
      ),
    description2: `With professionally trained chauffeurs and a commitment to punctuality, FleetPro ensures a seamless journey whether you're heading to the airport, a corporate event, or a client meeting. We combine the exclusivity of Uber Black with the service excellence of FleetPro—making us the preferred choice for premium mobility in Mumbai.`,
  },
  bangalore: {
    image: bangaloreImage,
    description1: (
        <>
          FleetPro is your trusted <strong>Uber Black service provider in Bangalore</strong>, delivering luxury travel experiences for professionals, executives, and discerning travelers. Our premium fleet meets Uber Black’s highest standards, featuring elegant interiors, top-tier performance, and a smooth, comfortable ride—ideal for Bangalore’s corporate hubs and business districts.
        </>
      ),
    description2: `Every journey is powered by well-trained, courteous chauffeurs who prioritize punctuality and professionalism. Whether it’s airport transfers, high-profile meetings, or citywide travel, FleetPro ensures you arrive in style and comfort. Experience the perfect blend of sophistication and service with Uber Black rides, exclusively managed by FleetPro in Bangalore.`,
  },
};

const LocationCertifiedUberBlack = () => {
  const { slugCity } = useParams();
  const cityKey = slugCity?.toLowerCase();

  const cityData = cityContentMap[cityKey] || cityContentMap["delhi"]; 
  const formattedSlugCity = capitalizeWords(cityKey || "Delhi");

  return (
    <div className="bg-white px-[16px] md:px-16 md:py-[60px] py-[32px]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        <div className="w-full relative rounded-2xl overflow-hidden">
          <img
            src={cityData.image.src}
            alt={`Uber Black Fleet in ${formattedSlugCity}`}
            className="w-full md:h-[345px] h-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-[16px] md:text-[24px] font-bold text-black mb-4">
            Premium Uber Black Service Partner in {formattedSlugCity}
          </h2>
          <p className="text-gray-700 leading-relaxed md:mb-4 mb-0">
            {cityData.description1}
          </p>
          <p className="text-gray-700 leading-relaxed md:mb-4 mb-0">
            {cityData.description2}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationCertifiedUberBlack;

