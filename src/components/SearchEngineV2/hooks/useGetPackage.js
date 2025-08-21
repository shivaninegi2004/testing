import axiosInstance from "@/lib/axiosInstance";
import { searchEngineMap } from "@/utils/searchEngineMap";

const { useState, useEffect } = require("react");

export const useGetPackages = ({ tripCode }) => {
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPackagesHandler = async () => {
     setIsLoading(true);
    try {

      // const res = await
      const res = await axiosInstance.get(
        "global/app/v1/inventory/getAllPackages"
      );
      const { data, status } = res;
      if (status == 200) {
        const pkgList = data.data.sort((a, b) => a.hours - b.hours);
        setPackages(pkgList);
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (tripCode && tripCode == searchEngineMap.HOURLY_RENTAl) {
      fetchPackagesHandler();
    }
  }, [tripCode]);

  return {
    packagesList: packages,
    isLoading: isLoading,
    error: error,
  };
};
