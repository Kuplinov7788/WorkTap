import UserList from "./Components/Header";
import { Outlet } from "react-router-dom";
import Authorization from "./Pages/Authorization";
import Header from "./Components/Header";

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default App;
