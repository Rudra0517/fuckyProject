import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import Home from "../pages/Home";
import Dashboard from "../dashboard/Dashboard";
import DashboardHome from "../dashboard/DashboardHome";
import GithubUsers from "../dashboard/GithubUsers";
import Products from "../dashboard/Products";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "../privateroute/PrivateRoute";
import Friends from "../dashboard/Friends";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
        children: [
          {
            index: true,
            element: <DashboardHome />,
          },
          {
            path: "/dashboard/githubusers",
            element: <GithubUsers />,
          },
          {
            path: "/dashboard/products",
            element: <Products />,
          },
          {
            path: "/dashboard/friends",
            element: <Friends />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
