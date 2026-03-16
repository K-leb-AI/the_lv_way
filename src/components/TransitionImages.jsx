import Button from "./Button";
const TransitionImages = () => {
  return (
    <div className="hidden w-full md:grid grid-cols-2 mt-20 gap-4 items-start">
      <div className="col-span-1 h-240">
        <div className=" bg-button rounded-[20px] h-1/2"></div>
      </div>

      <div className="w-full grid grid-cols-2 grid-rows-3 h-120 gap-4">
        <div className="col-span-1 row-span-3 bg-button rounded-[20px]"></div>
        <div className="col-span-1 row-span-1 bg-button rounded-[20px]"></div>
        <div className="col-span-1 row-span-2 bg-button rounded-[20px]"></div>
      </div>
    </div>
  );
};

export default TransitionImages;
