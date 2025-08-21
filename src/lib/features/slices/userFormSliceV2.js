import { userTypeMap } from "@/utils/searchEngineMap";
import { createSlice } from "@reduxjs/toolkit";

const requiredFields = ["name", "email", "gender", "contact"];
const requiredFieldsForGuest = [
  "guestName",
  "guestEmail",
  "guestGender",
  "guestContact",
];

const initialState = {
  userExist: false,
  refreshToken: "",
  accessToken: "",
  userDetails: {
    user_obj_id: "", // (MONGO DB _id)  COMPULSORY
    userId: "", // ( CUSTOME USER ID )  COMPULSORY
    name: "", // COMPULSORY
    gender: "", // COMPULSORY
    email: "", // COMPULSORY
    contact: "", // COMPULSORY
    contactCode: "",
    remark: "",
    flightNumber: "",
    gstNumber: "",
    userType: userTypeMap.NORMAL,
  },
  guestDetails: {
    guestName: "",
    guestGender: "",
    guestEmail: "",
    guestContact: "",
    guestContactCode: "",
    guestRemark: "",
    guestFlightNumber: "",
    guestgGstNumber: "",
    guestUserType: userTypeMap.NORMAL,
  },

  error: {},
  errorGuest: {},
};

const userFormSliceV2 = createSlice({
  name: "userFormSlice",
  initialState: initialState,
  reducers: {
    updateUserLoginBool: (state, action) => {
      // console.log(action);
      state.userExist = action.payload;
    },
    addFieldOnChange: (state, action) => {
      const { name, value } = action.payload;
      state.userDetails[name] = value;
      const error = validateField(name, value);
      state.error[name] = error;
    },
    addFieldOnChangeForGuest: (state, action) => {
      const { name, value } = action.payload;
      state.guestDetails[name] = value;
      const error = validateFieldForGuest(name, value);
      state.errorGuest[name] = error;
    },

    addUserDetailsOnLogin: (state, action) => {
      //       {
      //     "userObjId": "67343bd5da0774cc998a0f72",
      //     "userId": "USIND1731476437036",
      //     "userType": "CUSTOMER",
      //     "name": "Amit kushwaha",
      //     "number": 7267033009,
      //     "email": "ramitgzp56@gmail.com",
      //     "gender": "MALE"
      // }

      const {
        userObjId,
        userId,
        userType,
        name,
        number,
        email,
        gender,
        countryCode,
      } = action.payload.userDetails;

      state.userDetails.user_obj_id = userObjId;
      state.userDetails.userId = userId;
      state.userDetails.name = name;
      state.userDetails.gender = gender;
      state.userDetails.contactCode = countryCode;
      state.userDetails.contact = number;
      state.userDetails.email = email;
      state.userDetails.userType = userType;
    },

    addContactCode: (state, action) => {
      state.contactCode = action.payload;
    },
    validateAllFields: (state, action) => {
      requiredFields.forEach((key) => {
        let field = state.userDetails[key];
        if (field.trim() === "" || field === null || field === undefined) {
          state.error[key] = "Please fill this field";
        }
      });
    },
    validateAllFieldsForGuest: (state, action) => {
      requiredFieldsForGuest.forEach((key) => {
        let field = state.guestDetails[key];
        if (field.trim() === "" || field === null || field === undefined) {
          state.errorGuest[key] = "Please fill this field";
        }
      });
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

    resetError: (state) => {
      state.error = {};
    },
    resetErrorForGuest: (state) => {
      state.errorGuest = {};
    },

    logout: () => initialState,
  },
});

export const {
  addFieldOnChange,
  validateAllFields,
  resetError,
  addUserDetailsOnLogin,
  resetErrorForGuest,
  addContactCode,
  addFieldOnChangeForGuest,
  logout,
  setTokens,
  validateAllFieldsForGuest,
  updateUserLoginBool,
} = userFormSliceV2.actions;
export default userFormSliceV2.reducer;

// ERROR VALIDATION

// Fields that are required only on submit

// Validation logic
const validateField = (field, value) => {
  switch (field) {
    case "name":
      if (!value.trim()) {
        return "*Name is required.";
      }
      if (!/^[a-zA-Z ]+$/.test(value)) {
        return "*Please enter alphabet characters only.";
      }
      return null;

    case "gender":
      return value ? null : "*Gender is required.";

    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? null
        : "*Invalid email address.";

    case "contact":
      return /^\d{10}$/.test(value)
        ? null
        : "*Contact must be a 10-digit number.";

    case "gstNumber":
      return value && !/^[0-9A-Z]{15}$/.test(value)
        ? "*Invalid GST number."
        : null;

    default:
      return null;
  }
};

const validateFieldForGuest = (field, value) => {
  switch (field) {
    case "guestName":
      if (!value.trim()) {
        return "*Name is required.";
      }
      if (!/^[a-zA-Z ]+$/.test(value)) {
        return "*Please enter alphabet characters only.";
      }
      return null;

    case "guestGender":
      return value ? null : "*Gender is required.";

    case "guestEmail":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? null
        : "*Invalid email address.";

    case "guestContact":
      return /^\d{10}$/.test(value)
        ? null
        : "*Contact must be a 10-digit number.";

    case "gstNumberGuest":
      return value && !/^[0-9A-Z]{15}$/.test(value)
        ? "*Invalid GST number."
        : null;

    default:
      return null;
  }
};
