import React, { useEffect } from "react";

const useClickOutside = (ref, callback) => {
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Make sure the ref is not undefined or null before checking
      if (ref?.current && !ref.current.contains(event.target)) {
        callback(); // Trigger the callback if click is outside
      }
    };

    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true); // Cleanup listener
    };
  }, [ref, callback]); // Re-run if ref or callback changes
};

export default useClickOutside;
