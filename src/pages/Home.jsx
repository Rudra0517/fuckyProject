import React from "react";

const Home = () => {
  return (
    <div className="h-full w-full flex bg-[#EEEEEE]">
      <div className="h-full w-[50%] flex flex-col items-center justify-evenly">
        <div className="h-[40%] w-[70%] box-border ">
          <p className="text-7xl font-bold font-sans">
            The best way to showcase your project
          </p>
          <br />
          <br />
          <p className="tracking-[1.5px]">
            Here you can put a short description about your project
          </p>
          <br />
          <br />
          <div className="w-[80%] h-[50px] flex items-center justify-between">
            <button className="w-[40%] h-[100%] bg-[#2563EB] rounded-md flex items-center justify-center text-[white]">
              Try for free
            </button>
            <button className="w-[50%] h-[100%] border-[2px] border-[black] rounded-md flex items-center justify-center">
              See how it works
            </button>
          </div>
        </div>
      </div>
      <div className="h-full w-[50%] flex justify-center items-center">
        <img
          src="https://juantabares.co/wp-content/uploads/2023/07/JUAN_TABARES_HOME_3-e1690470650905-1024x1021.png"
          alt=""
          className="h-[80%] w-[70%]"
        />
      </div>
    </div>
  );
};

export default Home;
