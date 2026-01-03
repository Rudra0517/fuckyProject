import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-[200px] h-[90vh] bg-[#051C5B] flex flex-col items-center justify-between fixed top-[10vh]">
      <div className="w-[100%] h-[400px] flex flex-col items-center justify-center">
        <ul className="h-[100%] w-[100%] flex flex-col items-center justify-evenly">
          <li className="bg-[#97dcd8a0] w-[80%] py-3 rounded-lg text-[white] flex items-center justify-center font-mono font-bold">
            <Link to="/dashboard">Home</Link>
          </li>
          <li className="bg-[#97dcd8a0] py-3 rounded-lg text-[white] font-mono font-bold flex items-center justify-center w-[80%]">
            <Link to="/dashboard/githubusers">GitHubUsers</Link>
          </li>
          <li className="bg-[#97dcd8a0] py-3 rounded-lg text-[white] font-mono font-bold flex items-center justify-center w-[80%]">
            <Link to="/dashboard/products">Products</Link>
          </li>
          <li className="bg-[#97dcd8a0] py-3 rounded-lg text-[white] font-mono font-bold flex items-center justify-center w-[80%]">
            <Link to="/dashboard/friends">Friends</Link>
          </li>
        </ul>
      </div>
      <div className="w-[100%] h-[100px] flex flex-col items-center justify-center">
        <button className="bg-[#97dcd8a0] px-[2rem] py-2 rounded-lg text-[white] font-mono font-bold">
          <Link
            to="/login"
            onClick={() => localStorage.removeItem("jwt_token")}
          >
            Logout
          </Link>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
