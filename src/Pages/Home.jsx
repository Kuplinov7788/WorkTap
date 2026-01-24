import { useState } from "react";
import { Link } from "react-router-dom";

import Image from "../assets/Frame 84.png";
// import About from "./About";

export default function Home() {
  const [tags, setTags] = useState([
    "Тег 1",
    "Тег 2",
    "Дизайн сайта",
    "Тег 1",
    "Тег 2",
    "Дизайн сайта",
  ]);

  const [removedTags, setRemovedTags] = useState([]);

  const removeTag = (indexToRemove) => {
    const removed = tags[indexToRemove];
    setTags(tags.filter((_, index) => index !== indexToRemove));
    setRemovedTags([...removedTags, removed]);
  };

  const restoreTag = (indexToRestore) => {
    const restored = removedTags[indexToRestore];
    setRemovedTags(removedTags.filter((_, index) => index !== indexToRestore));
    setTags([...tags, restored]);
  };

  return (
    <div className="min-h-screen bg-[#F6FAFD]">
     

      <div className="flex justify-center py-8">
        <img src={Image} alt="Frame" />
      </div>

      <div className="flex  px-70 py-10 ">
        <div className="w-full max-w-xl rounded-xl  p-6 shadow-sm">
          <div className="mb-5">
            <label className="mb-1 block text-sm text-gray-500">Название</label>
            <input
              type="text"
              placeholder="Placeholder"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm text-gray-500">
                Категория
              </label>
              <select className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400 outline-none focus:border-purple-400">
                <option>Placeholder</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm text-gray-500">
                Подкатегория
              </label>
              <select className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400 outline-none focus:border-purple-400">
                <option>Placeholder</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-500">Теги</label>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 rounded-full bg-purple-50 px-3 py-1 text-sm text-purple-600"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(index)}
                    className="ml-1  hover:text-purple-600"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {removedTags.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-gray-600">Совет:</p>
              <div className="flex flex-wrap gap-2">
                {removedTags.map((tag, index) => (
                  <button
                    key={index}
                    onClick={() => restoreTag(index)}
                    className="rounded-full border border-dashed  px-3 py-1 text-sm  hover:bg-purple-50"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end mr-20 mb-10">
        <Link
          to="/about"
          className="flex items-center justify-center bg-[#1DBF73] rounded-2xl w-40 h-10 text-white font-bold px-4"
        >
          Дальше
        </Link>
      </div>
    </div>
  );
}
