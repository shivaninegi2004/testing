"use client";
import React from "react";

// import Image from "next/image";
// import CarImg from "@/assets/image/myTripImages/CarImage.svg";
// import checkIcon from "@/assets/image/myTripImages/check_box.svg";
// import crossIcon from "@/assets/image/myTripImages/indeterminate_check_box.svg";

//   const rows = [
//     ["Mileage", "27 km/l (Hybrid)", "17 km/l (Petrol)", "–"],
//     ["Rear Seat Comfort", "✓ Spacious & high", "✓ Comfortable", "✓ Comfortable"],
//     ["Ground Clearance", "✓ SUV height", "✗ Low", "Medium"],
//     ["Luggage Capacity", "✓ High", "Medium", "✗ No"],
//     ["ESG Friendly", "✓ Yes (Hybrid)", "✗ No", "✗ No"],
//     ["Chauffeur Support", "✓ WTi-trained", "✓ WTi-trained", "✓ WTi-trained"],
//     ["Sustainability", "✓ Supports ESG", "✗", "✗"],
//   ];

const CarComparison = () => {
  const headers = ["Features", "HyRyder", "Honda City", "Ciaz"];
  const rows = [
    ["Mileage", "27 km/l (Hybrid)", "17 km/l (Petrol)", "–"],
    [
      "Rear Seat Comfort",
      "✓ Spacious & high",
      "✓ Comfortable",
      "✓ Comfortable",
    ],
    ["Ground Clearance", "✓ SUV height", "✗ Low", "Medium"],
    ["Luggage Capacity", "✓ High", "Medium", "✗ No"],
    ["ESG Friendly", "✓ Yes (Hybrid)", "✗ No", "✗ No"],
    ["Chauffeur Support", "✓ WTi-trained", "✓ WTi-trained", "✓ WTi-trained"],
    ["Sustainability", "✓ Supports ESG", "✗", "✗"],
  ];
  return (
    <div className="bg-[#EDEDF3] pb-[60px] max-md:pb-5 px-[20px] lg:px-[60px] text-center">
      <h4 className="text-[24px] text-[#7878FF] font-semibold mb-[12px]">
        Not Just a Ride. It&apos;s the Smarter Drive.
      </h4>
      <h2 className="text-[32px] max-md:text-[20px] font-semibold text-[#000000] mb-[40px]">
        Riding with WTIcabs means top-notch efficiency, <br /> comfort, and
        reliability — every single time.
      </h2>

      <div className="overflow-x-auto p-4 max-md:p-0">
        <table className="min-w-full text-left">
          <thead>
            <tr className="bg-[#7878FF] text-[#4b4b4b]">
              {headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-[28px] max-md:px-3 py-[24px] max-md:py-4 text-[32px] max-md:text-[18px] leading-[32px] border text-[#fff] border-gray-200 font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const bgColor = idx % 2 === 0 ? "bg-[#F6F6F9]" : "bg-[#F1F1FB]";
              return (
                <tr key={idx}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-[28px] max-md:px-3 font-bold text-[20px] max-md:text-[14px] leading-[32px] h-[80px] max-md:h-[44px] border border-white ${bgColor} ${
                        i === 0 ? "font-bold text-[#000]" : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarComparison;
