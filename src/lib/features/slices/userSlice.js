import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userExist: false,
  refreshToken: "",
  accessToken: "",
  userId: "",
  userName: "",
  userProfile: "",
  userObjID: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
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
    setUserInfo: (state, action) => {
      const { userId, userName, userProfile, userObjID } = action.payload;
      // console.log("slice------",userId)
      state.userId = userId;
      state.userName = userName;
      state.userProfile = userProfile;
      state.userObjID = userObjID;
    },
    updateUserState: (state, action) => {
      if (state.userExist) {
        // If user exists, update tokens and user info
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.userId = action.payload.userId;
        state.userName = action.payload.userName;
        state.userProfile = action.payload.userProfile;
      } else {
        // If user does not exist, set userExist to true and update tokens and user info
        state.userExist = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.userId = action.payload.userId;
        state.userName = action.payload.userName;
        state.userProfile = action.payload.userProfile;
      }
    },
    logout: () => initialState, // Resets to initialState
  },
});

export const { setUserExist, setTokens, setUserInfo, updateUserState, logout } =
  userSlice.actions;

export default userSlice.reducer;
