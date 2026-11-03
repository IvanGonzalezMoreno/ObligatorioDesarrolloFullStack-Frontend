import { Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

function RutaProtegida() {
  const token = localStorage.getItem("token");

  return token ? <Dashboard /> : <Navigate to="/login" replace />;
}

export default RutaProtegida;