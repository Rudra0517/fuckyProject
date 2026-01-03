import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    mail: "",
    DOB: "",
    password: "",
    rePassword: "",
    role: "",
  });
  const [status, setStatus] = useState(true);
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    for (let val in formData) {
      if (formData[val] === "") {
        setStatus(false);
        return;
      }
    }
    setStatus(true);
  }, [formData]);
  const navigate = useNavigate();
  const handleForm = (e) => {
    e.preventDefault();
    if (formData.password !== formData.rePassword) {
      toast.error("re-password is mismatched!!!", { position: "top-center" });
      return;
    }
    if (localStorage.getItem("details")) {
      toast.error("You are already Registered", { position: "top-center" });
      return;
    }
    localStorage.setItem("details", JSON.stringify(formData));
    toast.success("Registered successfully", { position: "top-center" });
    setFormData({
      fname: "",
      lname: "",
      mail: "",
      DOB: "",
      password: "",
      rePassword: "",
      role: "",
    });

    navigate("/login");
  };
  return (
    <div className="h-[100vh] w-full flex items-center justify-center bg-[#EEEEEE]">
      <form
        onSubmit={handleForm}
        className="w-full max-w-md space-y-4 rounded-[20px] backdrop-blur-lg bg-[#FEFEFE] p-6 shadow-md flex flex-col items-center justify-center"
      >
        <h2 className="text-center text-2xl font-bold">Register</h2>
        <input
          type="text"
          placeholder="Enter first name"
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="fname"
          value={formData.fname}
          onChange={handleInput}
        />
        <input
          type="text"
          placeholder="Enter last name"
          className="w-full rounded  p-2 border-l-2 border-black outline-none bg-gray-100"
          name="lname"
          value={formData.lname}
          onChange={handleInput}
        />
        <input
          type="mail"
          placeholder="Enter your mail id"
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="mail"
          value={formData.mail}
          onChange={handleInput}
        />
        <input
          type="date"
          className="w-full rounded p-2 border-l-2 border-black outline-none font-mono text-slate-500 bg-gray-100"
          name="DOB"
          value={formData.DOB}
          onChange={handleInput}
        />
        <select
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="role"
          onChange={handleInput}
          value={formData.role}
        >
          <option>Select</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <input
          type="password"
          placeholder="Enter password"
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="password"
          value={formData.password}
          onChange={handleInput}
        />
        <input
          type="password"
          placeholder="re-Enter password"
          className="w-full rounded p-2 border-l-2 border-black outline-none bg-gray-100"
          name="rePassword"
          value={formData.rePassword}
          onChange={handleInput}
        />

        <button
          type="submit"
          className={`bg-blue-600 px-3 py-2 rounded-md text-white font-mono ${
            status ? "cursor-pointer" : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={!status}
        >
          SUBMIT
        </button>
        <p>
          Already have an account?
          <span className="text-[blue]">
            <Link to="/login">Signin </Link>
          </span>
          here
        </p>
      </form>
    </div>
  );
};

export default Register;
