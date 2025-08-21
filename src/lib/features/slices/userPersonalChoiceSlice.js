import { getCurrentCountryService } from "@/service/api_call_service";
import { createSlice } from "@reduxjs/toolkit";


// Create an async thunk to get the current country
export const fetchCurrentCountry = () => async (dispatch) => {
  try {
    const country = await getCurrentCountryService();

   // dispatch(setPreferredCountry(country)); // Dispatch the action to set the country
  } catch (error) {
    console.error("Failed to fetch country:", error);
  }
};

const initialState = {
  preferredCountry: "",
  preferredCurrency: "",
  availableBookingService: {},
};

const userPersonalChoiceSlice = createSlice({
  name: "userPersonalChoiceSlice",
  initialState: initialState,
  reducers: {
    setPreferredCountry: (state, action) => {
      console.log(action.payload.country , "setPreferredCountry")
      state.preferredCountry = action.payload.country;
    },
    setPreferredCurrency: (state, action) => {},
    setPreferredLanguage: (state, action) => {},
  },
});

export const { preferredCountry, preferredCurrency, preferredLanguage } =
  userPersonalChoiceSlice.actions;

export default userPersonalChoiceSlice.reducer;
