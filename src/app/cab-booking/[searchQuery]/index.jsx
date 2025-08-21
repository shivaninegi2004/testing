"use client";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import SearchQueryDeskTopV2 from "@/components/SearchQueryV2/SearchQueryDesktopV2";
import useDispatchBookingDetails from "@/components/SearchQueryV2/hooks/useDispatchBookingDetails";
import CabBookingInventoryIndiaPagesV2 from "./CabBookingInventoryPagesV2/CabBookingInventoryIndiaPage";
import SearchQueryMobV2 from "@/components/SearchQueryV2/SearchQueryMobV2";
import CabBookingInventoryGlobalPage from "./CabBookingInventoryPagesV2/CabBookingInventoryGlobalPage";
import axiosInstance from "@/lib/axiosInstance";
import {
  setBaseCurrency,
  setMultiplier,
} from "@/lib/features/slices/currencySlice";
import { useDispatch, useSelector } from "react-redux";
import { resetInitialStateThirdPage } from "@/lib/features/slices/reservationIndiaSliceV2";
import { resetInitialStateThirdPageGLobal } from "@/lib/features/slices/reservationGlobalSliceV2";

const CabBookingClientV2 = () => {
  useDispatchBookingDetails();
  const { searchQuery } = useParams();
  const searchQueryAsObj = JSON.parse(decodeURIComponent(searchQuery));
  const { isGlobal } = searchQueryAsObj || {};
  const { isMobile, isDesktop } = useWindowDimession();

  const currencyState = useSelector((store) => store.currencyReducer);
  const dispatch = useDispatch();

  const pagepadding = isDesktop ? "py-16" : "py-0";

  useEffect(() => {
    const fetchCurrencyMultiplier = async (baseCurrency, selectedCurrency) => {
      try {
        if (baseCurrency === selectedCurrency) {
          return 1; // No conversion needed if currencies are the same
        }
        let url = `/global/app/v1/currency/currencyConversion/${selectedCurrency}?baseCurrency=${baseCurrency}`;
        const response = await axiosInstance.get(url);
        const { currencyConverted, data, message } = response.data;

        if (!currencyConverted || message !== "success") {
          throw new Error("Currency conversion failed");
        }

        return data; // The multiplier (e.g., 87.18 for USD to INR)
      } catch (error) {
        console.error("Error fetching currency multiplier:", error.message);
        return 1; // Fallback value
      }
    };

    const fetchData = async () => {
      try {
        let newMultiplier;
        if (isGlobal) {
          dispatch(setBaseCurrency("USD"));
          newMultiplier = await fetchCurrencyMultiplier(
            "USD",
            currencyState.selectedCurrency
          );
          dispatch(setMultiplier(newMultiplier));

          // Assuming this is async
        } else {
          dispatch(setBaseCurrency("INR"));
          newMultiplier = await fetchCurrencyMultiplier(
            "INR",
            currencyState.selectedCurrency
          );
          dispatch(setMultiplier(newMultiplier));
          // Assuming this is async
        }
      } catch (error) {
        console.error("Error in useEffect:", error);
      } finally {
        // setIsPageLoading(false); // Reset loading state
      }
    };

    fetchData();
    // console.log();
  });

  useEffect(() => {
    dispatch(resetInitialStateThirdPage());
    dispatch(resetInitialStateThirdPageGLobal());
  }, []);

  return (
    <>
      <React.Fragment>
        <div className={`w-full mx-auto ${pagepadding} bg-[#EDEDF3]`}>
          {/* ================ SEARCH QUERY =============== */}
          <React.Fragment>
            {isDesktop === true && <SearchQueryDeskTopV2 />}
            {isMobile === true && <SearchQueryMobV2 />}
          </React.Fragment>

          <React.Fragment>
            {isGlobal ? (
              <CabBookingInventoryGlobalPage />
            ) : (
              <CabBookingInventoryIndiaPagesV2 />
            )}
          </React.Fragment>
        </div>
      </React.Fragment>
    </>
  );
};

export default CabBookingClientV2;
