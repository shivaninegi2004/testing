import React from "react";
import kb from "@/assets/image/ltrImages/keybenefit.svg";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
const KeyBenefit = () => {
  return (
    <div className="py-[60px]">
      <div className="grid grid-cols-2 gap-16">
        <div>
          <h2 className="text-[32px] text-[#000088] font-semibold">
            Key Benefits
          </h2>
          <div className="mt-10 flex flex-col gap-6">
            <div className="flex gap-3 ">
              <span>
                <TaskAltIcon className="text-[#00CA22]" />
              </span>

              <p>
                <span className="text-[#7878FF] font-semibold">
                  Be-Spoke Solutions
                </span>{" "}
                to meet the unique needs of your site or project.
              </p>
            </div>
            <div className="flex gap-3 ">
              <span>
                <TaskAltIcon className="text-[#00CA22]" />
              </span>

              <p>
                Access to a{" "}
                <span className="text-[#7878FF] font-semibold">
                  wide range of well-maintained vehicles.
                </span>
              </p>
            </div>

            <div className="flex gap-3">
              <span>
                <TaskAltIcon className="text-[#00CA22]" />
              </span>

              <p>
                Utilize our{" "}
                <span className="text-[#7878FF] font-semibold">
                  advanced booking and tracking system
                </span>{" "}
                for a seamless experience
              </p>
            </div>
            <div className="flex gap-3">
              <span>
                <TaskAltIcon className="text-[#00CA22]" />
              </span>

              <p>
                Commitment to{" "}
                <span className="text-[#7878FF] font-semibold">
                  eco-friendly practices
                </span>{" "}
                and reducing carbon footprint.
              </p>
            </div>
            <div className="flex gap-3">
              <span>
                <TaskAltIcon className="text-[#00CA22]" />
              </span>
              <p>
                Our{" "}
                <span className="text-[#7878FF] font-semibold">
                  Centralized and Local Command Centers
                </span>{" "}
                ensure seamless coordination and support.
              </p>
            </div>
          </div>
        </div>
        <div>
          <img src={kb.src} alt="" />
        </div>
      </div>
    </div>
  );
};

export default KeyBenefit;
