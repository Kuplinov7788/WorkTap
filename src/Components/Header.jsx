import React from "react";
import { Link } from "react-router-dom";

const UserList = () => {
  return (
    <div className="">
      <ul className="flex items-center justify-around">
        <li>
          <Link to="/Birja">Биржа</Link>
        </li>
        <li>
          <Link to="/Work">Ворки</Link>
        </li>
        <li>
          <Link to="/Profile">Профиль</Link>
        </li>
        <li>
          <Link to="/CreateWork">Создать ворк</Link>
        </li>
        <li>
          <Link to="/Chat">Чат</Link>
        </li>
        <li>
        </li>
      </ul>
    </div>
  );
};

export default UserList;
