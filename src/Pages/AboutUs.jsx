import React, { useState } from "react";
import { Link } from "react-router-dom";
import Image from "../assets/Frame 84 (4).png";
import Image2 from "../assets/Frame 93 (1).png";

const AboutUs = () => {
  const [youtubeLink, setYoutubeLink] = useState("");
  const [placeholder, setPlaceholder] = useState("Введите ссылку на видео YouTube");

  return (
    <div className="min-h-screen bg-[#F6FAFD] flex flex-col items-center">
   

      <div className="flex justify-center py-8 w-full">
        <img src={Image} alt="Frame" className="max-w-full h-auto mx-auto" />
      </div>

      <div className="flex flex-col items-center w-full max-w-3xl px-6 space-y-8 text-center">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">
            Создайте свою галерею
          </h1>
          <p className="text-gray-600">
            Добавьте запоминающийся контент в свою галерею, чтобы выделиться среди конкурентов.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Фотографии ворка</h2>
          <p className="text-gray-600 mb-4">
            Загрузите фотографии, которые описывают или имеют отношение к вашему ворку. Только файлы с расширением png, jpg, jpeg.
          </p>
          <img src={Image2} alt="Work Photos" className="rounded-lg w-full max-w-sm mx-auto" />
        </div>

        <div className="flex flex-col items-center w-full max-w-md gap-2">
          <label className="text-gray-700 font-medium">Ссылка на видео YouTube</label>
          <input
            type="text"
            value={youtubeLink}
            onChange={(e) => setYoutubeLink(e.target.value)}
            onFocus={() => setPlaceholder("")}
            onBlur={() =>
              setPlaceholder(youtubeLink ? "" : "Введите ссылку на видео YouTube")
            }
            placeholder={placeholder}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-700 placeholder:text-gray-400 transition-colors"
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">Документы ворка</h1>
          <p className="text-gray-600">
            Мы рекомендуем добавлять файл документа только в том случае, если он дополнительно разъясняет услугу, которую вы будете предоставлять.
          </p>
        </div>
      </div>

                        <div className="flex justify-between mx-10 mb-4 gap-250">
              <Link to="/contactuse">
                <div className="flex items-center justify-center bg-[#b1afbb] rounded-2xl w-40 h-10 text-black font-medium px-4">
                  Назад
                </div>
              </Link>
      
       
              <Link to="/vipolneno">
                <div className="flex items-center justify-center bg-[#1DBF73] rounded-2xl w-40 h-10 text-white font-medium px-4">
                  Дальше
                </div>
              </Link>
            </div>
    </div>
  );
};

export default AboutUs;



