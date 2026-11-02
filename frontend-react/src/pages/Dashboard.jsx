import "../estilos.css";
import BarraLateral from "../components/BarraLateral";
import TarjetaResumen from "../components/TarjetaResumen";
import TablaAnimales from "../components/TablaAnimales";

function Dashboard() {
  return (
    <div className="pagina-dashboard">

      <BarraLateral />

      <main className="contenido-dashboard">
        <header className="encabezado-dashboard">
          <div>
            <p className="texto-saludo">PANEL DE CONTROL</p>
            <h2>Buen día, Usuario</h2>
            <p className="descripcion-dashboard">
              Este es el resumen de la actividad de tu establecimiento.
            </p>
          </div>

          <a href="#" className="boton-dashboard">
            + Registrar animal
          </a>
        </header>

        <section className="resumen-dashboard">
          <TarjetaResumen
            icono="AN"
            titulo="Total de animales"
            valor="1.248"
            descripcion="Animales registrados"
          />

          <TarjetaResumen
            icono="ES"
            titulo="Establecimientos"
            valor="3"
            descripcion="Establecimientos registrados"
          />

          <TarjetaResumen
            icono="MV"
            titulo="Movimientos"
            valor="86"
            descripcion="Movimientos registrados"
          />
        </section>

        <section className="seccion-dashboard">
          <div className="titulo-seccion">
            <div>
              <h3>Actividad del establecimiento</h3>
              <p>Visualización general de la actividad.</p>
            </div>
          </div>

          <div className="espacio-grafica">
            <div className="icono-grafica">↗</div>
            <p>Espacio reservado para la gráfica</p>
            <span>
              La visualización se implementará en una etapa posterior.
            </span>
          </div>
        </section>

        <section className="seccion-dashboard">
          <div className="titulo-seccion">
            <div>
              <h3>Animales recientes</h3>
              <p>
                Ejemplo de cómo se mostrarán los animales registrados.
              </p>
            </div>
            <a href="#" className="enlace-ver-todos">Ver todos</a>
          </div>

          <TablaAnimales />
        </section>

        <footer className="pie-dashboard">
          CampoGestión · Sistema de gestión ganadera
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
