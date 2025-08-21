import indiaFlag from "../assets/image/Flag_of_India.png";
import uaeFlag from "../assets/image/Flag_of_the_United_Arab_Emirates.png";
import ukFlag from "../assets/image/Flag_of_the_United_Kingdom.png";
import globeIcon from "../assets/image/globe_icon.png";

export const searchEngineMap = {
  ONE_WAY: 0,
  TWO_WAY: 1,
  AIRPORT_TRANSFER: 2,
  HOURLY_RENTAl: 3,
};

export const userTypeMap = {
  NORMAL: "CUSTOMER",
  TRAVEL_AGENT: "TA",
  CORPORATE: "CORPORATE",
};

export const gateWayUsed = {
  RAZORPAY: 1,
  STRIPE: 0,
};

export const availableCountryService = {
  IND: {
    flag: indiaFlag.src,
  },
  GBR: {
    flag: ukFlag.src,
  },
  AE: {
    flag: uaeFlag.src,
  },
  GLOBAL: {
    flag: globeIcon.src,
  },
};

export const locationFieldType = {
  FROM: "FROM",
  DESTINATION: "DESTINATION",
};
export const dateFieldType = {
  START: "START",
  END: "END",
};
