import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { AuthState } from "../Store/store";

export default function PublicRoutes() {
  const status = useSelector((state: AuthState) => state.auth.status);
  if (status === "unauthenticated") return <Outlet />;
  return <Navigate to="/dashboard" replace />;
}
