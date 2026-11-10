import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../estilos.css";
import BarraLateral from "../components/BarraLateral";
import TarjetaResumen from "../components/TarjetaResumen";
import Grafica from "../components/Grafica";
import ClimaDashboard from "../components/ClimaDashboard";
import { obtenerTodosAnimales } from "../services/animalesService";
import { obtenerTodosEstablecimientos } from "../services/establecimientosService";
import { obtenerMovimientos } from "../services/movimientosService";
import { establecerAnimales } from "../features/animales/animalesSlice";
import { establecerEstablecimientos } from "../features/establecimientos/establecimientosSlice";
import { establecerMovimientos } from "../features/movimientos/movimientosSlice";

function Dashboard() {
  const dispatch = useDispatch();

  const usuario = useSelector((state) => state.auth.usuario);
  const animales = useSelector((state) => state.animales.lista);
  const establecimientos = useSelector((state) => state.establecimientos.lista);
  const movimientos = useSelector((state) => state.movimientos.lista);
  const paginacionMovimientos = useSelector((state) => state.movimientos.paginacion);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarResumen() {
      try {
        setCargando(true);
        setError("");

        const [resultadoAnimales, resultadoEstablecimientos, resultadoMovimientos] =
          await Promise.all([
            obtenerTodosAnimales(),
            obtenerTodosEstablecimientos(),
            obtenerMovimientos({}, 1, 1)
          ]);

        dispatch(establecerAnimales(resultadoAnimales || []));
        dispatch(establecerEstablecimientos(resultadoEstablecimientos || []));

        dispatch(establecerMovimientos({
          data: resultadoMovimientos.data || [],
          pagination: resultadoMovimientos.pagination || {
            page: 1,
            totalPages: 1,
            total: 0
          }
        }));
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    }

    cargarResumen();
  }, [dispatch]);

  const cantidadAnimales = animales.length;
  const cantidadEstablecimientos = establecimientos.length;
  const cantidadMovimientos =
    paginacionMovimientos.total ?? movimientos.length;

  return (
    <div className="pagina-dashboard">
      <BarraLateral />

      <main className="contenido-dashboard">
        <header className="encabezado-dashboard">
          <div>
            <p className="texto-saludo">PANEL DE CONTROL</p>
            <h2>Buen día, {usuario?.username || "Usuario"}</h2>
            <p className="descripcion-dashboard">
              Este es el resumen de la actividad de tus establecimientos.
            </p>
          </div>

          <Link to="/animales" className="boton-dashboard">
            + Registrar animal
          </Link>
        </header>

        {error && <p>{error}</p>}

        <section className="resumen-dashboard">
          <TarjetaResumen
            icono="AN"
            titulo="Total de animales"
            valor={cargando ? "..." : cantidadAnimales}
            descripcion="Animales registrados"
          />

          <TarjetaResumen
            icono="ES"
            titulo="Establecimientos"
            valor={cargando ? "..." : cantidadEstablecimientos}
            descripcion="Establecimientos registrados"
          />

          <TarjetaResumen
            icono="MV"
            titulo="Movimientos"
            valor={cargando ? "..." : cantidadMovimientos}
            descripcion="Movimientos registrados"
          />
        </section>

        <section className="seccion-dashboard">
          <div className="titulo-seccion">
            <div>
              <h3>Distribución de animales por raza</h3>
              <p>Cantidad de animales registrados según su raza.</p>
            </div>
          </div>

          <div className="espacio-grafica">
            {cargando ? <p>Cargando gráfica...</p> : <Grafica />}
          </div>
        </section>

        <ClimaDashboard establecimientos={establecimientos} />

        <footer className="pie-dashboard">
          CampoGestión · Sistema de gestión ganadera
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;