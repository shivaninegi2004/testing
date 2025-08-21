import { customRoundTimeForCurrentLuxon } from "@/components/SearchEngine/CabSearchEngine/index";
import { getDateFormatToSend } from "@/utils/util";
import { createSlice } from "@reduxjs/toolkit";
import { DateTime } from "luxon";

export const getCurrentTime = () => {
  const luxonTime = DateTime.local();
  return luxonTime;
};

export const getCurrentTimeWithOffset = () => {
  const roundedTime = customRoundTimeForCurrentLuxon(getCurrentTime());

  return {
    date: roundedTime.toJSDate(), // Format as required
    offset: roundedTime.offset,
    timeZone: getCurrentTime().zoneName,
  };
};

const searchInventoryState = {
  searchDate: Date.now(),
  isTripTypeChanged: false,
  searchTime: "",
  pickupDateAndTime: {},
  returnDateAndTime: {},
  dateRange: {
    startDate: new Date(),
    endDate: new Date(),
  },
  minDateTime: {
    date: "",
    time: "",
    offset: null,
    timeZone: "",
  },
  customDateRange: {
    from: getCurrentTimeWithOffset().date,
    to: getCurrentTimeWithOffset().date,
    timeZone: getCurrentTimeWithOffset().timeZone,
  },
  pickUpTime: {},
  dropTime: {},
  tripCode: "",
  source: {
    sourceTitle: "",
    sourcePlaceId: "",
    sourceCity: "",
    sourceState: "",
    sourceCountry: "",
    sourceType: [],
  },
  destination: {
    destinationTitle: "",
    destinationPlaceId: "",
    destinationCity: "",
    destinationState: "",
    destinationCountry: "",
    destinationType: [],
  },
  packageSelected: {
    kilometers: "",
    hours: "",
  },
  stopsArray: [],
  isOnHomePage: false,
  temporySearch: {},
  recentSearchesArrayInAirport: [],
  recentSearchesArrayInOutStationOneWay: [],
  recentSearchesArrayInOutStationRoundTrip: [],
  isSearchQueryModifiedMobile: false,
};

