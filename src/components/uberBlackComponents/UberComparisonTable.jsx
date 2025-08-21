"use client";
import React from "react";
import Container from "../Container/Container";

const features = [
  {
    feature: "Service Type",
    uberBlack: "Premium / Executive",
    uberXL: "Budget-friendly for groups",
  },
  {
    feature: "Vehicle Type",
    uberBlack:
      "High-end sedans/SUVs (e.g., Toyota Hyryder, Maruti Suzuki Ciaz, MG ZS EV)",
    uberXL: "Larger vehicles (e.g., SUVs/MPVs) with extra seating",
  },
  {
    feature: "Driver Profile",
    uberBlack: "Professional chauffeurs",
    uberXL: "Regular Uber drivers",
  },
  {
    feature: "Vehicle Standards",
    uberBlack:
      "Must meet strict quality, cleanliness & presentation guidelines",
    uberXL: "Clean and spacious, but not luxury-standard",
  },
  {
    feature: "Interior Experience",
    uberBlack: "Leather or premium upholstery, quiet cabin, VIP-level service",
    uberXL: "Comfortable but basic interior",
  },
  {
    feature: "Use Case",
    uberBlack:
      "Executive travel, airport pickups, business meetings, VIP transfers",
    uberXL: "Group travel, family outings, airport rides with luggage",
  },
  {
    feature: "Booking Platform",
    uberBlack: "Uber App (under Uber Black option)",
    uberXL: "Uber App (under UberXL option)",
  },
];

export default function UberComparisonTable() {
  return (
    <div className="md:py-[40px] py-[32px] bg-white md:px-0 px-[16px]">
      <Container >
      <div className="overflow-x-auto">
        <h2 className="font-bold text-[28px] text-[#130B50] text-center mb-[32px]">Uber Black vs UberXL: What’s the Difference?</h2>
        <table className="min-w-full border border-gray-300 rounded-lg shadow-lg text-left">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-4 font-semibold border">Feature</th>
              <th className="p-4 font-semibold border">Uber Black</th>
              <th className="p-4 font-semibold border">UberXL</th>
            </tr>
          </thead>
          <tbody>
            {features.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-gray-100" : "bg-white"}
              >
                <td className="p-4 font-medium text-gray-800 border">{row.feature}</td>
                <td className="p-4 text-gray-700 border">{row.uberBlack}</td>
                <td className="p-4 text-gray-700 border">{row.uberXL}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </Container>
    </div>
  );
}
