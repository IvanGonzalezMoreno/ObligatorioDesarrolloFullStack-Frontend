import Marca from "./Marca";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cerrarSesion } from "../features/auth/authSlice";
import { useSelector } from "react-redux";

function BarraLateral() {
  const dispatch = useDispatch();
  const navegar = useNavigate();
  const usuario = useSelector((state) => state.auth.usuario);

  function manejarCerrarSesion() {
    localStorage.removeItem("token");
    dispatch(cerrarSesion());
    navegar("/login");
  }

  return (
    <aside className="barra-lateral">
      <a href="#" className="marca marca-dashboard">
        <Marca clase="marca-dashboard" />
      </a>

      <p className="titulo-menu">MENÚ PRINCIPAL</p>

      <nav className="menu-dashboard">
        <a href="#" className="enlace-menu activo">Inicio</a>
        <a href="#" className="enlace-menu">Animales</a>
        <a href="#" className="enlace-menu">Establecimientos</a>
        <a href="#" className="enlace-menu">Razas</a>
        <a href="#" className="enlace-menu">Movimientos</a>
      </nav>

      <div className="usuario-dashboard">
        <div className="avatar-usuario">U</div>
        <div>
          <strong>{usuario?.username || "Usuario"}</strong>
          <p>{usuario?.plan || "Sin plan"}</p>
        </div>
      </div>

      <button onClick={manejarCerrarSesion}>
        Cerrar sesión
      </button>
    </aside>
  );
}

export default BarraLateral;