const searchInventorySlice = createSlice({
  name: "searchInventory",
  initialState: searchInventoryState,
  reducers: {
    addFromField: (state, action) => {
      const { primary_text, place_id, city, country, types, lat, lng, terms } =
        action?.payload;

      state.source.sourceTitle = primary_text;
      state.source.sourcePlaceId = place_id;
      state.source.sourceCity = city;
      state.source.sourceState = action?.payload.state;
      state.source.sourceCountry = country;
      state.source.sourceType = types;
      state.source.lat = lat;
      state.source.lng = lng;
      state.source.terms = terms;
    },
    addTofield: (state, action) => {
      // console.log(action);
      const { primary_text, place_id, city, country, types, lat, lng, terms } =
        action?.payload;

      state.destination.destinationTitle = primary_text;
      state.destination.destinationPlaceId = place_id;
      state.destination.destinationCity = city;
      state.destination.destinationState = action?.payload.state;
      state.destination.destinationCountry = country;
      state.destination.destinationType = types;
      state.destination.lat = lat;
      state.destination.lng = lng;
      state.destination.terms = terms;
    },
    addMinDateTime: (state, action) => {
      state.minDateTime = state = action.payload.minDateTime || {};
    },
    addDateRange: (state, action) => {
      // selectionRange.startDate, selectionRange.endDate
      // console.log(action, "addDateRange slice");
      const { startDate, endDate } = action?.payload;

      state.dateRange.startDate = startDate;
      state.dateRange.endDate = endDate;
    },
    addPickUpTime: (state, action) => {
      const { pickUpTime } = action?.payload;
      state.pickUpTime = pickUpTime;
    },
    addDropTime: (state, action) => {
      state.dropTime = action.payload.dropTime;
    },

    addTripCode: (state, action) => {
      // console.log(action.payload, "action.payload.tripCode");
      state.tripCode = action?.payload?.tripCode.toString();
    },

    addPackage: (state, action) => {
      const { hours, kilometers } = action?.payload || {};
      state.packageSelected.hours = hours || "";
      state.packageSelected.kilometers = kilometers || "";
    },

    updateIsTripTypeChanged: (state, action) => {
      // console.log(action.payload, "action.payload.tripCode");
      state.isTripTypeChanged = action?.payload.isTripTypeChanged;
    },
    // resetSearchInventoryState: (state, action) => {
    //   return { ...searchInventoryState };
    // },

    addTemporySearch: (state, action) => {
      state.temporySearch = action?.payload;
    },

    addIsOnHomePage: (state, action) => {
      state.isOnHomePage = action.payload;
    },

    addIsSearchQueryModifiedMobile: (state, action) => {
      state.isSearchQueryModifiedMobile = action.payload;
    },

    addRecentSearchInAirport: (state, action) => {
      console.log("addRecentSearchInAirport Called !");
      if (state.recentSearchesArrayInAirport?.length == 3) {
        state.recentSearchesArrayInAirport.pop();
      }
      if (Object.keys(state.temporySearch)?.length != 0) {
        let found = false;
        for (let i = 0; i < state.recentSearchesArrayInAirport?.length; i++) {
          if (
            state.temporySearch.source.sourcePlaceId ===
              state.recentSearchesArrayInAirport[i].source.sourcePlaceId &&
            state.temporySearch.destination.destinationPlaceId ===
              state.recentSearchesArrayInAirport[i].destination
                .destinationPlaceId
          ) {
            found = true;
            break;
          }
        }

        if (!found) {
          state.recentSearchesArrayInAirport.unshift(state.temporySearch);
        }
      }

      state.temporySearch = {};
    },
    addRecentSearchInOutStationOneWay: (state, action) => {
      if (state.recentSearchesArrayInOutStationOneWay?.length == 3) {
        state.recentSearchesArrayInOutStationOneWay.pop();
      }
      if (Object.keys(state.temporySearch).length != 0) {
        let found = false;
        for (
          let i = 0;
          i < state.recentSearchesArrayInOutStationOneWay?.length;
          i++
        ) {
          if (
            state.temporySearch.source.sourcePlaceId ===
              state.recentSearchesArrayInOutStationOneWay[i].source
                .sourcePlaceId &&
            state.temporySearch.destination.destinationPlaceId ===
              state.recentSearchesArrayInOutStationOneWay[i].destination
                .destinationPlaceId
          ) {
            found = true;
            break;
          }
        }

        if (!found) {
          state.recentSearchesArrayInOutStationOneWay?.unshift(
            state.temporySearch
          );
        }
      }

      state.temporySearch = {};
    },
    addRecentSearchInOutStationRoundTrip: (state, action) => {
      if (state.recentSearchesArrayInOutStationRoundTrip?.length == 3) {
        state.recentSearchesArrayInOutStationRoundTrip?.pop();
      }

      if (Object.keys(state.temporySearch).length != 0) {
        let found = false;
        for (
          let i = 0;
          i < state.recentSearchesArrayInOutStationRoundTrip?.length;
          i++
        ) {
          if (
            state.temporySearch.source.sourcePlaceId ===
              state.recentSearchesArrayInOutStationRoundTrip[i].source
                .sourcePlaceId &&
            state.temporySearch.destination.destinationPlaceId ===
              state.recentSearchesArrayInOutStationRoundTrip[i].destination
                .destinationPlaceId
          ) {
            found = true;
            break;
          }
        }

        if (!found) {
          state.recentSearchesArrayInOutStationRoundTrip?.unshift(
            state.temporySearch
          );
        }
      }

      state.temporySearch = {};
    },
  },
});

export const {
  addFromField,
  addTofield,
  addDateRange,
  addMinDateTime,
  addPickUpTime,
  addDropTime,
  addTripCode,
  updateIsTripTypeChanged,
  addIsSearchQueryModifiedMobile,
  addPackage,
  resetSearchInventoryState,
  addRecentSearch,
  addIsOnHomePage,
  addTemporySearch,
  addRecentSearchInAirport,
  addRecentSearchInOutStationOneWay,
  addRecentSearchInOutStationRoundTrip,
} = searchInventorySlice.actions;

export default searchInventorySlice.reducer;
