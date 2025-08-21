import axiosInstance from "@/service/axiosInstance";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const useGetSingleInventoryDetailGlobal = ({}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [totalFareGlobal, setTotalFareGlobal] = useState(null);
  const [vehicleDetailsGlobal, setVehicleDetailsGlobal] = useState({});
  const [fareBreakUpDetailsGlobal, setfareBreakUpDetailsGlobal] = useState({});
  const [baseCurrencyGlobal, setBaseCurrencyGlobal] = useState("");

  const params = useParams();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));
  const { isGlobal, totalKilometers } = selectedQuery || {};

  const getInvertorySearchGlobal = async () => {
    setIsLoading(true);

    let url = `/global/app/v1/globalSearch/getFinalGlobalVehicleData`;
    try {
      const res = await axiosInstance.post(url, selectedQuery);

      console.log(res, "20");

      if (res.status === 200) {
        const { fareBreakUpDetails, totalFare, vehicleDetails, baseCurrency } =
          res.data.result || {};

        setfareBreakUpDetailsGlobal(fareBreakUpDetails || {});
        setTotalFareGlobal(totalFare);
        setVehicleDetailsGlobal(vehicleDetails);
        setBaseCurrencyGlobal(baseCurrency);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getInvertorySearchGlobal();
  }, []);
  return {
    isLoading: isLoading,
    totalFareGlobal: totalFareGlobal,
    totalKilometers,
    fareBreakUpDetailsGlobal,
    vehicleDetailsGlobal: vehicleDetailsGlobal,
    baseCurrencyGlobal: baseCurrencyGlobal,
    isGlobal,
  };
};

export default useGetSingleInventoryDetailGlobal;
