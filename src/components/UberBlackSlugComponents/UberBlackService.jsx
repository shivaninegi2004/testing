"use client"
import React from "react";
import UberBlackCar from "@/assets/UberBlackImages/UberBlackCar.png";
import Container from "../Container/Container";
import { useParams } from "next/navigation";
import { capitalizeWords } from "@/utils/commonFunction";

export default function UberBlackService() {
    const { slugCity } = useParams();
  const formattedSlugCity = capitalizeWords(slugCity);

    const Image = {
      backgroundImage: `url(${UberBlackCar.src})`,
    };
  return (
    <div className="bg-gray-100 md:py-16 py-[32px] px-[16px] md:px-0">
      <Container>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-[28px] font-bold text-gray-900 mb-6 leading-snug">
            Uber Black Service Partner in {formattedSlugCity}
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            We proudly operate as an officially authorized Uber Black fleet partner,
            aligned with Uber’s highest standards for:
          </p>

          <ul className="space-y-6">
            <li className="flex items-start">
              <span className="text-2xl mr-3">🚘</span>
              <div>
                <h4 className="font-semibold text-gray-800">Vehicle Quality</h4>
                <p className="text-gray-600 text-sm">
                  Spotless, executive-grade interiors and high-performance standards.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">🧑‍✈️</span>
              <div>
                <h4 className="font-semibold text-gray-800">Driver Conduct</h4>
                <p className="text-gray-600 text-sm">
                  Professionally trained chauffeurs offering discreet and courteous service.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-3">🔐</span>
              <div>
                <h4 className="font-semibold text-gray-800">Privacy & Safety</h4>
                <p className="text-gray-600 text-sm">
                  Each ride guarantees confidentiality, security, and premium experience.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="w-full h-[300px] md:h-[370px] rounded-2xl shadow-lg bg-cover bg-center" style={Image}>
        </div>
      </div>
      </Container>
    </div>
  );
}
