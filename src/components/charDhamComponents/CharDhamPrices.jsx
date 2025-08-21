"use client"

import React, { useEffect, useState } from "react";
import Container from "@/components/Container/Container";
import Link from "next/link";
import axiosInstance from "@/service/axiosInstance";

const CharDhamPrices = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance('/global/app/v1/charDham/getPackages'); // Replace with your actual API endpoint
        // console.log("123456789",response);
        setPackages(response.data.result);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Container>
        <div className="py-10 px-4 text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-10 px-4 text-center">
        <h1 className="text-[20px] text-[#000000] mb-[29px] leading-[24px]">
          Char Dham Car Rental Package – Safe & Comfortable Pilgrimage by WTi
        </h1>
        <h2 className="md:text-[30px] text-[22px] font-semibold text-[#000088] mb-[29px] leading-[34px]">
          Explore the Starting Prices of Char Dham Cabs:
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-[20px] sm:text-[16px]">
            <thead className="bg-[#154780] text-white">
              <tr>
                <th className="border px-4 py-2 text-left md:text-[16px] text-[12px]">
                  Char Dham Packages
                </th>
                {packages.map((pkg) => (
                  <th key={pkg._id} className="border border-y px-4 py-2 md:text-[16px] text-[12px]">
                    {pkg.dham}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                  No. Of Days
                </td>
                {packages.map((pkg) => (
                  <td key={`days-${pkg._id}`} className="border px-0 py-0 md:text-[16px] text-[12px]">
                    <div className="flex">
                      {pkg.packages.map((dayPkg) => (
                        <div key={`${pkg._id}-${dayPkg.days}`} className="text-center px-4 py-2 grow border">
                          {dayPkg.days}
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              
              {['Sedan', 'SUV', 'Crysta'].map((carType) => (
                <tr key={carType}>
                  <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                    {carType}
                  </td>
                  {packages.map((pkg) => (
                    <td key={`${pkg._id}-${carType}`} className="border px-0 py-0 text-[#2F2F2F] font-normal md:text-[16px] text-[12px]">
                      <div className="flex">
                        {pkg.packages.map((dayPkg) => {
                          const price = dayPkg.pricing.find(p => p.type === carType);
                          return (
                            <div key={`${pkg._id}-${dayPkg.days}-${carType}`} className="text-center px-4 py-2 grow border">
                              ₹ {price?.rate.toLocaleString('en-IN')}*
                            </div>
                          );
                        })}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}

              <tr>
                <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                  *1 Dham - [Any 1 of the 4]
                </td>
                <td colSpan={3} className="border px-4 py-2 text-left text-[#2F2F2F] font-normal md:text-[16px] text-[12px]">
                  Badrinath, Kedarnath, Gangotri or Yamunotri
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                  *2 Dham - [Any 2 of the 4]
                </td>
                <td colSpan={3} className="border px-4 py-2 text-left text-[#2F2F2F] font-normal md:text-[16px] text-[12px]">
                  Badrinath, Kedarnath, Gangotri or Yamunotri
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                  *3 Dham - [Any 3 of the 4]
                </td>
                <td colSpan={3} className="border px-4 py-2 text-left text-[#2F2F2F] font-normal md:text-[16px] text-[12px]">
                  Badrinath, Kedarnath, Gangotri or Yamunotri
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 text-left text-[#2F2F2F] font-semibold md:text-[16px] text-[12px]">
                  *4 Dham - [All 4]
                </td>
                <td colSpan={3} className="border px-4 py-2 text-left text-[#2F2F2F] font-normal md:text-[16px] text-[12px]">
                  Badrinath, Kedarnath, Gangotri or Yamunotri
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <Link href="/">
            <button className="bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-white font-semibold px-6 py-2 rounded-full">
              EXPLORE CABS
            </button>
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default CharDhamPrices;