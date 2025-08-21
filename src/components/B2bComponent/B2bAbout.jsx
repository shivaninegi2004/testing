import React from "react";
import FastCabServices from "@/assets/image/B2bImages/FastCabServices.svg";
import CheckIcon from "@mui/icons-material/Check";
const B2bAbout = () => {
  return (
    <div className="grid grid-cols-2 items-center w-full gap-10  py-16 ">
      {/* image */}
      <div>
        <img src={FastCabServices.src} alt="" className="w-[584px] h-[364px]" />
      </div>
      <div>
        {/* <div>
          <p className="text-[24px] text-[#7878FF] font-semibold">About Us</p>
        </div> */}
        <div className="flex flex-col gap-5">
          <h2 className="text-[28px] font-bold ">
            Advanced Workplace Commute Services
          </h2>
          <div>
            <p className="text-[#616161]">
              Redefine entire Corporate Transportation Experience through our
              Managed Staff Mobility Solutions. From strategic tenured
              strategists to analysts and operations managers, we implement
              customized corporate transport solutions while offering
              configurable resource plans— including dedicated teams or
              cross-customer solution support.
            </p>
          </div>
          {/* About services */}
          <div className="flex flex-col gap-5">
            <div className="flex gap-3">
              <p>
                <CheckIcon className="text-[#00AC42]" />
              </p>

              <h4 className="text-[18px] font-medium">
                Delivering Delightful Client Experience
              </h4>
            </div>
            <div className="flex gap-3">
              <p>
                <CheckIcon className="text-[#00AC42]" />
              </p>

              <h4 className="text-[18px] font-medium">
                Sustainable, Repeatable, and Proven Processes
              </h4>
            </div>
            <div className="flex gap-3">
              <p>
                <CheckIcon className="text-[#00AC42]" />
              </p>

              <h4 className="text-[18px] font-medium">
                Industry Proven Thought Leadership
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2bAbout;
