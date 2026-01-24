import React, { useState } from "react";
import right_image from "../assets/rightimage.png";
import logo from "../assets/image 3.png";
import LoginForm from "../Components/LoginForm";
import RegisterForm from "../Components/RegisterForm";

const Authorization = () => {
  const [isLogin, setLogin] = useState(true);

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="p-5">{isLogin ? <LoginForm /> : <RegisterForm />}</div>

        <div className="relative">
          <img src={right_image} alt="" />

          <div className="absolute bottom-[150px] left-1/2 -translate-x-1/2 flex items-center gap-3">
            <div
              onClick={() => setLogin(true)}
              className={`cursor-pointer rounded-full bg-[#FBA457] transition-all
        ${isLogin ? "w-8 h-8 shadow-lg" : "w-5 h-5"}
      `}
            ></div>

            <div
              onClick={() => setLogin(false)}
              className={`cursor-pointer rounded-full bg-[#FBA457] transition-all
        ${!isLogin ? "w-8 h-8 shadow-lg" : "w-5 h-5"}
      `}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Authorization;
