import react from "../assets/images/react.png";
import likes from "../assets/images/likes.png";
import vue from "../assets/images/vue.png";
import pen from "../assets/images/pen.png";
import { useState } from "react";

const BigCourseCard = ({
  title,
  subtitle,
  isAllExpanded,
  number,
  onToggle,
}) => {
  return (
    <>
      <div
        onClick={onToggle}
        className={`cursor-pointer transition-all ease-in-out duration-700 flex flex-col rounded-4xl p-10 
                    ${isAllExpanded ? "w-148 bg-primary text-secondary" : "bg-secondary w-70 text-primary"}`}
      >
        

        <div
          className={`${isAllExpanded ? "opacity-100" : "opacity-0 pointer-events-none"} flex items-center justify-end gap-2 font-outfit text-lg font-semibold transition-opacity duration-500 `}
        >
          <span>View all Courses</span>
          <i className="fi fi-rr-arrow-small-right flex items-center text-2xl"></i>
        </div>

        <div
          className={`flex items-center justify-around transition-all duration-700 ${isAllExpanded ? "block " : "hidden "}`}
        >
          <div className="w-20">
            <img src={react} alt="" />
          </div>
          <div>
            <img src={likes} alt="" />
          </div>
          <div>
            <img src={vue} alt="" />
          </div>
          <div>
            <img src={pen} alt="" />
          </div>
        </div>
        <div
          className={`flex duration-700 gap-6 ${isAllExpanded ? "flex-row items-center" : "flex-col items-center justify-center"}`}
        >
        
          <div
            className={`flex items-start font-nohemi ${isAllExpanded ? "order-1 delay-75" : "order-2 delay-75"}`}
          >
            <div className="font-bold text-[150px]">{number}</div>
            <div className="font-bold text-[70px]">+</div>
          </div>
          <div
            className={`font-outfit p-2 transition-all ease-in-out duration-700 ${isAllExpanded ? "order-2" : "writing-mode-vertical -rotate-90"}`}
          >
            <div className="font-bold text-[32px]">{title}</div>
            <div className="font-normal text-lg">{subtitle}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BigCourseCard;
