import EnglandFlagImg from "../../assets/image/united_kingdom_flag_img.svg";
import TurkeyFlagImg from "../../assets/image/turkey_flag_img.svg";
import ItalyFlagImg from "../../assets/image/italy_flag_img.svg";
import IndiaFlagImg from "../../assets/image/india_flag_img.svg";

export const availableCountry = [
  {
    offSet: "+00:00",
    utcTime: "2025-01-24T00:00:00Z",
    flag: EnglandFlagImg,
    countryCode: "GB",
    CountryName: "England",
    timeZone: "Europe/London",
    localTime: "Fri Jan 24 2025 00:00:00 GMT+0000 (Greenwich Mean Time)",
  },
  {
    offSet: "+03:00",
    utcTime: "2025-01-24T00:00:00Z",
    flag: TurkeyFlagImg,
    countryCode: "TR",
    CountryName: "Turkey",
    timeZone: "Europe/Istanbul",
    localTime: "Fri Jan 24 2025 03:00:00 GMT+0300 (Turkey Time)",
  },
  {
    offSet: "+01:00",
    utcTime: "2025-01-24T00:00:00Z",
    flag: ItalyFlagImg,
    countryCode: "IT",
    CountryName: "Italy",
    timeZone: "Europe/Rome",
    localTime: "Fri Jan 24 2025 01:00:00 GMT+0100 (Central European Time)",
  },
  {
    offSet: "+05:30",
    utcTime: "2025-01-24T00:00:00Z",
    flag: IndiaFlagImg,
    countryCode: "IN",
    CountryName: "India",
    timeZone: "Asia/Kolkata",
    localTime: "Fri Jan 24 2025 05:30:00 GMT+0530 (India Standard Time)",
  },
];
