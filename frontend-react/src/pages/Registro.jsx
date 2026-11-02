import "../estilos.css";
    
function Registro() {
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

        <form>
          <div className="grupo-formulario">
            <label htmlFor="nombre">Nombre completo</label>
            <input type="text" id="nombre" name="nombre" placeholder="Tu nombre y apellido"/>
          </div>

          <div className="grupo-formulario">
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" name="email" placeholder="nombre@ejemplo.com"/>
          </div>

          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input type="password" id="password" name="password" placeholder="Creá una contraseña"/>
          </div>

          <div className="grupo-formulario">
            <label htmlFor="confirmar-password">Confirmar contraseña</label>
            <input type="password" id="confirmar-password" name="confirmar-password" placeholder="Repetí tu contraseña"/>
          </div>

          <button type="button" className="boton-principal">Crear cuenta</button>
        </form>

        <p className="texto-registro">
          ¿Ya tenés una cuenta?{" "}
          <a href="login.html">Iniciar sesión</a>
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
