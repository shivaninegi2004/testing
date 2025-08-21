import React from "react";
import Container from "@/components/Container/Container";

const RouteInfo = () => {
  return (
    <div>
      <Container>
        <div className="bg-[#fff] p-10 pb-[20px] mb-[60px] rounded-xl">
          <h2 className="text-2xl text-[#000088] font-semibold mb-[40px]">
            Information About Mumbai - Delhi Route
          </h2>
          <table className="w-full">
            <thead>
              <tr className="text-left text-xl text-[#333333] font-bold">
                <th scope="col">Journey Details</th>
                <th scope="col">Information</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Route</td>
                <td>Mumbai to Delhi</td>
              </tr>
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Time Duration</td>
                <td>12 Hrs</td>
              </tr>
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Extra Km fare</td>
                <td>₹14/km</td>
              </tr>
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Distance</td>
                <td>1365 kms</td>
              </tr>
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Car Type</td>
                <td>Hatchback, Sedan, Suv</td>
              </tr>
              <tr className="border-b-2 text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Fuel Types</td>
                <td>Electric, Diesel, Petrol, CNG</td>
              </tr>
              <tr className="text-[#545454] h-[50px] text-base font-semibold whitespace-nowrap">
                <td className="w-[50%]">Models</td>
                <td>Dzire, Etios,Xcent, Ertiga</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
    </div>
  );
};

export default RouteInfo;
