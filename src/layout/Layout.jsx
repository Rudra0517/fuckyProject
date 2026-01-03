import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="h-screen flex flex-col m-0 p-0">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default Layout;
