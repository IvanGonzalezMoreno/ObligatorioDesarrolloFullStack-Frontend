import { useState } from "react";
import "../estilos.css";
import { registrarUsuario } from "../services/authService";
import { Link } from "react-router-dom";

function Registro() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function manejarRegistro(evento) {
    evento.preventDefault();

    setMensaje("");
    setError("");

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setCargando(true);

      const usuario = await registrarUsuario({
        username,
        password
      });

      setMensaje(`¡Usuario ${usuario.username} registrado correctamente!`);

      setUsername("");
      setPassword("");
      setConfirmarPassword("");
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="contenedor-login">
      <section className="panel-login">
        <div className="marca">
          <div className="logo">CG</div>
          <h1>CampoGestión</h1>
        </div>

        <div className="encabezado-login">
          <h2>Creá tu cuenta</h2>
          <p>Comenzá a gestionar tu establecimiento.</p>
        </div>

        <form onSubmit={manejarRegistro}>
          <div className="grupo-formulario">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(evento) => setUsername(evento.target.value)}
              placeholder="Elegí un nombre de usuario"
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
              placeholder="Creá una contraseña"
              required
            />
          </div>

          <div className="grupo-formulario">
            <label htmlFor="confirmar-password">Confirmar contraseña</label>
            <input
              type="password"
              id="confirmar-password"
              value={confirmarPassword}
              onChange={(evento) => setConfirmarPassword(evento.target.value)}
              placeholder="Repetí tu contraseña"
              required
            />
          </div>

          {error && <p role="alert">{error}</p>}
          {mensaje && <p role="status">{mensaje}</p>}

          <button
            type="submit"
            className="boton-principal"
            disabled={cargando}
          >
            {cargando ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className="texto-registro">
          ¿Ya tenés una cuenta?{" "}
          <Link to="/login">Iniciar sesión</Link>
        </p>
      </section>

      <aside className="panel-presentacion">
        <div className="contenido-presentacion">
          <span className="etiqueta">TU CAMPO, MÁS ORGANIZADO</span>
          <h2>Todo empieza con una buena gestión.</h2>
          <p>
            Centralizá la información de tu establecimiento
            y preparate para tomar mejores decisiones.
          </p>
        </div>

        <span className="texto-inferior">
          CampoGestión · Gestión inteligente
        </span>
      </aside>
    </main>
  );
}

export default Registro;