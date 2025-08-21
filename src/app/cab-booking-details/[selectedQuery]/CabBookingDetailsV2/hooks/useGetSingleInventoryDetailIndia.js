import axiosInstance from "@/lib/axiosInstance";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const useGetSingleInventoryDetailIndia = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [inventory, setInventory] = useState({});
  const [tripType, setTripType] = useState({});
  const [error, seteError] = useState(null);
  const params = useParams();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));

  const getInvertorySearchIndia = async () => {
    // if (userType == userTypeMap.TRAVEL_AGENT) {
    //   selectedQuery.user_id = userObjId || null;
    // }
    setIsLoading(true);

    let url = `/global/app/v1/globalSearch/getFinalGlobalVehicleData`;
    try {
      const res = await axiosInstance.post(url, selectedQuery);

      if (res.status == 200) {
        const { inventory, offerObject, tripType } = res?.data.result || {};

        setInventory(inventory);
        setTripType(tripType);
      }
    } catch (error) {
      console.log(error, "90");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getInvertorySearchIndia();
  }, []);

  return {
    isLoading: isLoading,
    error: error,
    inventory: inventory,
    tripType: tripType,
  };
};

export default useGetSingleInventoryDetailIndia;
