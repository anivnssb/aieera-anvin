import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { AuthState } from "../Store/store";

export default function ProtectedRoute() {
  const status = useSelector((state: AuthState) => state.auth.status);
  if (status === "authenticated") return <Outlet />;
  return <Navigate to="/" replace />;
}
