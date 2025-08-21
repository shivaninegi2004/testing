import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  stepOne: false,
  stepTwo: false,
  stepThree: false,
};

const stepperSlice = createSlice({
  name: "stepperSlice",
  initialState: initialState,
  reducers: {
    AddCompleteStepOne: (state, action) => {
      state.stepOne = action.payload.value;
    },
    AddCompleteStepTwo: (state, action) => {
      state.stepTwo = action.payload.value;
    },
    AddCompleteStepThree: (state, action) => {
      state.stepThree = action.payload.value;
    },
    resetStepper: (state, action) => {
      state = initialState;
    },
  },
});

export const {AddCompleteStepOne ,AddCompleteStepTwo ,AddCompleteStepThree ,resetStepper} = stepperSlice.actions;

export default stepperSlice.reducer;
