import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Image1 from "../assets/images/clarity.png";
import Image2 from "../assets/images/learn.png";
import Image3 from "../assets/images/mentored.png";
import Image4 from "../assets/images/achieve.png";
import Image5 from "../assets/images/clarity2.png";
import Image6 from "../assets/images/learn2.png";
import wow from "../assets/images/wow.png";

import Cards from "../components/Cards";
import Slider from "../components/Slider";

const Home = () => {
  const navigate = useNavigate();
  const [isFirstHovered, setIsFirstHovered] = useState(false);
  const [isSecondHovered, setIsSecondHovered] = useState(false);
  return (
    <>
      <div className="w-full overflow-x-clip">
        <div className="container">
          <div className="font-outfit font-medium text-xl md:text-2xl text-[#414141]  ">
            Your SkillShikshya Journey
          </div>
          <div className="font-nohemi font-bold text-2xl md:text-[32px] text-[#2B2B2B] pt-6">
            <span className="text-[#1DA077]">Step</span> In.{" "}
            <span className="text-[#1DA077]">Skill</span> Up.{" "}
            <span className="text-[#1DA077]">Stand</span> Out{" "}
            <i className="fi fi-br-rocket-lunch text-3xl"></i>
          </div>

          {/* cards */}
          <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 overflow-visible">
            <div
              className="relative"
              onMouseEnter={() => setIsFirstHovered(true)}
              onMouseLeave={() => setIsFirstHovered(false)}
            >
              <div
                className={`absolute transition-all ease-in-out duration-700 ${isFirstHovered ? "opacity-100" : "opacity-0"}`}
              >
                <Slider
                  bgColor="bg-[#F45B5B]"
                  image={Image5}
                  wow={wow}
                  imgSize="w-48 sm:w-64 md:w-84"
                  left="left-6"
                  textLeft="left-80"
                  title="Clarity unlocked—stickers, sips, and skills all in one go!"
                />
              </div>

              <div
                className={`transition-all ease-in-out duration-400 ${isFirstHovered ? "-translate-x-200 delay-200 opacity-0" : ""}`}
              >
                <Cards
                  image={Image1}
                  bgColor="bg-[#F45B5B]"
                  imgSize="w-48 sm:w-56 md:w-72"
                  top="top-16"
                  title="Start with Clarity"
                  subtitle="Step into a better learning path."
                  variant="left"
                  description="Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth."
                />
              </div>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsSecondHovered(true)}
              onMouseLeave={() => setIsSecondHovered(false)}
            >
              <div
                className={`absolute transition-all ease-in-out duration-700 ${isSecondHovered ? "opacity-100" : "opacity-0"}`}
              >
                <Slider
                  bgColor="bg-[#5492A0]"
                  image={Image6}
                  title="Focused faces—learning mode: ON!"
                  imgSize="w-52 sm:w-72 md:w-96"
                  left="left-16"
                  textLeft="left-10"
                />
              </div>

              <div
                className={`transition-all ease-in-out duration-400 ${isSecondHovered ? "-translate-x-200 delay-200 opacity-0" : ""}`}
              >
                <Cards
                  image={Image2}
                  bgColor="bg-[#5492A0]"
                  imgSize="w-44 sm:w-52 md:w-[200px]"
                  top="top-20"
                  title="Learn by Doing"
                  subtitle="Practical skills, real projects."
                  variant="right"
                  description="Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery."
                />
              </div>
            </div>

            <Cards
              image={Image3}
              bgColor="bg-[#6C64A8]"
              imgSize="w-56 sm:w-64 md:w-[310px]"
              top="top-38"
              title="Get Mentored & Supported"
              subtitle="You're not learning alone."
              variant="left"
              description="Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own."
            />
            <Cards
              image={Image4}
              bgColor="bg-[#A88964]"
              imgSize="w-52 sm:w-60 md:w-[280px]"
              top="top-28"
              title="Achieve & Showcase"
              subtitle="Build your portfolio, get job-ready."
              variant="right"
              description="Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture."
            />
          </div>

          <div className="m-2 p-2 flex flex-col gap-5 items-center justify-center">
            <p className="font-outfit text-2xl font-medium pt-2.5">
              Click the button to go to task2.
            </p>

            <button
              onClick={() => navigate("/task2")}
              className="px-6 py-3 bg-[#1DA077] text-white font-semibold rounded-lg shadow-md hover:bg-[#178f68] hover:shadow-lg transition-all duration-300"
            >
              Task2
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
