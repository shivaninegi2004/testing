import { timeIn24HourFormat } from "@/components/SearchEngineV2/helps/utils";

const TimeSlabList = ({ timeSlabsList, onClick }) => {
  // SET TIME HANDLER
  const setTimeHandler = (timeValue) => {
    if (event.target.value == "Select Time") {
      return;
    }
    const selectedTime = timeSlabsList.find(
      (item) => item.time === timeValue.target.value
    );
    onClick(selectedTime);
  };
  return (
    <>
      <select
        className="absolute top-0 left-0 h-full opacity-0 w-full"
        onChange={setTimeHandler}
      >
        <option className="cursor-pointer h-[0px]" value={"Select Time"}>
          Select Time
        </option>
        {Array.isArray(timeSlabsList) &&
          timeSlabsList.map((item) => (
            <option key={item.time} value={item.time}>
              {/* {item.time} */}
              {timeIn24HourFormat(item)}
            </option>
          ))}
      </select>
    </>
  );
};

export default TimeSlabList;
