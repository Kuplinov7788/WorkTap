import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Image from "../assets/Frame 84 (2).png";
import Image2 from "../assets/Frame 123.png";

const Contactuse = () => {
  const [requirements, setRequirements] = useState("");
  const [placeholder, setPlaceholder] = useState("Кратко опишите требования");

  return (
    <div className=" bg-[#F6FAFD]">
      

      <div className="flex justify-center py-8">
        <img src={Image} alt="Frame" className="max-w-full h-auto" />
      </div>

      <div className="max-w-3xl mt-8 mx-auto px-0 mb-8">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Расскажите покупателю, что вам нужно для начала работы над заказом.
        </h1>
        <p className="text-gray-600 mb-6">
          Структурируйте свои инструкции для покупателя в виде произвольного текста.
        </p>

        <div className="flex flex-col gap-4">
          <img src={Image2} alt="Icon" className=" mb-2" />
          <input
            type="text"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            onFocus={() => setPlaceholder("")}
            onBlur={() =>
              setPlaceholder(requirements ? "" : "Кратко опишите требования")
            }
            placeholder={placeholder}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2  bg-white text-gray-700 placeholder:text-gray-400 transition-colors"
          />
        </div>
      </div>


                  <div className="flex justify-between mx-10 mb-4">
        <Link to="/services">
          <div className="flex items-center justify-center bg-[#b1afbb] rounded-2xl w-40 h-10 text-black font-medium px-4">
            Назад
          </div>
        </Link>

 
        <Link to="/aboutUs">
          <div className="flex items-center justify-center bg-[#1DBF73] rounded-2xl w-40 h-10 text-white font-medium px-4">
            Дальше
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Contactuse;
