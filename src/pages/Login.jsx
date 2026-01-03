import React, { useContext, useEffect, useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { GlobalContext } from "../globalContext/GlobalContext";

const Login = () => {
  const [formData, setFormData] = useState({
    id: "",
    password: "",
  });
  const { login, setLogin } = useContext(GlobalContext);
  const [status, setStatus] = useState(true);
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const navigate = useNavigate();
  useEffect(() => {
    for (let val in formData) {
      if (formData[val] === "") {
        setStatus(false);
        return;
      }
    }
    setStatus(true);
  }, [formData]);

  const formHandle = (e) => {
    e.preventDefault();
    const user = localStorage.getItem("details");

    if (!user) {
      toast.error("You are not registered yet!!", { position: "top-center" });
      return;
    }
    const userDetails = JSON.parse(user);
    if (
      formData.id === userDetails.mail &&
      formData.password === userDetails.password
    ) {
      const jwt_token = "1234asdf";
      localStorage.setItem("jwt_token", jwt_token);
      setLogin(true);
      navigate("/dashboard");
    } else {
      toast.error("Invalid Credentials!!!", { position: "top-center" });
      return;
    }
  };
  return (
    <div className="h-[100vh] w-full flex items-center justify-center bg-[#EEEEEE]">
      <form
        onSubmit={formHandle}
        className="w-full max-w-md space-y-4 rounded-[20px] backdrop-blur-lg bg-[#FEFEFE] p-6 shadow-lg flex flex-col items-center justify-center"
      >
        <h2 className="text-center text-2xl font-bold">Log in</h2>
        <input
          type="mail"
          placeholder="Enter mail id"
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="id"
          value={formData.id}
          onChange={handleInput}
        />
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full rounded  p-2 border-l-2 border-black outline-none bg-gray-100"
          name="password"
          value={formData.password}
          onChange={handleInput}
        />
        <button
          type="submit"
          className={`bg-blue-600 px-3 py-2 rounded-md text-white font-mono  ${
            status ? "cursor-pointer" : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={!status}
        >
          SUBMIT
        </button>
        <p>
          If you are not registered yet?
          <span className="text-[blue]">
            <Link to="/register">Register </Link>
          </span>
          here
        </p>
      </form>
    </div>
  );
};

export default Login;
