import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import cabsSliceReducer from "./features/slices/searchInventorySlice";
// import cabSearchInventoryReducerV2 from "./features/slices/reservationIndiaSliceV2";
import reservationReducer from "./features/slices/reservationSlice";
import reservationIndiaSliceV2 from "./features/slices/reservationIndiaSliceV2";
import reservationGlobalSliceV2 from "./features/slices/reservationGlobalSliceV2";
import reservationSliceGlobal from "./features/slices/reservationSliceGlobal";
import userFormReducer from "./features/slices/userFormSlice";
import invoiceReduce from "./features/slices/invoiceSlice";
import stepperReducer from "./features/slices/stepperSlice";
import userReducer from "./features/slices/userSlice";
import userReducerV2 from "./features/slices/userFormSliceV2";
import loaderReducer from "./features/slices/loaderSlice";
import toastReducer from "./features/slices/toastSlice";
import userPreferredReducer from "./features/slices/userPersonalChoiceSlice";
import tripReducer from "./features/slices/tripSlice";
import loginModalSlice from "./features/slices/loginModalSlice";
import globalFinalReservation from "./features/slices/globalFinalPageSliceForReservation";
import currencySlice from "./features/slices/currencySlice";

const persistConfig = {
  key: "root",
  storage,
  blacklist: ["tracking"],
};

export const rootReducer = combineReducers({
  cabsSliceReducer: cabsSliceReducer,
  // cabSearchInventoryV2: cabSearchInventoryReducerV2,
  reservationReducer: reservationReducer,
  reservationIndiaSliceV2 : reservationIndiaSliceV2,
  reservationGlobalSliceV2 : reservationGlobalSliceV2,
  reservationSliceGlobal: reservationSliceGlobal,
  globalFinalReservation: globalFinalReservation,
  userFormReducer: userFormReducer,
  invoiceReduce: invoiceReduce,
  stepperReducer: stepperReducer,
  userReducer: userReducer,
  userReducerV2: userReducerV2,
  loaderReducer: loaderReducer,
  toastReducer: toastReducer,
  userPreferredReducer: userPreferredReducer,
  tripReducer: tripReducer,
  loginReducer: loginModalSlice,
  currencyReducer: currencySlice,
});

export const persistedReducer = persistReducer(persistConfig, rootReducer);
