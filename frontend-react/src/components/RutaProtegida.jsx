import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Dashboard from "../pages/Dashboard";

function RutaProtegida() {
  const token = useSelector((state) => state.auth.token);

  return token ? <Dashboard /> : <Navigate to="/login" replace />;
}

export default RutaProtegida;