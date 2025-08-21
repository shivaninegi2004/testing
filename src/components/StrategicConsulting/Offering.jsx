import React from "react";
import Container from "../Container/Container";
import Offering_img from "@/assets/image/strategicImages/Offering_img.svg";

const Offering = () => {
  const data = [
    {
      title: "Whitepapers for Corporates",
      description:
        "Our whitepapers deliver in-depth analysis on mobility trends, best practices, and innovative solutions specifically tailored for corporate clients.",
      bgColor: "bg-pink-50",
    },
    {
      title: "Cost-Saving Solutions",
      descriptionHeading: "Pattern Analysis: ",
      description:
        "Our experts review current transportation patterns to identify inefficiencies and opportunities for cost savings.",
      descriptionHeadingSecond: "Strategic Recommendations: ",
      descriptionSecond: `We offer practical solutions and strategies to reduce transportation costs while maintaining high service quality.`,
      bgColor: "bg-orange-50",
    },
    {
      title: "Drafting RFPs (Request for Proposals)",
      descriptionHeading: "Tailored RFPs: ",
      description:
        "We create customized RFP documents that clearly outline project requirements, evaluation criteria, and desired outcomes.",
      descriptionHeadingSecond: "Vendor Selection: ",
      descriptionSecond:
        "Our team assists in the vendor selection process by providing detailed assessments and recommendations, ensuring you choose the best partners for your needs.",
      bgColor: "bg-green-50",
    },
    {
      title: "Bespoke Transport Policies",
      description:
        "Design and implement transport policies to address workforce needs, ensuring compliance and satisfaction, with step-by-step implementation plans across your organization.",
      bgColor: "bg-orange-50",
    },
    {
      title: "Employee Mobility Consulting",
      description:
        "Conduct thorough audits of employee mobility programs to identify improvements and recommend eco-friendly practices and technologies to reduce the environmental impact of corporate transportation.",
      image: "/transport-policies.jpg",
      bgColor: "bg-pink-50",
    },
    {
      title: "Additional Consulting Services",
      description:
        "Review of Current Transportation Patterns, Audits of Employee Mobility Programs, Eco-Friendly Practices and Technologies, Other Consulting Services Related to Corporate Mobility tailored to meet unique business needs.",
      bgColor: "bg-green-50",
    },
  ];
  return (
    <div className="bg-[#fff] py-10 px-6">
      <Container>
        <div className="flex flex-col items-center">
          <div className="text-center w-full">
            <h2 className="font-semibold text-[32px] text-[#000088] pb-[40px]">
              Our Offerings
            </h2>
          </div>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              className={`${item.bgColor} overflow-hidden shadow-md rounded-2xl mb-6`}
            >
              <img className="w-full" src={Offering_img.src} />
              <div className="p-4">
                <h3 className="text-[20px] text-[#333333] font-bold mb-[10px]">
                  {item.title}
                </h3>
                <p className="text-[#333333] text-[16px]">
                  <span className="font-bold">{item.descriptionHeading}</span>
                  {item.description}
                </p>
                <p className="text-[#333333] text-[16px] mt-[12px]">
                  <span className="font-bold">
                    {item.descriptionHeadingSecond}
                  </span>
                  {item.descriptionSecond}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Offering;
