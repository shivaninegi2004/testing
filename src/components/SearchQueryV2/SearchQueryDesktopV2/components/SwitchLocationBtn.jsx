import SwitchlocationiconV2 from "@/assets/image/switchlocationiconV2.svg";
import Image from "next/image";

const SwitchLocationBtn = ({ onClick = () => {} }) => {
  return (
    <button
      onClick={onClick}
      className="absolute top-[50%] left-[50%] z-50 -translate-x-[50%] -translate-y-[50%]"
    >
      <Image src={SwitchlocationiconV2} alt="" />
    </button>
  );
};

export default SwitchLocationBtn;
