import React from "react";
import IndiaAdvertisement1 from "@/assets/image/india_1.png";
import IndiaAdvertisement2 from "@/assets/image/india_2.png";
import IndiaAdvertisement3 from "@/assets/image/india_3.png";
import IndiaAdvertisement4 from "@/assets/image/india_4.png";
import IndiaAdvertisement5 from "@/assets/image/india_5.png";
import IndiaAdvertisement6 from "@/assets/image/india_6.png";
import IndiaAdvertisement7 from "@/assets/image/india_7.png";
import UkAdvertisement1 from "@/assets/image/uk_1.png";
import UkAdvertisement2 from "@/assets/image/uk_2.png";
import UkAdvertisement3 from "@/assets/image/uk_3.png";
import UkAdvertisement4 from "@/assets/image/uk_4.png";
import UkAdvertisement5 from "@/assets/image/uk_5.jpeg";

const indiaAdvertisementArr = [
  IndiaAdvertisement1,
  IndiaAdvertisement2,
  IndiaAdvertisement3,
  IndiaAdvertisement4,
  IndiaAdvertisement5,
  IndiaAdvertisement6,
  IndiaAdvertisement7,
];
const ukAdvertisementArr = [
  UkAdvertisement1,
  UkAdvertisement2,
  UkAdvertisement3,
  UkAdvertisement4,
  UkAdvertisement5,
];

const AdvertisementBanner = ({ isGlobal }) => {
  const random0to4 = Math.floor(Math.random() * 5);
  const random0to7 = Math.floor(Math.random() * 7);
  return (
    <>
      <img
        // src={DiscountOfferImg.src}
        src={
          isGlobal
            ? ukAdvertisementArr[random0to4].src
            : indiaAdvertisementArr[random0to7].src
        }
        className="w-full rounded-[20px]"
        alt=""
      />
    </>
  );
};

export default AdvertisementBanner;
