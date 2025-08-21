"use client"
import React from "react";
import Container from "../Container/Container";
import Link from "next/link";
import delhi from "@/assets/UberBlackImages/delhi.svg";
import mumbai from "@/assets/UberBlackImages/mumbai.svg";
import BLR from "@/assets/UberBlackImages/BLR.svg";

const cities = [
  {
    name: "delhi",
    image: delhi.src,
  },
  {
    name: "mumbai",
    image: mumbai.src,
  },
  {
    name: "bangalore",
    image: BLR.src,
  },
];

const UberBlackCities = () => {

  return (
    <Container>
      <div className="grid md:grid-cols-3 md:gap-10 gap-4 pb-[60px] md:px-0 px-[16px]">
        {cities.map((city) => (
          <Link href={`/${city.name}/uber-black-partner`}>
            <div className="overflow-hidden relative cursor-pointer">
              <img
                className="w-[373px] h-[200px] rounded-xl"
                src={city.image}
                alt={`${city.name} Uber Black`}
              />
                <p className="absolute !cursor-pointer w-[100%] text-center bottom-10 left-1/2 -translate-x-1/2 text-white font-semibold text-2xl">
                  {city.name.charAt(0).toUpperCase() + city.name.slice(1)}
                </p>
              </div>
          </Link>
        ))}
      </div>
    </Container>
  );
};

export default UberBlackCities;
