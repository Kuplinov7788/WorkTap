import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Services from "./Pages/Services.jsx";
import Contactuse from "./Pages/Contactuse.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import Vipolneno from "./Pages/Vipolneno.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/services",
    element: <Services />,
  },
    {
    path: "/contactuse",
    element: <Contactuse />,
  },
      {
    path: "/aboutUs",
    element: <AboutUs />,
  },
        {
    path: "/vipolneno",
    element: <Vipolneno />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
