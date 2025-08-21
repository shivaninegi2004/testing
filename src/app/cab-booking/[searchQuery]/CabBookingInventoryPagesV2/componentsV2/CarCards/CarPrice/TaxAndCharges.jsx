import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { useParams } from "next/navigation";
import React from "react";

const TaxAndCharges = ({ taxAndChargeText, isTravelAgent }) => {
  const params = useParams();
  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const { isGlobal } = searchQuery || {};
  return (
    <span className="flex gap-1 text-[14px] items-center text-[#979797]">
      {isGlobal ? (
        "All Inclusive"
      ) : (
        <>{<CurrencyConverter value={parseInt(taxAndChargeText)} />} (taxes)</>
      )}
    </span>
  );
};

export default TaxAndCharges;
