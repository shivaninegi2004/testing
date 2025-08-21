import TextLoop from "react-text-loop";
import "./index.css";

const ScrollingCountryText = () => {
  return (
    <>
      <div className="text-white font-extrabold uppercase text-4xl">
        <TextLoop>
          <span>India</span>
          <span>Dubai</span>
          <span>London</span>
        </TextLoop>{" "}
      </div>
    </>
  );
};

export default ScrollingCountryText;
