import React, { useEffect, useState } from "react";
import SwitchLocationImg from "../../../../assets/image/switch_location_img.svg";
import WhyWtiCabsRupeeIcon from "../../../../assets/image/why_wti_cabs_rupee_icon.svg";

const whyWtiCabsArray = [
  {
    tripCode: 0,
    whyWtiCabs: [
      {
        title: "Your Ride, Your Destination",
        des: "Hassle-free one-way and round-trip options to suit your travel needs.",
      },
      {
        title: "Seamless Travel",
        des: "GST, tolls, and taxes covered for a worry-free journey.",
      },
      {
        title: "Rated the Best, Driven by Pros",
        des: "Polite, skilled drivers ensuring comfort every mile.",
      },
      {
        title: "Go Far with Fixed Fares",
        des: "Transparent one-way pricing with no surprises.",
      },
      {
        title: "Cabs That Wait",
        des: "Take your time at stops, your cab isn’t going anywhere!",
      },
      {
        title: "Vacation Your Way",
        des: "Comfortable sightseeing rides tailored for great memories.",
      },
      {
        title: "All Routes, All Inclusive",
        des: "Transparent fares covering most taxes and tolls.",
      },
      {
        title: "Unlimited Stops, Zero Worries",
        des: "Make multiple stops without paying extra.",
      },
      {
        title: "Drop-and-Go, Stress-Free",
        des: "Easy one-way trips to get dropped where you need.",
      },
      {
        title: "Your Journey, Simplified",
        des: "Professional drivers and serviced cabs, always ready.",
      },
      {
        title: "Explore Comfortably",
        des: "Spacious cabs for smooth sightseeing trips.",
      },
      {
        title: "Round-Trip Reliability",
        des: "Same cab, same driver—your travel companion all the way.",
      },
      {
        title: "Freedom to Explore",
        des: "Plan your own route, we’ll get you there comfortably.",
      },
      {
        title: "From Pick-Up to Paradise",
        des: "Enjoy seamless travel with experienced drivers.",
      },
      {
        title: "Tolls? Taxes? Covered!",
        des: "Inclusive pricing for most routes to make budgeting easy.",
      },
    ],
  },
  {
    tripCode: 1,
    whyWtiCabs: [
      {
        title: "Your Ride, Your Destination",
        des: "Hassle-free one-way and round-trip options to suit your travel needs.",
      },
      {
        title: "Seamless Travel",
        des: "GST, tolls, and taxes covered for a worry-free journey.",
      },
      {
        title: "Rated the Best, Driven by Pros",
        des: "Polite, skilled drivers ensuring comfort every mile.",
      },
      {
        title: "Go Far with Fixed Fares",
        des: "Transparent one-way pricing with no surprises.",
      },
      {
        title: "Cabs That Wait",
        des: "Take your time at stops, your cab isn’t going anywhere!",
      },
      {
        title: "Vacation Your Way",
        des: "Comfortable sightseeing rides tailored for great memories.",
      },
      {
        title: "All Routes, All Inclusive",
        des: "Transparent fares covering most taxes and tolls.",
      },
      {
        title: "Unlimited Stops, Zero Worries",
        des: "Make multiple stops without paying extra.",
      },
      {
        title: "Drop-and-Go, Stress-Free",
        des: "Easy one-way trips to get dropped where you need.",
      },
      {
        title: "Your Journey, Simplified",
        des: "Professional drivers and serviced cabs, always ready.",
      },
      {
        title: "Explore Comfortably",
        des: "Spacious cabs for smooth sightseeing trips.",
      },
      {
        title: "Round-Trip Reliability",
        des: "Same cab, same driver—your travel companion all the way.",
      },
      {
        title: "Freedom to Explore",
        des: "Plan your own route, we’ll get you there comfortably.",
      },
      {
        title: "From Pick-Up to Paradise",
        des: "Enjoy seamless travel with experienced drivers.",
      },
      {
        title: "Tolls? Taxes? Covered!",
        des: "Inclusive pricing for most routes to make budgeting easy.",
      },
    ],
  },

  {
    tripCode: 2,
    whyWtiCabs: [
      {
        title: "Skip the Lines",
        des: "Pre-book for zero waiting and no surge fares.",
      },
      {
        title: "Peaceful Takeoffs and Landings",
        des: "Transparent fares with no hidden charges.",
      },
      {
        title: "Your Airport Companion",
        des: "Reliable rides with experienced, courteous drivers.",
      },
      {
        title: "On Time, Every Time",
        des: "Punctual rides to keep you on schedule.",
      },
      {
        title: "Stress-Free Airport Rides",
        des: "Airport tolls and taxes already included.",
      },
      {
        title: "Arrive Calm, Fly Smooth",
        des: "No queues, no hidden costs—just seamless service.",
      },
      {
        title: "Comfort Over Chaos",
        des: "Well-maintained cabs with polite drivers.",
      },
      {
        title: "Flat Fare Advantage",
        des: "Same rate, any time, without surge pricing.",
      },
      {
        title: "No Waiting, Just Riding",
        des: "Pre-scheduled rides for effortless airport transfers.",
      },
      {
        title: "Upfront Pricing, No Surprises",
        des: "Know what you’re paying before you ride.",
      },
      {
        title: "Swift Rides to the Skies",
        des: "Reach your terminal without the hassle.",
      },
      {
        title: "Zero Surprises, Total Comfort",
        des: "Transparent pricing and courteous service.",
      },
      {
        title: "Fly Stress-Free",
        des: "Punctual pickups, hassle-free drop-offs.",
      },
      {
        title: "No Delays, No Disappointments",
        des: "Reliable airport rides tailored for your schedule.",
      },
      {
        title: "Relax, We’ve Got This",
        des: "Airport trips made simple and stress-free.",
      },
    ],
  },

  {
    tripCode: 3,
    whyWtiCabs: [
      {
        title: "More Stops, Same Price",
        des: "Pick up and drop off as many times as you need.",
      },
      {
        title: "Your Hour, Your Way",
        des: "Flexible hourly packs for all your needs.",
      },
      {
        title: "Beyond One Ride",
        des: "Multiple trips, one affordable package.",
      },
      {
        title: "Pack Your Day Right",
        des: "Cheaper than booking separate rides.",
      },
      {
        title: "Unlimited Flexibility",
        des: "Hourly rides for wherever the day takes you.",
      },
      {
        title: "Ride More, Spend Less",
        des: "All-in-one packages to save on multiple trips.",
      },
      {
        title: "Convenience in Every Hour",
        des: "Perfect for errand runs and quick stops.",
      },
      {
        title: "Plan Your Time, Not Your Rides",
        des: "Pay by the hour, use it your way.",
      },
      {
        title: "Hourly Ease",
        des: "Hassle-free travel with multiple stops included.",
      },
      {
        title: "Freedom on Demand",
        des: "A cab that moves as you do—hourly rentals made easy.",
      },
      {
        title: "One Cab, Endless Stops",
        des: "Affordable hourly rentals for all your needs.",
      },
      {
        title: "Maximize Your Time",
        des: "Hourly packs that fit your schedule.",
      },
      {
        title: "Time-Friendly Rides",
        des: "Affordable, flexible, and ready when you are.",
      },
      {
        title: "Simplify Your Day",
        des: "Multiple stops made easy with our hourly cabs.",
      },
      {
        title: "One Pack, Multiple Tasks",
        des: "Affordable rentals for efficient, multi-stop journeys.",
      },
    ],
  },
];

