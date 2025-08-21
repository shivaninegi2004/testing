import { userTypeMap } from "@/utils/searchEngineMap";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userExist: false,
  refreshToken: "",
  accessToken: "",
  fields: {
    name: "",
    pickLocation: "",
    dropLocation: "",
    number: "",
    email: "",
    gender: "",
    contactCode: "",
    country: "",
    remark: "",
    flightnumber: "",
  },
  userDetails: {
    userObjId: null,
    userId: "",
    userType: userTypeMap.NORMAL,
    name: "",
    number: "",
    email: "",
    gender: "",
    contactCode: "",
    country: "",
  },
  userCreatedByTA: {
    userObjId: null,
    userId: "",
    userType: userTypeMap.NORMAL,
  },
  errors: {},
};

const userFormSlice = createSlice({
  name: "userFormSlice",
  initialState: initialState,
  reducers: {
    updateField(state, action) {
      // console.log(action, "userFormSlice");
      const { name, value } = action.payload;
      state.fields[name] = value;
    },
    addContactCode: (state, action) => {
      state.fields.contactCode = action.payload;
    },
    addCountryName: (state, action) => {
      state.fields.country = action.payload;
    },

    addUserInfo: (state, action) => {
      // console.log(action.payload.info, "action.payload.info");

      const { userProfile, name, number, gender, email, countryCode, country } =
        action.payload.info;
      state.fields.name = name;
      state.fields.number = number;
      state.fields.email = email;
      state.fields.gender = gender;
      state.fields.userProfile = userProfile ?? "";
      state.countryCode = countryCode; // not available in login api token
      state.country = country;
    },

    // resetUserInfo: (state) => {
    //   return (state.userDetails = initialState.userDetails);
    // },

    setErrors(state, action) {
      state.errors = action.payload;
    },
    resetFields(state) {
      state.fields = initialState.fields;
      state.errors = {};
    },
    addUserDetails: (state, action) => {
      state.userDetails = {
        userObjId: action.payload.userDetails.userObjId,
        userId: action.payload?.userDetails?.userId ?? "",
        userType: action.payload?.userDetails.userType,
        name: action.payload?.userDetails.name,
        number: action.payload?.userDetails.number,
        email: action.payload?.userDetails.email,
        gender: action.payload?.userDetails.gender,
        countryCode: action.payload?.userDetails.countryCode,
        country: action.payload?.userDetails.country,
      };
    },
    addUserCreatedByTA: (state, action) => {
      state.userCreatedByTA = {
        userObjId: action.payload.userDetails.userObjId,
        userId: action.payload?.userDetails?.userId ?? "",
        userType: action.payload?.userDetails.userType,
      };
    },
    setUserExist: (state, action) => {
      state.userExist = action.payload;
    },
    setTokens: (state, action) => {
      const { refreshToken, accessToken } = action.payload;
      if (refreshToken) {
        state.refreshToken = refreshToken;
      }
      if (accessToken) {
        state.accessToken = accessToken;
      }
    },
    logout: () => initialState, // Resets to initialState
  },
});

export const {
  updateField,
  addUserInfo,
  setErrors,
  resetFields,
  addContactCode,
  addCountryName,
  setUserExist,
  setTokens,
  addUserDetails,
  logout,
  addUserCreatedByTA,
} = userFormSlice.actions;
export default userFormSlice.reducer;
