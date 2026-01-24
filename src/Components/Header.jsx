import React from 'react'
import logo from "../assets/worktap.png"
import { Link } from 'react-router-dom'

const Header = () => {

  // Bolalar link nomini shu joydan ozgar tamiz

  let navigate = [
    {
      name: "Биржа",
      links: "/Birka"
    },
    {
      name: "Ворки",
      links: "/Birka"
    },
    {
      name: "Профиль  ",
      links: "/Birka"
    },
    {
      name: "Создать ворк",
      links: "/Birka"
    },
    {
      name: "Мой заказ",
      links: "/Birka"
    },
  ]

  return (
    <>

      <nav className='py-[25px] '>

        <div className="max-w-full w-[85%] mx-auto ">
          <div className="flex items-center justify-between ">
            <img src={logo} alt="" />

            <ul className='flex gap-10'>
              {navigate.map((e) => (
                <Link to={e.links}>
                  <li>{e.name}</li>
                </Link>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button className='text-yashil bg-[#F2F0FE] py-[10px] px-[30px] rounded-full hover:bg-yashil font-medium transition  hover:text-white'>
                Регистрация
              </button>

              <button className='text-white bg-yashil py-[10px] px-[30px] rounded-full hover:bg-[#f2f0fe] font-medium transition  hover:text-yashil'>
                Регистрация
              </button>
            </div>
          </div>






        </div>

      </nav>




    </>
  )
}

export default Header