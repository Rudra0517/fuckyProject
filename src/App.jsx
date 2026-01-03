import React, { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/Routes";
import { ToastContainer } from "react-toastify";
import { GlobalContext } from "./globalContext/GlobalContext";
import axios from "axios";

const App = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [login, setLogin] = useState(false);
  const [friends, setFriends] = useState([]);
  // fetching from fake store API
  const fetchProducts = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products");

    setProducts(data);
  };

  // fetching from github
  const fetchGithubUsers = async () => {
    const { data } = await axios.get("https://api.github.com/users");
    setUsers(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchGithubUsers();
  }, []);
  return (
    <div>
      <GlobalContext.Provider
        value={{
          products,
          setProducts,
          users,
          setUsers,
          login,
          setLogin,
          friends,
          setFriends,
        }}
      >
        <RouterProvider router={routes} />
        <ToastContainer />
      </GlobalContext.Provider>
    </div>
  );
};

export default App;
