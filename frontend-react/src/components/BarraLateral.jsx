import Marca from "./Marca";

function BarraLateral() {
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
          <strong>Usuario</strong>
          <p>Administrador</p>
        </div>
      </div>
    </aside>
  );
}

export default BarraLateral;