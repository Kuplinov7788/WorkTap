import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Image from "../assets/Frame 84 (2).png";
import Image2 from "../assets/Frame 123.png";
import { Plus } from "lucide-react";

const Services = () => {
  const [workDescription, setWorkDescription] = useState("");
  const [workPlaceholder, setWorkPlaceholder] = useState("Кратко опишите свой ворк");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [questionPlaceholder, setQuestionPlaceholder] = useState("Введите вопрос");
  const [answerPlaceholder, setAnswerPlaceholder] = useState("Введите ответ");

  return (
    <div className="min-h-screen bg-[#F6FAFD] mb-10">
      

        <div className="flex justify-center py-8">
          <img src={Image} alt="Frame" />
        </div>

      <div className="max-w-4xl mx-auto px-6 ">
        <h1 className="mb-4 text-base font-semibold text-gray-800 mt-4">Описание</h1>

        <img src={Image2} alt="Icon" className="" />

        <div className="flex items-center gap-4 rounded-xl  px-4 py-2 mb-6">
          <input
            type="text"
            value={workDescription}
            onChange={(e) => setWorkDescription(e.target.value)}
            onFocus={() => setWorkPlaceholder("")}
            onBlur={() =>
              setWorkPlaceholder(workDescription ? "" : "Кратко опишите свой ворк")
            }
            placeholder={workPlaceholder}
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-300"
          />
        </div>

        <div className="w-full max-w-4xl mx-auto p-6 bg-[#f3f5f7] rounded-lg">
          <h2 className="text-xl font-semibold mb-6">Часто задаваемые вопросы</h2>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Вопрос
                </label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onFocus={() => setQuestionPlaceholder("")}
                  onBlur={() =>
                    setQuestionPlaceholder(question ? "" : "Введите вопрос")
                  }
                  placeholder={questionPlaceholder}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ответ
                </label>
                <input
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onFocus={() => setAnswerPlaceholder("")}
                  onBlur={() =>
                    setAnswerPlaceholder(answer ? "" : "Введите ответ")
                  }
                  placeholder={answerPlaceholder}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
                />
              </div>

              <button className="w-full py-3 bg-pink-200 text-pink-600 rounded-lg font-medium hover:bg-pink-300 transition-colors">
                Удалить
              </button>
            </div>

            <div className="flex items-center justify-center bg-purple-50 rounded-lg p-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-400 rounded-full mb-4">
                  <Plus size={32} className="text-white" />
                </div>
                <p className="text-orange-400 font-medium">Добавить вопрос-ответ</p>
              </div>
            </div>
          </div>
        </div>
      </div>



            <div className="flex justify-between mx-10 mb-4">
        <Link to="/about">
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

export default Services;
