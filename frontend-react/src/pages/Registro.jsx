import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import "../estilos.css";
import Marca from "../components/Marca";
import { registrarUsuario, iniciarSesion } from "../services/authService";
import { iniciarSesion as guardarSesion } from "../features/auth/authSlice";

function Registro() {
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isValid }
  } = useForm({
    mode: "onChange",
    defaultValues: { username: "", password: "", confirmarPassword: "" }
  });

  const navegar = useNavigate();
  const dispatch = useDispatch();

  async function manejarRegistro(datos) {
    setError("");

    const username = datos.username.trim();

    try {
      setCargando(true);

      await registrarUsuario({
        username,
        password: datos.password
      });

      const resultado = await iniciarSesion({
        username,
        password: datos.password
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
          <h2>Creá tu cuenta</h2>
          <p>Comenzá a gestionar tu establecimiento.</p>
        </div>

        <form onSubmit={handleSubmit(manejarRegistro)} noValidate>
          <div className="grupo-formulario">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              type="text"
              id="username"
              autoComplete="username"
              placeholder="Elegí un nombre de usuario"
              {...register("username", {
                required: "El nombre de usuario es obligatorio.",
                minLength: {
                  value: 3,
                  message: "El nombre de usuario debe tener al menos 3 caracteres."
                },
                maxLength: {
                  value: 30,
                  message: "El nombre de usuario no puede superar los 30 caracteres."
                },
                pattern: {
                  value: /^[A-Za-z0-9_.-]+$/,
                  message: "Solo se permiten letras, números, punto, guion y guion bajo."
                }
              })}
            />
            {errors.username && <p role="alert">{errors.username.message}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              autoComplete="new-password"
              placeholder="Creá una contraseña"
              {...register("password", {
                required: "La contraseña es obligatoria.",
                minLength: {
                  value: 6,
                  message: "La contraseña debe tener al menos 6 caracteres."
                },
                maxLength: {
                  value: 64,
                  message: "La contraseña no puede superar los 64 caracteres."
                },
                // Al cambiar la contraseña se vuelve a validar la confirmación
                deps: ["confirmarPassword"]
              })}
            />
            {errors.password && <p role="alert">{errors.password.message}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="confirmar-password">Confirmar contraseña</label>
            <input
              type="password"
              id="confirmar-password"
              autoComplete="new-password"
              placeholder="Repetí tu contraseña"
              {...register("confirmarPassword", {
                required: "Tenés que confirmar tu contraseña.",
                validate: (valor) =>
                  valor === getValues("password") || "Las contraseñas no coinciden."
              })}
            />
            {errors.confirmarPassword && (
              <p role="alert">{errors.confirmarPassword.message}</p>
            )}
          </div>

          {error && <p role="alert">{error}</p>}

          <button
            type="submit"
            className="boton-principal"
            disabled={!isValid || cargando}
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