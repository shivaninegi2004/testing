import React, { useEffect, useState } from "react";

const useWindowDimession = () => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  const isMobile = windowDimensions.width < 1200;
  const isDesktop = windowDimensions.width > 1200;

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  return { windowDimensions, isMobile, isDesktop };
};

export default useWindowDimession;
