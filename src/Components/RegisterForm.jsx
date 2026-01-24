import React, { useState } from 'react'

const RegisterForm = () => {
  const [userType, setUserType] = useState('executor')

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-[509px]">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-12">
          <div className="w-10 h-10 bg-emerald-500 rounded flex items-center justify-center">
            <span className="text-white font-bold text-xl">WT</span>
          </div>
          <span className="text-2xl font-semibold text-gray-800">worktap</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <p className="text-[16px] text-[#2D3748] mb-1">Давайте создадим Ваш аккаунт</p>
          <h2 className="text-[30px] font-semibold text-[#1A202C]">
            Заполните все поля
          </h2>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-6">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[14px] text-[#2D3748]">
              Ваше имя
            </label>
            <input
              id="name"
              type="text"
              placeholder="Имя"
              className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
            />
          </div>

          {/* Surname */}
          <div className="flex flex-col gap-2">
            <label htmlFor="surname" className="text-[14px] text-[#2D3748]">
              Ваше фамилия
            </label>
            <input
              id="surname"
              type="text"
              placeholder="Фамилия"
              className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
            />
          </div>

          {/* Email */}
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

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-[14px] text-[#2D3748]">
              Телефон номер
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Телефон"
              className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
            />
          </div>

          {/* Password */}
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

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-[14px] text-[#2D3748]">
              Повтарите пароль
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Пароль"
              className="outline-none border-b border-[#CBD5E0] pb-2 text-[#1A202C] placeholder:text-[#A0AEC0]"
            />
          </div>

          {/* User Type Radio Buttons */}
          <div className="flex gap-8 mt-2">
            <label className="flex items-center gap-2 text-[14px] text-[#2D3748] cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="executor"
                checked={userType === 'executor'}
                onChange={(e) => setUserType(e.target.value)}
                className="accent-green-500"
              />
              Я исполнитель
            </label>
            <label className="flex items-center gap-2 text-[14px] text-[#2D3748] cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="customer"
                checked={userType === 'customer'}
                onChange={(e) => setUserType(e.target.value)}
                className="accent-green-500"
              />
              Я заказчик
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="mt-4 bg-[#38A169] hover:bg-[#2F855A] text-white py-3 rounded-[12px] text-[16px] font-medium transition-colors"
          >
            Зарегистрироваться
          </button>

          {/* Login Link */}
          <p className="text-center text-[14px] text-[#2D3748] mt-2">
            У Вас есть аккаунт?{' '}
            <span className="text-[#FF784B] cursor-pointer hover:underline">
              Войдите
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterForm