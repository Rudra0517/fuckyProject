import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../globalContext/GlobalContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { login, setLogin } = useContext(GlobalContext);
  const handleClick = () => {
    localStorage.removeItem("jwt_token");
    navigate("/login");
    setLogin(false);
  };
  return (
    <nav className="h-[10vh] w-full flex items-center text-[white] justify-around bg-[#051C5B] font-mono z-10 fixed">
      <div className="h-full w-[40%] flex items-center justify-evenly">
        <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-blue-600 w-[22%]">
          Rudra
        </p>
        <ul className="w-[85%] h-full flex items-center justify-evenly">
          <li className="p-2 rounded-md font-bold" title="home">
            <Link>Home</Link>
          </li>
          <li className="p-2 rounded-md font-bold" title="about">
            About
          </li>
          <li className="p-2 rounded-md font-bold" title="contact">
            Contact
          </li>
        </ul>
      </div>
      <div className="w-[15%] h-full flex items-center justify-end">
        <div
          className=" w-[40%] h-[60%] flex items-center justify-center font-bold rounded-md bg-blue-600"
          title="login"
        >
          {login ? (
            <button onClick={handleClick}>Log Out</button>
          ) : (
            <Link to="/login">Log In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
