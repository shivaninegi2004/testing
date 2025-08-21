import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import React, { useEffect, useState } from "react";

const useGetSuggestedLocation = ({ tripCode }) => {
  const [popularAirport, setPopularAirport] = useState([]);
  const [popularCities, setPopularCities] = useState([]);
  const getSuggestedLocationHandler = async () => {
    try {
      const res = await getRecentMostSearches();
      if (res && res.success == true) {
        const { popularAirports = [], popularCities = [] } = res || {};

        setPopularAirport(popularAirports);
        setPopularCities(popularCities);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSuggestedLocationHandler();
  }, []);

  return {
    popularAirport,
    popularCities,
  };
};

export default useGetSuggestedLocation;
