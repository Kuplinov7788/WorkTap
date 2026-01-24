// import React, { useEffect, useState } from "react";
import UserList from "./Components/Header";
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div>
      <UserList />
      <Outlet />
    </div>
  );
};

export default App;
