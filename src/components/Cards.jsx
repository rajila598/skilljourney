const Cards = ({image, title, subtitle, description, variant = "left", bgColor, imgSize, top}) => {
    const isRight = variant === "right";
    return (
    <>
      <div className={`${bgColor} w-148 h-89 rounded-4xl py-12 px-9 text-[#FAFAFA] relative ${isRight ? 'text-left' : 'text-right'}`}>
        <div className={`absolute ${top} ${imgSize} animate-float ${isRight ? 'left-96' : '-left-24'}`}>
          <img src={image} className="w-full" alt={title} />
        </div>
        <p className={`font-nohemi font-bold text-[32px] `}>{title}</p>
        <p className={`font-outfit text-2xl font-medium pt-2.5`}>
          {subtitle}
        </p>
        <div className={`${isRight ? 'pr-32' : 'pl-32'}`}>
          <p className={`font-outfit font-normal text-lg pt-8`}>
            {description}
          </p>
        </div>
      </div>
    </>
  );
};

export default Cards;
