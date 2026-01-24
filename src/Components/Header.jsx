import React from "react";
import logo from "../assets/worktap.png";
import { Link } from "react-router-dom";
import rightimg from "../assets/rightimg.png";

const Header = () => {
  // Bolalar link nomini shu joydan ozgar tamiz

  let navigate = [
    {
      name: "Биржа",
      links: "/Birka",
    },
    {
      name: "Ворки",
      links: "/Birka",
    },
    {
      name: "Профиль  ",
      links: "/Birka",
    },
    {
      name: "Создать ворк",
      links: "/Birka",
    },
    {
      name: "Мой заказ",
      links: "/Birka",
    },
  ];

  let darslar = [
    {
      name: "Тексты и переводы ",
    },
    {
      name: "Разработка ",
    },
    {
      name: "Дизайн ",
    },
    {
      name: "Аудио, видео монтаж  ",
    },
    {
      name: "SEO и оптимизация ",
    },
    {
      name: "Бизнес и жизнь ",
    },
    {
      name: "Соцсети и реклама",
    },
  ];

  return (
    <>
      <nav className="py-[25px] ">
        <div className="max-w-full w-[85%] mx-auto ">
          <div className="flex items-center justify-between ">
            <Link to="/">
              <img src={logo} alt="" />
            </Link>

            <ul className="flex gap-10">
              {navigate.map((e) => (
                <Link to={e.links}>
                  <li className="hover:text-yashil transition">{e.name}</li>
                </Link>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button className="text-yashil bg-seri py-[10px] px-[30px] rounded-full hover:bg-yashil font-medium transition  hover:text-white">
                Регистрация
              </button>

              <button className="text-white bg-yashil py-[10px] px-[30px] rounded-full hover:bg-seri font-medium transition  hover:text-yashil">
                Регистрация
              </button>
            </div>
          </div>

          <div className="flex items-center  justify-between py-15">
            <div className="left w-[512px] flex flex-col gap-7">
              <h1 className="text-[36px] font-bold">
                Покупайте фриланс-услуги в{" "}
                <span className="text-yashil">два клика</span>{" "}
              </h1>

              <p className="text-[18px]">
                Ворк — единица работы продавца, которую можно купить как товар в
                магазине{" "}
              </p>

              <div className="bg-seri rounded-full flex w-[450px] justify-between items-center ">
                <input
                  className="p-4  w-full focus:outline-none"
                  placeholder="Что нужно сделать?"
                  type="text"
                />

                <button className="bg-orang py-3 rounded-full text-5 font-medium text-white px-10 mr-1">
                  Найти
                </button>
              </div>

              <div className="flex flex-col gap-5 ">
                <p className="font-[16px]">Выберите рубрику, чтобы начать</p>

                <div className="flex flex-wrap gap-2 ">
                  {darslar.map((e) => (
                    <button className="border-2 border-seri py-[10px] px-[20px] rounded-full">
                      {e.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="right pb-7 ">
              <img className="w-120" src={rightimg} alt="" />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
