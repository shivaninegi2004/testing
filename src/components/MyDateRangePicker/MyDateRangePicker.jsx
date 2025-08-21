import React, { useState, useEffect } from "react";
import { DateRangePicker } from "react-date-range";
import { addDays, addMonths } from "date-fns";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css";

// const MyDateRangePicker = (props) => {
//   const { value, setValue, setIsOpen } = props;
//   const [count, setCount] = useState(0);
//   // const [value, setValue] = useState([]);

//   useEffect(() => {
//     // Get all div elements
//     const divs = document.querySelectorAll("div");

//     // Loop through all divs and hide the one with the specific style or text
//     divs.forEach((div) => {
//       if (
//         div.style.position === "absolute" &&
//         div.style.pointerEvents === "none" &&
//         div.style.zIndex === "100000" &&
//         div.innerText.includes("MUI X Missing license key")
//       ) {
//         div.style.display = "none";
//       }
//     });
//   }, []);

//   return (
//     <>
//       <div className="absolute top-[70%]  z-[99] bg-white pt-2 px-6 rounded-[4px] ">
//         {/* <LocalizationProvider
//           sx={{ position: "absolute", zIndex: 99 }}
//           dateAdapter={AdapterDayjs}
//         >
//           <DemoContainer className="" components={["DateRangeCalendar"]}>
//             <DateRangePicker
//             // value={value}
//             onChange={(range) =>console.log(range)}
//             calendars={2} />
//           </DemoContainer>
//         </LocalizationProvider> */}

//         <LocalizationProvider dateAdapter={AdapterDayjs}>
//           <DemoContainer components={["DateRangePicker"]}>
//             {/* <DemoItem component="DateRangePicker">
//               <DateRangePicker calendars={2} />
//             </DemoItem> */}

//             <DemoItem>
//               <DateRangeCalendar
//                 value={value}
//                 onChange={(newValue) => {
//                   setCount(count + 1);

//                   setValue(newValue);
//                   if (count == 1) {
//                     if (newValue[0].$d && newValue[0].$d) {
//                       console.log("TRUE");
//                       setIsOpen(false);
//                     }
//                   }
//                 }}
//               />
//             </DemoItem>
//           </DemoContainer>
//         </LocalizationProvider>
//       </div>
//     </>
//   );
// };

// export default MyDateRangePicker;

// ==============================================================

const MyDateRangePicker = (props) => {
  const {
    selectionRange,
    setSelectionRange,
    setIsOpenDateRange,
    mindate,
    closeOn,
    left,
  } = props;
  const [count, setCount] = useState(0);

  // useEffect(() => {
  // }, [selectionRange.startDate, selectionRange.endDate]);

  const today = new Date();
  // Calculate the maximum date (4 months ahead of today)
  const maxDate = addMonths(today, 4);



  return (
    <>
      <div
        className={`absolute top-[70%] z-[99] bg-white pt-3 px-4 rounded-[4px] shadow-[1px_1px_7px_1px_#dedddd]`}
        style={{ left }}
      >
        <DateRangePicker
          ranges={[selectionRange]}
          minDate={mindate}
          months={2}
          maxDate={maxDate}
          editableDateInputs={true}
          direction="horizontal"
          rangeColors="#fff"
          color="#ef5600"
          showSelectionPreview={true}
          onChange={(ranges) => {
            // console.log("RANGE");
            // setSelectionRange(ranges.selection);
            // setCount(count + 1);
            // if (count == closeOn) {
            //   setIsOpenDateRange(false);
            // }

            // const newSelection = ranges.selection;

            // const startDate = new Date(newSelection.startDate);
            // const endDate = new Date(newSelection.endDate);

            // // Check if startDate and endDate are the same
            // if (startDate.getTime() === endDate.getTime()) {
            //   const updatedEndDate = new Date(startDate);
            //   updatedEndDate.setDate(updatedEndDate.getDate() + 1); // Add 1 day to startDate
            //   newSelection.endDate = updatedEndDate;
            // }

            // // Update the selection range
            // setSelectionRange(newSelection);
            // setCount(count + 1);

            // // Close the date range picker after a specified number of changes
            // if (count === closeOn) {
            //   setIsOpenDateRange(false);
            // }


            setSelectionRange(ranges.selection);

            setCount(count + 1);
            if (count == closeOn) {
              setIsOpenDateRange(false);
            }
          }}
        />
      </div>
    </>
  );
};

export default MyDateRangePicker;
