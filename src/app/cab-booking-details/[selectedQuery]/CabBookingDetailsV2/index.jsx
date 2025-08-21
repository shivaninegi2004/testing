"use client";
import React, { useEffect } from "react";
import CabBookingDetailsIndiaV2 from "./CabBookingDetailsIndiaV2";
import { useParams } from "next/navigation";
import CabBookingDetailsGlobalV2 from "./CabBookingDetailsGlobalV2";
import { hideLoader, showLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";

const CabBookingDetailsV2 = () => {
  const params = useParams();
  const dispatch = useDispatch();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));

  const { isGlobal } = selectedQuery || {};

  useEffect(() => {
    dispatch(hideLoader());
  }, []);

  return (
    <div>
      {/* FOR INDIA */}
      {isGlobal === false && <CabBookingDetailsIndiaV2 />}

      {/* FOR GLOBAL */}
      {isGlobal === true && <CabBookingDetailsGlobalV2 />}
    </div>
  );
};

export default CabBookingDetailsV2;
