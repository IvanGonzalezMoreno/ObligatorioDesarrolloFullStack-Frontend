import { useState } from "react";
import "../estilos.css";
import Marca from "../components/Marca";
import { iniciarSesion } from "../services/authService";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { iniciarSesion as guardarSesion } from "../features/auth/authSlice";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const navegar = useNavigate();
  const dispatch = useDispatch();

  async function manejarLogin(evento) {
    evento.preventDefault();

    setError("");

    try {
      setCargando(true);

      const resultado = await iniciarSesion({
        username,
        password
      });

      localStorage.setItem("token", resultado.token);
      dispatch(guardarSesion(resultado.token));

      navegar("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="contenedor-login">
      <section className="panel-login">
        <Marca />

        <div className="encabezado-login">
          <h2>Bienvenido de nuevo</h2>
          <p>Ingresá a tu cuenta para continuar.</p>
        </div>

        <form onSubmit={manejarLogin}>
          <div className="grupo-formulario">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(evento) => setUsername(evento.target.value)}
              placeholder="Ingresá tu nombre de usuario"
              required
            />
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              placeholder="Ingresá tu contraseña"
              required
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button
            type="submit"
            className="boton-principal"
            disabled={cargando}
          >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        <p className="texto-registro">
          ¿Todavía no tenés una cuenta?{" "}
          <Link to="/registro">Crear cuenta</Link>
        </p>
      </section>

      <aside className="panel-presentacion">
        <div className="contenido-presentacion">
          <span className="etiqueta">GESTIÓN GANADERA</span>
          <h2>
            Tu establecimiento,
            <br />
            en un solo lugar.
          </h2>
          <p>
            Organizá la información de tu establecimiento
            y mantené una visión clara de tu actividad.
          </p>
        </div>

        <span className="texto-inferior">
          CampoGestión · Gestión inteligente
        </span>
      </aside>
    </main>
  );
}

export default Login;