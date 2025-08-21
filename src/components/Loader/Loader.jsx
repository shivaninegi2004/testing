import React from "react";
import "./loader.css";

const CircularThinLoader = () => {
  return (
    <div id="thin-loader">
      <svg viewBox="25 25 50 50">
        <circle r="12" cy="50" cx="50"></circle>
      </svg>
    </div>
  );
};

export default CircularThinLoader;
