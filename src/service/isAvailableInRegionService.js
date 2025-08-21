import axios from "axios";
import axiosInstance from "./axiosInstance";

export const isAvailableInRegionService = async (data) => {
  const credentials = btoa(`harsh:123`);
  const headers = {
    Authorization: `Basic ${credentials}`,
  };
  const apiEndPoint = `/global/app/v1/globalSearch/findCountryAndDateTime`;
  try {
    const res = await axiosInstance.post(apiEndPoint, data);
    // const res = await axios.post(
    //   `https://00c7-103-100-219-130.ngrok-free.app${apiEndPoint}`,
    //   data,
    //   { headers }
    // );
    return res;
  } catch (error) {
    console.log(error);
  }
};
