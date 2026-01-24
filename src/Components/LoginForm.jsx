import React from "react";
import logo from "../assets/image 3.png";


const LoginForm = () => {
  return (
    <div className="w-[509px] ml-[200px]">
      <img className="pb-[50px]" src={logo} alt="" />

      <p className="text-[16px] text-[#2D3748] mb-1">Добро пожаловать!</p>
      <h2 className="text-[30px] font-semibold text-[#1A202C] mb-8">
        Войдите в свой аккаунт
      </h2>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-[14px] text-[#2D3748]">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="E-mail"
            className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-[14px] text-[#2D3748]">
            Пароль
          </label>
          <input
            id="password"
            type="password"
            placeholder="Пароль"
            className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
          />
        </div>

        <div className="flex items-center justify-between mt-2">
          <label className="flex items-center gap-2 text-[14px] text-[#2D3748]">
            <input type="checkbox" className="accent-green-500" />
            Запомнить меня
          </label>

          <button className="text-[14px] text-[#FF784B] hover:underline">
            Забыли пароль?
          </button>
        </div>

        <button className="mt-4 bg-[#38A169] hover:bg-[#2F855A] text-white py-3 rounded-[12px] text-[16px] font-medium">
          Войти
        </button>

        <button className="flex items-center justify-center gap-3 border border-[#E2E8F0] py-3 rounded-[12px] text-[16px] font-medium text-[#1A202C]">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Или войдите с помощью Google
        </button>

        <p className="text-center text-[14px] text-[#2D3748] mt-4">
          У вас еще нет аккаунта?{" "}
          <span className="text-[#FF784B] cursor-pointer hover:underline">
            Зарегистрируйтесь бесплатно!
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
