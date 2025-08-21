import Image from "next/image";
import SwitchlocationiconV2 from "@/assets/image/switchlocationiconV2.svg";

const SwitchLocationBtnMobV2 = ({ onClick = () => {} }) => {
  return (
    <>
      <button
        onClick={onClick}
        className="absolute top-[26%] right-[0px] z-50"
      >
        <Image src={SwitchlocationiconV2} alt="" />
      </button>
    </>
  );
};

export default SwitchLocationBtnMobV2;
