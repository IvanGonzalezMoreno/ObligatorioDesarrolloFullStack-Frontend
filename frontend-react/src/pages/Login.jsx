import "../estilos.css";
import Marca from "../components/Marca";

function Login() {
  return (
    <main className="contenedor-login">
      <section className="panel-login">
        <Marca />

        <div className="encabezado-login">
          <h2>Bienvenido de nuevo</h2>
          <p>Ingresá a tu cuenta para continuar.</p>
        </div>

        <form>
          <div className="grupo-formulario">
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" name="email" placeholder="nombre@ejemplo.com"/>
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input type="password" id="password" name="password" placeholder="Ingresá tu contraseña"/>
          </div>

          <button type="button" className="boton-principal">Iniciar sesión</button>
        </form>

        <p className="texto-registro">
          ¿Todavía no tenés una cuenta?{" "}
          <a href="registro.html">Crear cuenta</a>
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
