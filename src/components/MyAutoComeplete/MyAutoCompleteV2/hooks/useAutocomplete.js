import { useEffect, useState } from "react";
import { getLocationHandler } from "@/lib/api_calls/google_api_call";

export const useAutocomplete = ({}) => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState([]);
  console.log("query", query);
  const getLocationOnType = async (queryStr) => {
    try {
      const res = await getLocationHandler(queryStr, false);
      const { result, success } = res?.data;
      if (success) {
        setLocation(result);
      }
    } catch (error) {
      console.log(error?.message, "error");
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      if (query != "") {
        getLocationOnType(query);
      }
    }, 500);
    return () => clearTimeout(id);
  }, [query]);

  return { query, setQuery, location };
};
