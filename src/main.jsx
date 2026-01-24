import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./Pages/Home.jsx";
import Work from "./Pages/Work.jsx";
import Birja from "./Pages/Birja.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Chat from "./Pages/Chat.jsx";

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
        path: "/Work",
        element: <Work />,
      },
      {
        path: "/Chat",
        element: <Chat />,
      },
      {
        path: "/Birja",
        element: <Birja />,
      }
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
