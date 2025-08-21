import SwitchlocationiconV2 from "@/assets/image/switchlocationiconV2.svg";
import Image from "next/image";
import { HiOutlineSwitchHorizontal } from "react-icons/hi";

const SwitchLocationBtn = ({ onClick = () => {} }) => {
  return (
    <button onClick={onClick} className="absolute top-[50%] p-[6px] left-[50%] z-50 -translate-x-[50%] -translate-y-[50%] rounded-[50%] bg-white shadow-[0px_3px_20px_0px_#0000001F]">
      {/* <Image src={SwitchlocationiconV2} alt="" /> */}
      <HiOutlineSwitchHorizontal className="text-[20px]"/>
    </button>
  );
};

export default SwitchLocationBtn;
