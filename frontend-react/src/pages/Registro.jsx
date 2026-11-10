import { useState } from "react";
import { useForm } from "react-hook-form";
import "../estilos.css";
import { registrarUsuario } from "../services/authService";
import { Link } from "react-router-dom";

function Registro() {
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm();

  async function manejarRegistro(datos) {
    setMensaje("");
    setError("");

    try {
      setCargando(true);

      const usuario = await registrarUsuario({
        username: datos.username,
        password: datos.password
      });

      setMensaje(`¡Usuario ${usuario.username} registrado correctamente!`);
      reset();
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

        <form onSubmit={handleSubmit(manejarRegistro)}>
          <div className="grupo-formulario">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              type="text"
              id="username"
              placeholder="Elegí un nombre de usuario"
              {...register("username", {
                required: "El nombre de usuario es obligatorio."
              })}
            />
            {errors.username && <p role="alert">{errors.username.message}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="Creá una contraseña"
              {...register("password", {
                required: "La contraseña es obligatoria."
              })}
            />
            {errors.password && <p role="alert">{errors.password.message}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="confirmar-password">Confirmar contraseña</label>
            <input
              type="password"
              id="confirmar-password"
              placeholder="Repetí tu contraseña"
              {...register("confirmarPassword", {
                required: "Tenés que confirmar tu contraseña.",
                validate: (valor) =>
                  valor === watch("password") || "Las contraseñas no coinciden."
              })}
            />
            {errors.confirmarPassword && (
              <p role="alert">{errors.confirmarPassword.message}</p>
            )}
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