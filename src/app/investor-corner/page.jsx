import React from "react";
import InverstorCorner from "./InvestorCorner";
// import AddIcon from "@mui/icons-material/Add";
// import RemoveIcon from "@mui/icons-material/Remove";

export const metadata = {
  title: "Investor corner - WTicabs",
  description: "",
  keywords: "",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/investor-corner",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Monthly Car Rental | Long Term Car Rental - WTicabs",
    description:
      "Looking for affordable monthly car rental services in India? Enjoy flexible plans, a wide range of vehicles, and hassle-free booking for personal or corporate needs. Rent a car monthly with ease and drive stress-free!",
    url: "https://www.wticabs.com/investor-corner",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Monthly Car Rental | Long Term Car Rental",
      },
    ],
  },
};
const page = () => {
  return (
    <>
      <InverstorCorner />
    </>
  );
};
export default page;
