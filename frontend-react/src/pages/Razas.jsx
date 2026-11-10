import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import BarraLateral from "../components/BarraLateral";
import "../estilos.css";

import {
    obtenerRazas,
    crearRaza,
    modificarRaza,
    eliminarRaza
} from "../services/razasService";

import { establecerRazas } from "../features/razas/razasSlice";

function Razas() {
    const dispatch = useDispatch();

    const usuario = useSelector((state) => state.auth.usuario);
    const razas = useSelector((state) => state.razas.lista);
    const paginacion = useSelector((state) => state.razas.paginacion);

    const esAdmin = usuario?.rol === "admin";

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const [pagina, setPagina] = useState(1);

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [razaEditando, setRazaEditando] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            nombre: "",
            descripcion: ""
        }
    });

    async function cargarRazas() {
        try {
            setCargando(true);
            setError("");

            const resultado = await obtenerRazas(pagina, 10);

            dispatch(establecerRazas({
                data: resultado.data || [],
                pagination: resultado.pagination || {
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

    useEffect(() => {
        cargarRazas();
    }, [pagina]);

    function abrirFormularioCrear() {
        setRazaEditando(null);

        reset({
            nombre: "",
            descripcion: ""
        });

        setError("");
        setMensaje("");
        setMostrarFormulario(true);
    }

    function abrirFormularioEditar(raza) {
        setRazaEditando(raza);

        reset({
            nombre: raza.nombre,
            descripcion: raza.descripcion
        });

        setError("");
        setMensaje("");
        setMostrarFormulario(true);
    }

    function cancelarFormulario() {
        setMostrarFormulario(false);
        setRazaEditando(null);

        reset({
            nombre: "",
            descripcion: ""
        });
    }

    async function manejarSubmit(datos) {
        setError("");
        setMensaje("");

        const datosRaza = {
            nombre: datos.nombre.trim(),
            descripcion: datos.descripcion.trim()
        };

        try {
            if (razaEditando) {
                await modificarRaza(razaEditando._id, datosRaza);
                setMensaje("Raza modificada correctamente");
            } else {
                await crearRaza(datosRaza);
                setMensaje("Raza creada correctamente");
            }

            cancelarFormulario();

            if (!razaEditando && pagina !== 1) {
                setPagina(1);
            } else {
                await cargarRazas();
            }
        } catch (error) {
            setError(error.message);
        }
    }

    async function manejarEliminar(raza) {
        const confirmar = window.confirm(
            `¿Estás seguro de que querés eliminar la raza ${raza.nombre}?`
        );

        if (!confirmar) return;

        setError("");
        setMensaje("");

        try {
            await eliminarRaza(raza._id);
            setMensaje("Raza eliminada correctamente");

            if (razas.length === 1 && pagina > 1) {
                setPagina(pagina - 1);
            } else {
                await cargarRazas();
            }
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="pagina-dashboard">
            <BarraLateral />

            <main className="contenido-dashboard pagina-razas">

                <header className="encabezado-dashboard">
                    <div>
                        <p className="texto-saludo">GESTIÓN GANADERA</p>
                        <h2>Razas</h2>
                        <p className="descripcion-dashboard">
                            Administrá las razas registradas en el sistema.
                        </p>
                    </div>

                    {esAdmin && (
                        <button
                            className="boton-crear-raza"
                            onClick={abrirFormularioCrear}
                        >
                            + Nueva raza
                        </button>
                    )}
                </header>

                {error && (
                    <div className="mensaje-raza mensaje-error-raza">
                        {error}
                    </div>
                )}

                {mensaje && (
                    <div className="mensaje-raza mensaje-exito-raza">
                        {mensaje}
                    </div>
                )}

                {mostrarFormulario && esAdmin && (
                    <section className="seccion-dashboard formulario-raza">
                        <div className="titulo-seccion">
                            <div>
                                <h3>
                                    {razaEditando ? "Editar raza" : "Registrar raza"}
                                </h3>
                                <p>
                                    Completá los datos de la raza.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit(manejarSubmit)}>
                            <div className="campos-formulario-raza">

                                <div className="campo-raza">
                                    <label htmlFor="nombre-raza">Nombre</label>
                                    <input
                                        id="nombre-raza"
                                        type="text"
                                        placeholder="Ej. Angus"
                                        {...register("nombre", {
                                            required: "El nombre es obligatorio.",
                                            validate: (valor) =>
                                                valor.trim() !== "" || "El nombre no puede estar vacío."
                                        })}
                                    />
                                    {errors.nombre && (
                                        <p role="alert">{errors.nombre.message}</p>
                                    )}
                                </div>

                                <div className="campo-raza">
                                    <label htmlFor="descripcion-raza">Descripción</label>
                                    <textarea
                                        id="descripcion-raza"
                                        placeholder="Descripción de la raza"
                                        rows="3"
                                        {...register("descripcion", {
                                            required: "La descripción es obligatoria.",
                                            validate: (valor) =>
                                                valor.trim() !== "" || "La descripción no puede estar vacía."
                                        })}
                                    />
                                    {errors.descripcion && (
                                        <p role="alert">{errors.descripcion.message}</p>
                                    )}
                                </div>

                            </div>

                            <div className="acciones-formulario-raza">
                                <button
                                    type="button"
                                    className="boton-cancelar-raza"
                                    onClick={cancelarFormulario}
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    className="boton-guardar-raza"
                                >
                                    {razaEditando ? "Guardar cambios" : "Registrar raza"}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                <section className="seccion-dashboard tabla-seccion-raza">

                    <div className="titulo-seccion">
                        <div>
                            <h3>Razas registradas</h3>
                            <p>
                                {paginacion.total} razas en total.
                            </p>
                        </div>
                    </div>

                    {cargando ? (
                        <p className="estado-raza">Cargando razas...</p>
                    ) : razas.length === 0 ? (
                        <p className="estado-raza">
                            Todavía no hay razas registradas.
                        </p>
                    ) : (
                        <div className="tabla-raza-contenedor">
                            <table className="tabla-razas">
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Descripción</th>
                                        {esAdmin && <th>Acciones</th>}
                                    </tr>
                                </thead>

                                <tbody>
                                    {razas.map((raza) => (
                                        <tr key={raza._id}>
                                            <td className="nombre-raza-tabla">
                                                {raza.nombre}
                                            </td>

                                            <td>{raza.descripcion}</td>

                                            {esAdmin && (
                                                <td>
                                                    <div className="acciones-tabla-raza">
                                                        <button
                                                            className="boton-editar-raza"
                                                            onClick={() => abrirFormularioEditar(raza)}
                                                        >
                                                            Editar
                                                        </button>

                                                        <button
                                                            className="boton-eliminar-raza"
                                                            onClick={() => manejarEliminar(raza)}
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {!cargando && paginacion.totalPages > 1 && (
                        <div className="paginacion-razas">
                            <button
                                disabled={pagina === 1}
                                onClick={() => setPagina(pagina - 1)}
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de {paginacion.totalPages}
                            </span>

                            <button
                                disabled={pagina === paginacion.totalPages}
                                onClick={() => setPagina(pagina + 1)}
                            >
                                Siguiente
                            </button>
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Razas;