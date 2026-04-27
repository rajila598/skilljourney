const slider = ({image, title, bgColor, wow, imgSize, left, textLeft}) => {
  return (
    <>
      <div
        className={`w-148 h-89 flex item-center justify-center ${bgColor} rounded-4xl py-12 px-9 text-[#FAFAFA] relative overflow-hidden`}
      >
        <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-30 h-30 bg-white rounded-full flex items-center justify-center">
          <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
            <i className="fi fi-rr-arrow-small-left text-2xl text-black"></i>
          </button>
        </div>
        <div className="absolute -right-9 top-1/2 -translate-y-1/2 w-30 h-30 bg-white rounded-full flex items-center justify-center">
          <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
            <i className="fi fi-rr-arrow-small-right text-2xl text-black"></i>
          </button>
        </div>
        <div className={`absolute ${imgSize} top-13 ${left} `}>
          <img src={image} alt="" />
        </div>
        <div className="absolute top-6 left-20 w-24 scale-x-[-1]">
          <img src={wow} alt="" />
        </div>
        <div className="absolute top-48 left-80 w-24">
          <img src={wow} alt="" />
        </div>
        <div className={`absolute ${textLeft} font-nohemi font-bold w-60 text-xl`}>
          <p>{title}</p>
        </div>
      </div>
    </>
  );
};

export default slider;
