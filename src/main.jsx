import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./Pages/Home.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Chat from "./Pages/Chat.jsx";
import Authorization from "./Pages/Authorization.jsx";
import Profile from "./Pages/Profile.jsx";
import Work from "./Pages/Work.jsx";
import Moizakazi from "./Pages/moizakazi.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/Chat",
        element: <Chat />,
      },
      {
        path: "/Work",
        element: <Work />,
      },
      {
        path: "/Profile",
        element: <Profile />,
      },
      {
        path: "/auth",
        element: <Authorization />,
      },
      {
        path:'/Zakazi',
        element:<Moizakazi/>
      }
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <>
    <RouterProvider router={router} />
  </>,
);
