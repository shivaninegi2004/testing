import axiosInstance from "@/lib/axiosInstance";
import axios from "axios";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const useReservationAndReceipt = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({});

  const params = useParams();
  const searchParams = useSearchParams(); // query string

  const orderId = params.orderId; // ✅ already correct
  const role = searchParams.get("role"); // ✅ extract query
  const gatewayUsed = searchParams.get("gatewayUsed");

  const getReservationReceiptHandler = async () => {
    let url = `/global/app/v1/chaufferReservation/getConfirmedReservationAndReceipts/${orderId}?role=${role}&gatewayUsed=${gatewayUsed}`;
    try {
      const credentials = btoa(`harsh:123`);

      const res = await axiosInstance.get(url);

      if (res.status === 200) {
        const { result } = res.data || {};
        setBookingDetails(result[0] || {});
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getReservationReceiptHandler();
  }, []);

  return {
    isLoading: isLoading,
    bookingDetails: bookingDetails,
  };
};

export default useReservationAndReceipt;
