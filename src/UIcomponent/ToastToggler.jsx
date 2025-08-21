'use client'
import { useDispatch } from 'react-redux';
import { toggleToast } from '@/lib/features/slices/toastSlice';

const ToastToggler = () => {
  const dispatch = useDispatch();

  const handleToggleToast = () => {
    dispatch(toggleToast('This is a toggleable toast message!'));
  };

  return (
    <div>
      <button onClick={handleToggleToast}>Toggle Toast</button>
    </div>
  );
};

export default ToastToggler;
