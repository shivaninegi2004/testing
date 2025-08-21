import SearchTabOption from "./SearchTabOption";

const ServiceTabBar = ({
  selected,
  onClick = () => {},
  list = [],
  isTravelAgent,
}) => {
  return (
    <>
      <div
        className={`flex items-center p-[6px] rounded-[18px] ${
          isTravelAgent
            ? "bg-[#2222221A]"
            : " bg-[#FFFFFF33] backdrop-blur-[4px]"
        } backdrop-blur-[4px]`}
      >
        {Array.isArray(list) &&
          list.map((item, index) => (
            <SearchTabOption
              key={item.value}
              selected={selected}
              item={item}
              isTravelAgent={isTravelAgent}
              onClick={(value) => onClick(value)}
            />
          ))}
      </div>
    </>
  );
};

export default ServiceTabBar;
