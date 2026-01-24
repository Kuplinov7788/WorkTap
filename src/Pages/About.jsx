import { useState } from "react";
import { Link } from "react-router-dom"; // <-- MUHIM: Link import qilindi
import Navbar from "../Components/Navbar";
import Image from "../assets/Frame 84 (1).png";

const packages = [
  {
    id: "econom",
    title: "Эконом",
    description: "Бюджетный вариант для простых задач",
    duration: "2 дня",
    revisions: "1 доработка",
    price: "5000 тг",
  },
  {
    id: "standard",
    title: "Стандарт",
    description: "Оптимальный пакет для среднего уровня",
    duration: "5 дней",
    revisions: "2 доработки",
    price: "12000 тг",
  },
  {
    id: "business",
    title: "Бизнес",
    description: "Полный пакет для профессионального результата",
    duration: "7 дней",
    revisions: "Неограниченно",
    price: "25000 тг",
  },
];

const About = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6FAFD]">
      

      <div className="flex justify-center py-6">
        <img src={Image} alt="Frame" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-8 text-2xl font-bold text-gray-800">Пакеты</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {packages.map((pkg) => {
            const isSelected = selectedPackage === pkg.id;

            return (
              <div
                key={pkg.id}
                className={`rounded-2xl border p-8 min-h-[450px] transition ${
                  isSelected
                    ? "border-white bg-[#F9FBFF]"
                    : "border-gray-200 bg-[#F9FBFF]"
                }`}
              >
                <h3 className="mb-6 text-center text-xl font-semibold text-gray-800">
                  {pkg.title}
                </h3>

                <div className="space-y-5 text-base text-gray-700">
                  <div>
                    <p className="font-medium">Описание пакета</p>
                    <p className="text-purple-400">{pkg.description}</p>
                  </div>
                  <div>
                    <p className="font-medium">Срок выполнения</p>
                    <p className="text-purple-400">{pkg.duration}</p>
                  </div>
                  <div>
                    <p className="font-medium">Количество доработок</p>
                    <p className="text-purple-400">{pkg.revisions}</p>
                  </div>
                  <div>
                    <p className="font-medium">Стоимость в тенге</p>
                    <p className="text-purple-400">{pkg.price}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPackage(isSelected ? null : pkg.id)}
                  className={`mt-8 w-full rounded-full py-3 text-base font-semibold transition ${
                    isSelected
                      ? "bg-green-500 text-white"
                      : "bg-purple-100 text-black hover:bg-purple-200"
                  }`}
                >
                  {isSelected ? "Добавлено" : "Добавить опцию"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mx-10 mb-4">
        <Link to="/">
          <div className="flex items-center justify-center bg-[#b1afbb] rounded-2xl w-40 h-10 text-black font-medium px-4">
            Назад
          </div>
        </Link>

        <Link to="/services">
          <div className="flex items-center justify-center bg-[#1DBF73] rounded-2xl w-40 h-10 text-white font-medium px-4">
            Дальше
          </div>
        </Link>
      </div>
    </div>
  );
};

export default About;
