// redux/toastSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  message: '',
  isVisible: false,
};

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    showToast: (state, action) => {
      state.message = action.payload;
      state.isVisible = true;
    },
    hideToast: (state) => {
      state.isVisible = false;
      state.message = '';
    },
    toggleToast: (state, action) => {
      state.isVisible = !state.isVisible;
      if (state.isVisible) {
        state.message = action.payload;
      } else {
        state.message = '';
      }
    },
  },
});

export const { showToast, hideToast, toggleToast } = toastSlice.actions;
export default toastSlice.reducer;
