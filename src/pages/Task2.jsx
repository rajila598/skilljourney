import { useState } from "react";

import BigCourseCard from "../components/BigCourseCard";
import { useNavigate } from "react-router-dom";

const Task2 = () => {
  const navigate = useNavigate();
  const [activeCardId, setActiveCardId] = useState(1);
  const cardsData = [
    {
      id: 1,
      number: "23",
      title: "All Courses",
      subtitle: "courses you're powering through right now.",
      
    },
    {
      id: 2,
      number: "05",
      title: "Upcoming Courses",
      subtitle: "exciting new courses waiting to boost your skills.",
    },
    {
      id: 3,
      number: "10",
      title: "Ongoing Courses",
      subtitle: "currently happening—don't miss out on the action!",
    },
  ];
  return (
    <>
      <div className="container">
        <div className="font-outfit font-normal text-lg md:text-2xl">
          Explore our classes and master trending skills!
        </div>
        <div className="font-nohemi font-bold text-2xl md:text-3xl pt-5">
          Dive Into{" "}
          <span className="text-[#1DA077]">What’s Hot Right Now!</span>
          <i class="fi fi-ss-flame ml-2 text-yellow-400"></i>
        </div>

        {/* courses */}
        <div className="pt-12 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-stretch">
          {cardsData.map((card) => (
            <BigCourseCard
              key={card.id}
              number={card.number}
              title={card.title}
              subtitle={card.subtitle}
              isAllExpanded={activeCardId === card.id}
              onToggle={() => setActiveCardId(card.id)}
            />
          ))}
        </div>
        <div className="m-2 p-2 flex flex-col gap-5 items-center justify-center">
      <p className="font-outfit text-2xl font-medium pt-2.5">
        Click the button to go to task1.
      </p>

      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-[#1DA077] text-white font-semibold rounded-lg shadow-md hover:bg-[#178f68] hover:shadow-lg transition-all duration-300"
      >
        Task1
      </button>
    </div>
      </div>
    </>
  );
};

export default Task2;
