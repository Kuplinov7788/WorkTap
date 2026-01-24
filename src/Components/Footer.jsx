import React from "react";

const categories = [
  "Тексты и переводы",
  "Разработка",
  "Дизайн",
  "Аудио, видео монтаж",
  "SEO и оптимизация",
  "Бизнес и жизнь",
  "Соцсети и реклама",
];

const Header = () => {
  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white font-bold">
            WT
          </div>
          <span className="font-semibold text-lg">worktap</span>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <li className="hover:text-green-500 cursor-pointer">Биржа</li>
          <li className="hover:text-green-500 cursor-pointer">Ворки</li>
          <li className="hover:text-green-500 cursor-pointer">Конкурсы</li>
          <li className="hover:text-green-500 cursor-pointer">
            Создать заказ
          </li>
        </ul>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((_, i) => (
            <button
              key={i}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <svg
                className="w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
              </svg>
            </button>
          ))}

          {/* Profile */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <span className="text-gray-700 font-medium">
              Ернар Ибрагимов
            </span>
            <img
              src="https://img.a.transfermarkt.technology/portrait/big/8198-1748102259.jpg?lm=1"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-center max-w-4xl leading-tight mb-8">
          Ищите и находите подходящую работу среди{" "}
          <span className="text-green-500">10,000+</span> проектов и покажите на
          что Вы способны!
        </h1>

        {/* Search */}
        <div className="w-full max-w-xl mb-16">
          <label className="flex items-center gap-2 bg-white shadow-md rounded-full px-5 py-3">
            <svg
              className="h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              placeholder="Проекты, фрилансеры, услуги..."
              className="w-full outline-none text-gray-700"
            />
          </label>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-gray-50 py-16 px-4 text-center">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((item, index) => (
            <button
              key={index}
              className="px-5 py-2 rounded-full border border-gray-200 text-gray-600 text-sm hover:border-green-500 hover:text-green-500 transition"
            >
              {item}
            </button>
          ))}

          <button className="px-5 py-2 rounded-full border border-orange-400 text-orange-500 text-sm hover:bg-orange-50 transition">
            Все категории
          </button>
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Ниже все заказы по{" "}
          <span className="text-green-500">дизайну</span>
        </h2>

        <div className="flex justify-center">
          <svg
            className="w-6 h-6 text-green-500 animate-bounce"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </section>
    </>
  );
};

export default Header;
