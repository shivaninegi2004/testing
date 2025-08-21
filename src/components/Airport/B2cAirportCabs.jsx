import { baseUrl } from "@/baseUrl";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const B2cAirportCabs = (props) => {
  const banner = props.banner;
  let {schemaData}= props
  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <ScriptSchema schemaData={schemaData} />
      <div className="w-full h-[440px]">
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="text-white absolute z-10 w-[840px]">
            <h1 className="text-center text-[40px] font-bold">
              {banner?.title}
            </h1>
            <h2 className="text-center	text-[20px] mb-7">{banner?.desc}</h2>

            <p className="text-center">
              <button className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[12px_20px] text-[20px] rounded-[12px] ">
                <a href="/">Book Now</a>
              </button>
            </p>
          </div>
          <img
            src={baseUrl.baseUrl + banner?.img}
            className="object-cover h-full w-full brightness-[40%]"
          />
        </div>
      </div>
    </div>
  );
};

export default B2cAirportCabs;
