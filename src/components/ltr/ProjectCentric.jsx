import React from "react";
import PC from "@/assets/image/ltrImages/projectCenteric.svg";
const ProjectCentric = () => {
  return (
    <div className="py-[60px]">
      <div className="grid grid-cols-2 gap-5">
        <div>
          <img src={PC.src} alt="" />
        </div>
        <div>
          <h2 className="text-[32px] text-[#000088] font-medium">
            Project - Centric Transport Solutions
          </h2>
          <p className="text-[#404040] mt-[20px] mb-[32px] text-[20px]">
            Customized services tailored to unique project demands. Streamline
            project mobility with our flexible, reliable, and on-demand
            transportation solutions. Ensure timely transfers and hassle-free
            commutes for your workforce.
          </p>
          <button className="px-5 py-2 text-white text-[24px] font-medium rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600]">
            Know More
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCentric;
