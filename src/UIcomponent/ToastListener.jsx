"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  showToast,
  hideToast,
  toggleToast,
} from "@/lib/features/slices/toastSlice";

const ToastListener = () => {
  const dispatch = useDispatch();
  const { message, isVisible } = useSelector((store) => store.toastReducer);

  useEffect(() => {
    if (isVisible && message) {
      toast.success(message);
    } else {
      toast.dismiss();
    }
  }, [isVisible, message]);

  useEffect(() => {
    if (!isVisible) {
      dispatch(hideToast());
    }
  }, [isVisible, dispatch]);

  return null;
};

export default ToastListener;
