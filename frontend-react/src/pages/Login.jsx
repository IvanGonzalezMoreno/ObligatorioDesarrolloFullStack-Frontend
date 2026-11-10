import { useState } from "react";
import { useForm } from "react-hook-form";
import "../estilos.css";
import Marca from "../components/Marca";
import { iniciarSesion } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { iniciarSesion as guardarSesion } from "../features/auth/authSlice";

function Login() {
  const [error, setError] = useState(() =>
    sessionStorage.getItem("sesionExpirada")
      ? "Tu sesión expiró. Volvé a iniciar sesión."
      : ""
  );
  const [cargando, setCargando] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    mode: "onChange",
    defaultValues: { username: "", password: "" }
  });

  const navegar = useNavigate();
  const dispatch = useDispatch();

  async function manejarLogin(datos) {
    setError("");
    sessionStorage.removeItem("sesionExpirada");

    try {
      setCargando(true);

      const resultado = await iniciarSesion({
        username: datos.username.trim(),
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
          <h2>Bienvenido de nuevo</h2>
          <p>Ingresá a tu cuenta para continuar.</p>
        </div>

        <form onSubmit={handleSubmit(manejarLogin)} noValidate>
          <div className="grupo-formulario">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              type="text"
              id="username"
              autoComplete="username"
              placeholder="Ingresá tu nombre de usuario"
              {...register("username", {
                required: "El nombre de usuario es obligatorio.",
                validate: (valor) =>
                  valor.trim() !== "" || "El nombre de usuario es obligatorio."
              })}
            />
            {errors.username && <p role="alert">{errors.username.message}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              placeholder="Ingresá tu contraseña"
              {...register("password", {
                required: "La contraseña es obligatoria."
              })}
            />
            {errors.password && <p role="alert">{errors.password.message}</p>}
          </div>

          {error && <p role="alert">{error}</p>}

          <button
            type="submit"
            className="boton-principal"
            disabled={!isValid || cargando}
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