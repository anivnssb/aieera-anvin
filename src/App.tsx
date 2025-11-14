import { Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import "./css/index.css";
import ProtectedRoute from "./Routes/ProtectedRoutes";
import Dashboard from "./Pages/Dashboard";
import PublicRoutes from "./Routes/PublicRoutes";

function App() {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path="/" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
