import { Link } from "react-router-dom";
import Image from "../assets/Group 42.png"
import Logo from "../assets/FavoriteMajor 1.png"
import Logo2 from "../assets/NotificationMajor (1) 1.png"
import Logo3 from "../assets/ChatMajor 1.png"
import Logo4 from "../assets/Слой 2.png"

const Navbar = () => {
  return (
<div className=" bg-[#F6FAFD]">
      <nav className="  py-4 flex justify-between items-center ml-8 mr-8">
      {/* <Link to="/">Home</Link>
      <Link to="/about">About</Link> */}

      <div className="">
        <img src={Logo4} alt="" />
      </div>
      <div className="">
        <ul className=" flex items-center gap-4">
          <li>Биржа</li>
          <li>Ворки</li>
          <li>Конкурсы</li>
          <li>Создать заказ</li>
        </ul>
      
      </div>
      <div className="flex gap-8">
        <div className=" flex items-center gap-4">
          <img src={Logo} alt="" />
          <img src={Logo2} alt="" />
          <img src={Logo3} alt="" />
        </div>
        <img src={Image} alt="" />
      </div>
    </nav>
</div>
  );
};

export default Navbar;
