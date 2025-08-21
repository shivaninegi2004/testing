import { baseUrl } from "@/baseUrl";
import axios from "axios";
import axiosInstance from "../../service/axiosInstance";

// ************** getLocationHandler *****************

export const getLocationHandler = async (location, isMobileView) => {
  const apiEndPoint = `/global/app/v1/google/IND/${location}?isMobileView=${isMobileView}`;
  const credentials = btoa(`harsh:123`);
  const headers = {
    Authorization: `Basic ${credentials}`,
  };
  try {
    const result = await axiosInstance.post(apiEndPoint, location, {
      headers: headers,
    });
    return result;
  } catch (error) {
    console.log(error);
  }
};

// ************** getLocationLatLong *****************

export const getLocationLatLong = async (item) => {
  const apiEndPoint = `/global/app/v1/google/getLatLongChauffeur`;

  const data = {
    place_id: item.place_id,
  };

  if (item.lat === null && item.lng === null) {
    data.isLatLngAvailable = false;
  } else {
    data.isLatLngAvailable = true;
  }

  try {
    const latLongRes = await axiosInstance.post(apiEndPoint, data);

    return latLongRes;
  } catch (error) {
    console.log(error);
  }
};

export const findCountryDateAndTime = async (data) => {
  const apiEndPoint = `/global/app/v1/country/getCountryDateAndTime`;
  try {
    // const res = await axiosInstance.post(apiEndPoint, data);
    // return res;
  } catch (error) {
    console.log(error);
  }
};
