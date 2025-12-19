import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";

import Home from "./Pages/Home";
import CreateProfile from "./Pages/CreateProfile";
import SearchPartner from "./Pages/SearchPartner";
import About from "./Pages/About";
import Request from "./Pages/Request";
import MyProfile from "./Pages/MyProfile";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Contact from "./Pages/Contact";


import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/create-profile", element: <CreateProfile /> },
      { path: "/search", element: <SearchPartner /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/request", element: <Request /> },
      { path: "/profile", element: <MyProfile /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      {
        path: "*",
        element: <h2 style={{ textAlign: "center" }}>Page Not Found</h2>,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
