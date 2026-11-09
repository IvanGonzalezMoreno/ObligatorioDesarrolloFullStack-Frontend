import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import RutaProtegida from "./components/RutaProtegida";
import Dashboard from "./pages/Dashboard";
import Animales from "./pages/Animales";
import Establecimientos from "./pages/Establecimientos";
import Razas from "./pages/Razas";
import Movimientos from "./pages/Movimientos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route path="/dashboard" element={<RutaProtegida><Dashboard /></RutaProtegida>} />
        <Route path="/animales" element={<RutaProtegida><Animales /></RutaProtegida>} />
        <Route path="/establecimientos" element={<RutaProtegida><Establecimientos /></RutaProtegida>} />
        <Route path="/razas" element={<RutaProtegida><Razas /></RutaProtegida>} />
        <Route path="/movimientos" element={<RutaProtegida><Movimientos /></RutaProtegida>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;