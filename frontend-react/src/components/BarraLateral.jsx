import Marca from "./Marca";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cerrarSesion } from "../features/auth/authSlice";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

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
        <NavLink to="/dashboard" className="enlace-menu">Inicio</NavLink>
        <NavLink to="/animales" className="enlace-menu">Animales</NavLink>
        <NavLink to="/establecimientos" className="enlace-menu">Establecimientos</NavLink>
        <NavLink to="/razas" className="enlace-menu">Razas</NavLink>
        <NavLink to="/movimientos" className="enlace-menu">Movimientos</NavLink>
      </nav>

      <div className="usuario-dashboard">
        <div className="avatar-usuario">U</div>
        <div>
          <strong>{usuario?.username || "Usuario"}</strong>
          <p>{usuario?.plan || "Sin plan"}</p>
        </div>
      </div>

      <button
        className="boton-cerrar-sesion"
        onClick={manejarCerrarSesion}
      >
        Cerrar sesión
      </button>
    </aside>
  );
}

export default BarraLateral;