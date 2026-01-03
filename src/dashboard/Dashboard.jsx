import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-auto mt-[10vh]">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default Dashboard;
