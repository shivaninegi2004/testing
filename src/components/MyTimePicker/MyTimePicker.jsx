// import { useRef } from "react";

// const MyTimePicker = (props) => {
//   const { ref , isopenpick } = props;

//   const timeInputRef = useRef(null);

//   const handleClick = () => {
//     if (timeInputRef.current) {
//       timeInputRef.current.showPicker(); // This will open the time picker on click
//     }
//   };

//   return (
//     <div className="">
//       {/* <input
//         type="time"
//         onClick={() => {
//           if (ref.current) {
//             ref.current.showPicker();
//           }
//         }}
//         ref={ref}
//         value={"01:00"}
//       /> */}

//       <input
//         type="time"
//         ref={timeInputRef}
//         onClick={handleClick}
//         value={"01:00"}
//         className="focus:outline-none outline-none"
//         style={{ cursor: "pointer" }} // Makes it obvious that it's clickable
//       />
//     </div>
//   );
// };

// export default MyTimePicker;
import { useRef, useEffect } from "react";

const MyTimePicker = ({ isopenpick, setTime, defaultTime = "01:00" }) => {
  const timeInputRef = useRef(null);

  useEffect(() => {
    // Open the time picker when isopenpick is true
    if (isopenpick && timeInputRef.current) {
      timeInputRef.current.focus(); // Focus on the input
      timeInputRef.current.click(); // Simulate a click to open the picker
    }
  }, [isopenpick]); // Effect runs when isopenpick changes

  const handleClick = () => {
    if (timeInputRef.current) {
      timeInputRef.current.showPicker(); // Opens the picker on user click
    }
  };

  return (
    <div className="h-0">
      <input
        type="time"
        ref={timeInputRef}
        onClick={handleClick}
        defaultValue={defaultTime} // Use defaultTime prop to set the default value
        onChange={(e) => setTime(e.target.value)} // Set the time using the passed handler
        className="focus:outline-none outline-none"
        style={{ cursor: "pointer" }} // Pointer cursor to indicate it's clickable
      />
    </div>
  );
};

export default MyTimePicker;