const WhyWtiCabsCards = (props) => {
  const [toShowWhyWti, setToShowWhyWti] = useState([]);
  const { tripCode } = props;

  const [randomOne, setRandomOne] = useState(0);
  const [randomTwo, setRandomTwo] = useState(1);
  const [randomThree, setRandomThree] = useState(2);

  useEffect(() => {
    const generateRandomNumbers = () => {
      let num1 = Math.floor(Math.random() * 15); // Random number between 0-14
      let num2 = Math.floor(Math.random() * 15);
      let num3 = Math.floor(Math.random() * 15);

      // Ensure all three numbers are unique
      while (num2 === num1) {
        num2 = Math.floor(Math.random() * 15);
      }
      while (num3 === num1 || num3 === num2) {
        num3 = Math.floor(Math.random() * 15);
      }

      setRandomOne(num1);
      setRandomTwo(num2);
      setRandomThree(num3);
    };

    generateRandomNumbers();
  }, []);

  useEffect(() => {
    const seletedWhyWti = whyWtiCabsArray.find(
      (el) => parseInt(el.tripCode) === parseInt(tripCode)
    );
    setToShowWhyWti(seletedWhyWti.whyWtiCabs);
  }, [tripCode]);

  return (
    <div>
      <>
        <div className="text-white text-[24px] font-black leading-[28px]">
          Why WTi Cabs?
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 mb-2">
          <div className="flex w-full bg-[#EDEDF3] rounded-[12px]">
            {/* <div className="flex justify-between items-center p-4">
              <div className="rounded-full flex justify-center items-center bg-blue-400">
                <img
                  src={WhyWtiCabsRupeeIcon.src}
                  alt=""
                  className="size-[60px]"
                />
              </div>
            </div> */}
            <div className="flex flex-col p-4 text-left">
              <div className="text-[#7878FF] text-[16px] font-bold w-full ">
                {/* One Way fares */}
                {toShowWhyWti[randomOne]?.title}
              </div>
              <div className="text-[#575757] text-[14px] leading-[18px] font-medium w-full">
                {/* Special one-way fares to just get dropped */}
                {toShowWhyWti[randomOne]?.des}
              </div>
            </div>
          </div>
          <div className="flex w-full bg-[#EDEDF3] rounded-[12px]">
            {/* <div className="flex justify-between items-center p-4">
              <div className="rounded-full flex justify-center items-center bg-blue-400">
                <img
                  src={WhyWtiCabsRupeeIcon.src}
                  alt=""
                  className="size-[60px]"
                />
              </div>
            </div> */}
            <div className="flex flex-col p-4 text-left">
              <div className="text-[#7878FF] text-[16px] font-bold">
                {/* One Way fares */}
                {toShowWhyWti[randomTwo]?.title}
              </div>
              <div className="text-[#575757] text-[14px] leading-[18px] font-medium">
                {/* Special one-way fares to just get dropped */}
                {toShowWhyWti[randomTwo]?.des}
              </div>
            </div>
          </div>
          <div className="flex w-full bg-[#EDEDF3] rounded-[12px]">
            {/* <div className="flex justify-between items-center p-4">
              <div className="rounded-full flex justify-center items-center bg-blue-400">
                <img
                  src={WhyWtiCabsRupeeIcon.src}
                  alt=""
                  className="size-[60px]"
                />
              </div>
            </div> */}
            <div className="flex flex-col p-4 text-left">
              <div className="text-[#7878FF] text-[16px] font-bold">
                {/* One Way fares */}
                {toShowWhyWti[randomThree]?.title}
              </div>
              <div className="text-[#575757] text-[14px] leading-[18px] font-medium">
                {/* Special one-way fares to just get dropped */}
                {toShowWhyWti[randomThree]?.des}
              </div>
            </div>
          </div>

          {/* <div className="flex w-full bg-[#EDEDF3] rounded">
                  <div className="w-[40%] flex justify-between items-center p-4">
                    <div className="rounded-full flex justify-center items-center bg-blue-400">
                      <img
                        src={SwitchLocationImg.src}
                        alt=""
                        
                        className="w-fit"
                      />
                    </div>
                  </div>
                  <div className="w-[60%] flex flex-col justify-center items-start pr-4 text-left">
                    <div className="text-[#505050] text-sm font-bold">
                      Highly Rated Drivers
                    </div>
                    <div className="text-[#848484] text-xs">
                      Special one-way fares to just get dropped
                    </div>
                  </div>
                </div>
                <div className="flex w-full bg-[#EDEDF3] rounded">
                  <div className="w-[40%] flex justify-between items-center p-4">
                    <div className="rounded-full flex justify-center items-center bg-blue-400">
                      <img
                        src={SwitchLocationImg.src}
                        alt=""
                        
                        className="w-fit"
                      />
                    </div>
                  </div>
                  <div className="w-[60%] flex flex-col justify-center items-start pr-4 text-left">
                    <div className="text-[#505050] text-sm font-bold">
                      All inclusive pricing
                    </div>
                    <div className="text-[#848484] text-xs">
                      Special one-way fares to just get dropped
                    </div>
                  </div>
                </div> */}
        </div>
      </>
    </div>
  );
};

export default WhyWtiCabsCards;
