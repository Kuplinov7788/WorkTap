import React from "react";
import { Link } from "react-router-dom";
import Image from "../assets/Frame 84 (5).png";
import Image2 from "../assets/rasm.png";

const Vipolneno = () => {
  return (
    <div className="bg-[#F6FAFD]">
      <div className="flex justify-center py-8">
        <img src={Image} alt="Frame" />
      </div>
      <div className=" ">
        <h1 className="  flex justify-center text-4x1 font-bold  font-2 ">
          Поздравляем!
        </h1>
        <p className=" flex justify-center font-medium mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nibh et
          volutpat sagittis, turpis sed cum massa.
        </p>
        <div className=" flex  justify-center mt-10">
          <img src={Image2} alt="" />
        </div>
      </div>

      <div className="flex justify-between mx-10  mt-10 ">
        <Link to="/aboutUs">
          <div className="flex items-center justify-center bg-[#b1afbb] rounded-2xl w-40 h-10 text-black font-medium px-4">
            Назад
          </div>
        </Link>

        <div className="flex items-center justify-center bg-[#1DBF73] rounded-2xl w-40 h-10 text-white font-medium px-4">
          Опубликовать
        </div>
      </div>
    </div>
  );
};

export default Vipolneno;
