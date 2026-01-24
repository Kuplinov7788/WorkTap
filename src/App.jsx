import UserList from "./Components/Header";
import { Outlet } from "react-router-dom";
import Authorization from "./Pages/Authorization";

const App = () => {
  return (
    <div>
      
      <Outlet />
    </div>
  );
};

export default App;
