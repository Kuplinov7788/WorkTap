import React from "react";

const jobs = [
  {
    id: 1,
    name: "UI/UX Dizayner",
    title: "Mobil ilova uchun dizayn kerak",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYaZsIghwQctRWf88f4E5vItlo_zM2Q6k5YA&s",
  },
  {
    id: 2,
    name: "Frontend Developer",
    title: "React landing page yaratish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkwf-hUldjngxu4ZfZ9G_ZnGLzNSHxEcRnnQ&s",
  },
  {
    id: 3,
    name: "Grafik Dizayner",
    title: "Logotip va brandbook tayyorlash",
    img: "https://img.a.transfermarkt.technology/portrait/big/342229-1682683695.jpg?lm=1",
  },
  {
    id: 4,
    name: "Motion Designer",
    title: "Reklama uchun animatsiya video",
    img: "https://s-cdn.sportbox.ru/images/styles/upload/fp_fotos/dd/27/133951d68ed2f12fe07e68b20fe19db566f1b6ae57b0e063871819.jpg",
  },
  {
    id: 5,
    name: "SEO Mutaxassis",
    title: "Saytni Google TOP 10 ga chiqarish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkwf-hUldjngxu4ZfZ9G_ZnGLzNSHxEcRnnQ&s",
  },
  {
    id: 6,
    name: "Backend Developer",
    title: "Node.js API yozib berish",
    img: "https://img.a.transfermarkt.technology/portrait/big/3111-1478769687.jpg?lm=1",
  },
  {
    id: 7,
    name: "Copywriter",
    title: "Landing page uchun matn yozish",
    img: "https://media.licdn.com/dms/image/v2/C5603AQHDGa2Ih6MNXQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1656699011829?e=2147483647&v=beta&t=Awe1mEB-7v7igbuZCTFB8JZTGwmAWMEjrVAjURlBCFY",
  },
  {
    id: 8,
    name: "SMM Manager",
    title: "Instagram va TikTok yuritish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgqb4EuE4Dy5SAGm1rfhC8Am8J9t-vjDg3Ow&s",
  },
  {
    id: 9,
    name: "Video Montajchi",
    title: "YouTube video montaj qilish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSicKbK7hKK2PMZLyJBtbec1a1vMTGwV0GTOg&s",
  },
  {
    id: 10,
    name: "Telegram Bot Developer",
    title: "Buyurtmalar uchun bot yaratish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGR0jW5kwQxVZJc9DLgC8axL9FACWdCUx8aw&s",
  },
];

const Header = () => {
  return (
     <div className="max-w-3xl mx-auto space-y-4">
      {jobs.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between hover:shadow-md transition"
        >
          {/* LEFT */}
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <img
              src={item.img}
              alt={item.name}
              className="w-12 h-12 rounded-full object-cover"
            />

            {/* Text */}
            <div>
              <h3 className="font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 mt-1">
                {item.name}
              </p>

              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                <span>★★★★★</span>
                <span>15 отзывов</span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="text-right">
            <p className="text-green-500 font-semibold text-sm">
              Бюджет: 50 000 ₸
            </p>

            <p className="text-xs text-gray-400 mt-1">
              4 часа назад
            </p>

            <button className="mt-3 text-sm px-4 py-1.5 border border-green-500 text-green-500 rounded-full hover:bg-green-50 transition">
              Откликнуться
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Header;
