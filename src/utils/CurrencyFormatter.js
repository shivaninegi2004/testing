import React from "react";

/**
 * Reusable Currency Formatter Component
 * @param {number} amount - The numeric amount to format.
 * @param {string} [currency="INR"] - The currency code (e.g., "INR", "USD").
 * @returns {JSX.Element} - The formatted currency component.
 */
const CurrencyFormatter = ({ amount, currency = "INR" }) => {
  // Currency symbol mapping
  const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
  };

  // Ensure currency is uppercase and get symbol
  const upperCurrency = currency.toUpperCase();
  const symbol = currencySymbols[upperCurrency] || upperCurrency;

  // Handle invalid or missing amount
  const formattedAmount =
    typeof amount === "number" && !isNaN(amount)
      ? new Intl.NumberFormat("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(amount)
      : "0.00";

  return (
    <span>
      {symbol} {formattedAmount}
    </span>
  );
};

export default CurrencyFormatter;