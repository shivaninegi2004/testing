import React from "react";
import {baseUrl} from '@/baseUrl'

const WelcomeSection = (props) => {
  const contentTwo = props?.contentTwo || {};
  const content = contentTwo?.content || [];
  return (
    <div>
      <div className="bg-white px-8 pt-8 pb-2">
        <div className="flex-1">
          <h2 className="text-center text-[24px] mb-[25px] font-bold text-[#000088]">
            {contentTwo?.mainTitle}
          </h2>
          <p className="text-[#717171] text-[16px] font-semibold">
            {contentTwo?.mainDesc}
          </p>
        </div>

        {content.map((content, index) => (
          <div key={index} className="mb-12">
            <div className="flex flex-col md:flex-row gap-6 mt-8">
              <div className="flex-1">
                <img
                  src={baseUrl.baseUrl+content?.img}
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <h1 className="font-bold text-[#000088]">{content?.title}</h1>
                <p className="text-gray-600 mt-4">{content?.desc}</p>

                <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
                  <a href="/">Book Cab Now</a>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WelcomeSection;
