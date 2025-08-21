import axiosInstance from "@/service/axiosInstance";
import axios from "axios";

export const getGlobalCouponCodes = async (url, body) => {
  const res = await axiosInstance.post(
    "global/app/v1/couponCodes/getGlobalCouponCodes",
    body
  );
  return res.data;
};

export const getRecentMostSearches = async (
  userObjID,
  currentCountry = "All"
) => {
  const res = await axiosInstance.get(
    `global/app/v1/popularCityRoute/mostSearchesApi/${"india"}?userObjID=${userObjID}`
  );
  return res.data;
};

export const getsearchEngineBgImage = async () => {
  const res = await axiosInstance.get(`global/app/v1/banner/getAllImages`);
  return res.data;
};

export const getAvailableCabServicesWithCountryCode = async (countryCode) => {
  const credentials = btoa(`harsh:123`);

  const res = await axios.get(
    `http://3.222.206.52:5000/global/app/v1/services/getServices/${countryCode}`,
    {
      headers: {
        Authorization: `Basic ${credentials}`, // Use "Authorization" as the header key
      },
    }
  );
  return res;
};

export const getAllCountryAvailableService = async () => {
  const credentials = btoa(`harsh:123`);

  const res = await axios.get(
    `http://3.222.206.52:5000/global/app/v1/serviceCountries/getServicesInCountry`,
    {
      headers: {
        Authorization: `Basic ${credentials}`, // Use "Authorization" as the header key
      },
    }
  );
  return res.data;
};

// https://3.222.206.52:5000/global/app/v1/services/getServices/Ind
