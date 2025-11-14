import { useDispatch } from "react-redux";
import { useLogoutMutation } from "../Api/autheApi";

import { setUser } from "../Store/authSlice";

const Dashboard = () => {
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await logout();
    dispatch(setUser(undefined));
  };

  return (
    <div className="dashboard">
      <div className="navabr">
        <button onClick={handleLogout}>Logout</button>
      </div>
      <h1>Dashboard</h1>
    </div>
  );
};

export default Dashboard;
