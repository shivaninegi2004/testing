import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useSelector } from "react-redux";

const MyCustomDatePicker = ({ tripCode }) => {
  const rangeDate = useSelector(
    (store) => store.cabsSliceReducer.customDateRange
  );

  const [selected, setSelected] = useState({
    from: new Date(),
    to: new Date(),
  });
  const [minDate, setMinDate] = useState(new Date());

  console.log(rangeDate, "rangeDate");

  const onDateChnageHandler = (dateValue) => {
    console.log(dateValue, "dateValue");
  };

  return (
    <>
      <div
        className={`absolute w-max top-[70%] z-[999] bg-white pt-3 px-4 rounded-[4px] shadow-[1px_1px_7px_1px_#dedddd]`}
      >
        {/* <DayPicker numberOfMonths={2} mode="range" /> */}

        <DayPicker
          mode="range"
          selected={{
            ...rangeDate,
            from: new Date(rangeDate.from),
            to: new Date(rangeDate.to),
          }}
          selectedDays={[from, { from, to }]}
          //   selectedDays={[from, { from, to }]}
          disabled={{ before: new Date() }}
          onSelect={onDateChnageHandler}
          numberOfMonths={2}
          modifiers={selected}
        />
      </div>
    </>
  );
};

export default MyCustomDatePicker;
