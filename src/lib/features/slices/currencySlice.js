// lib/features/slices/currencySlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  baseCurrency: "INR", // Default base currency
  selectedCurrency: "INR",
  multiplier: 1,
  symbol: "₹",
  currentCountry:"india",
};

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setBaseCurrency: (state, action) => {
      
      state.baseCurrency = action.payload;
    },
    setSelectedCurrency: (state, action) => {
      state.selectedCurrency = action.payload;
    },
    setMultiplier: (state, action) => {
      state.multiplier = action.payload;
    },
    setSymbol: (state, action) => {
      state.symbol = action.payload;
    },
    setCurrentCountry: (state, action) => {
      state.currentCountry = action.payload;
    },
    updateCurrencyDetails: (state, action) => {
      const { baseCurrency, selectedCurrency, multiplier } = action.payload;
      state.baseCurrency = baseCurrency || state.baseCurrency;
      state.selectedCurrency = selectedCurrency || state.selectedCurrency;
      state.multiplier = multiplier || state.multiplier;
      state.symbol = action.payload.symbol || state.symbol;
    },
  },
});

export const {
  setBaseCurrency,
  setSelectedCurrency,
  setMultiplier,
  updateCurrencyDetails,
  setSymbol,
  setCurrentCountry
} = currencySlice.actions;

export default currencySlice.reducer;