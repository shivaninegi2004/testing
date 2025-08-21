import React from "react";
import ResourceCost from "@/assets/image/B2bImages/ResourceCost.svg";
import PrioritySafety from "@/assets/image/B2bImages/PrioritySafety.svg";
import rubostIcon from "@/assets/image/B2bImages/rubostIcon.svg";
import management from "@/assets/image/B2bImages/management.svg";
import account from "@/assets/image/B2bImages/account.svg";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
const CommuteExperience = () => {
  return (
    <div className="flex flex-col gap-7 py-[60px]">
      <div className="flex justify-center">
        <h2 className="bg-[#000088] text-[32px] text-white w-fit px-3 py-2 rounded-[12px]">
          Smarter Employee Commute Experience
        </h2>
      </div>
      <div className="flex justify-center rounded-[20px] h-[320px] w-full">
        {/* First */}
        <div className="bg-[#EFEFFF] w-[380px] h-[320px] p-6 flex flex-col justify-center items-center gap-4">
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg  flex item-center gap-5">
            <img src={rubostIcon.src} alt="" /><h4 className="text-[20px]">Robust Solution</h4>
          </div>
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg  flex item-center gap-5">
          <img src={management.src} alt="" /> <h4 className="text-[20px]">Program Management</h4>
          </div>
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg  flex item-center gap-5">
          <img src={rubostIcon.src} alt="" /> <h4 className="text-[20px]">Domain Expertise</h4>
          </div>
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg  flex item-center gap-5">
          <img src={rubostIcon.src} alt="" /> <h4 className="text-[20px]">Compliant Operations</h4>
          </div>
        </div>
        {/* Second */}
        <div className="bg-white w-[380px] h-[320px] py-6 pr-6 pl-8 flex justify-center items-center flex-col gap-4">
          <div className="flex gap-2">
            <div>
              <span>
                <CheckBoxIcon className="text-[#00C521] h-[30px] w-[30px]" />
              </span>
            </div>
            <div className="font-medium">
              Delivering Consistent and cost effective transportation solution
              by planning, managing and controlling daily employee
              transportation activites.
            </div>
          </div>
          <div className="flex gap-2">
            <div>
              <span>
                <CheckBoxIcon className="text-[#00C521] h-[30px] w-[30px]" />
              </span>
            </div>
            <div className="font-medium">
              Bring financial efficiency through operational efficiency,
            </div>
          </div>
        </div>
        {/* Third */}
        <div className=" w-[380px] h-[320px] ">
          <img src={ResourceCost.src} alt="" className="object-fit" />
        </div>
      </div>
      <div className="flex justify-center rounded-[20px] h-[320px] w-full">
        {/* First */}
        <div className="bg-[#EFEFFF] w-[380px] h-[320px] p-6 flex flex-col justify-center items-center gap-4 rounded-r-[20px] rounded-t-[20px]">
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg  flex item-center gap-5">
          <img src={account.src} alt="" /> <h4 className="text-[20px]">Dedicated Account Manager</h4>
          </div>
          <div className="w-[340px] clipPath-Arrow bg-white p-4 rounded-lg flex item-center gap-5">
          <img src={rubostIcon.src} alt="" /> <h4 className="text-[20px]">Technology Implementation</h4>
          </div>
        </div>
        {/* Second */}
        <div className="bg-white w-[380px] h-[320px] py-6 pr-6 pl-8 flex justify-center items-center flex-col gap-4">
          <div className="flex gap-2">
            <div>
              <span>
                <CheckBoxIcon className="text-[#00C521] h-[30px] w-[30px]" />
              </span>
            </div>
            <p className="font-medium">
              Efficiently manage ground transportation services for corporate by
              providing safe and secure transport experience through better
              governance and enhanced brand value.
            </p>
          </div>
          <div className="flex gap-2">
            <div>
              <span>
                <CheckBoxIcon className="text-[#00C521] h-[30px] w-[30px]" />
              </span>
            </div>
            <p className="font-medium">
              Skilled and experienced team committed to deliver on the best at
              every stage of the process.
            </p>
          </div>
        </div>
        {/* Third */}
        <div className=" w-[380px] h-[320px] ">
          <img src={PrioritySafety.src} alt="" className="object-fit" />
        </div>
      </div>
    </div>
  );
};

export default CommuteExperience;
