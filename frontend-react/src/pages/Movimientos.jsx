import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import BarraLateral from "../components/BarraLateral";
import { obtenerTodosAnimales } from "../services/animalesService";
import { obtenerTodosEstablecimientos } from "../services/establecimientosService";
import {
    obtenerMovimientos,
    crearMovimiento,
    modificarMovimiento,
    eliminarMovimiento
} from "../services/movimientosService";
import { establecerAnimales } from "../features/animales/animalesSlice";
import { establecerEstablecimientos } from "../features/establecimientos/establecimientosSlice";
import { establecerMovimientos } from "../features/movimientos/movimientosSlice";
import "../estilos.css";

function obtenerId(elemento) {
    return elemento?._id || elemento?.id || "";
}

function obtenerNombreEstablecimiento(establecimiento) {
    if (!establecimiento) return "Sin establecimiento";
    if (typeof establecimiento === "string") return establecimiento;
    return establecimiento.nombre || "Sin establecimiento";
}

function formatearFecha(fecha) {
    if (!fecha) return "";

    const fechaSinZona = fecha.split("T")[0];
    const [año, mes, dia] = fechaSinZona.split("-");

    return `${dia}/${mes}/${año}`;
}

function obtenerFechaInput(fecha) {
    if (!fecha) return "";
    return fecha.split("T")[0];
}

function Movimientos() {
    const dispatch = useDispatch();

    const movimientos = useSelector((state) => state.movimientos.lista);
    const paginacion = useSelector((state) => state.movimientos.paginacion);
    const animales = useSelector((state) => state.animales.lista);
    const establecimientos = useSelector((state) => state.establecimientos.lista);

    const [pagina, setPagina] = useState(1);
    const totalPaginas = paginacion.totalPages || 1;

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [movimientoEditando, setMovimientoEditando] = useState(null);

    const [establecimientoOrigen, setEstablecimientoOrigen] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors }
    } = useForm({
        defaultValues: {
            animal: "",
            establecimientoDestino: "",
            fecha: ""
        }
    });

    const animalSeleccionado = watch("animal");

    const [filtros, setFiltros] = useState({
        animal: "",
        establecimientoOrigen: "",
        establecimientoDestino: "",
        fechaDesde: "",
        fechaHasta: ""
    });

    async function cargarDatos() {
        try {
            setCargando(true);
            setError("");

            const [resultadoMovimientos, resultadoAnimales, resultadoEstablecimientos] =
                await Promise.all([
                    obtenerMovimientos(filtros, pagina),
                    obtenerTodosAnimales(),
                    obtenerTodosEstablecimientos()
                ]);

            dispatch(establecerMovimientos({
                data: resultadoMovimientos.data || [],
                pagination: resultadoMovimientos.pagination || {
                    page: 1,
                    totalPages: 1,
                    total: 0
                }
            }));

            dispatch(establecerAnimales(resultadoAnimales || []));
            dispatch(establecerEstablecimientos(resultadoEstablecimientos || []));
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarDatos();
    }, [pagina, filtros]);

    function limpiarFormulario() {
        reset({
            animal: "",
            establecimientoDestino: "",
            fecha: ""
        });

        setEstablecimientoOrigen("");
        setMovimientoEditando(null);
        setMostrarFormulario(false);
    }

    function manejarSeleccionAnimal(id) {
        const animal = animales.find((item) => obtenerId(item) === id);
        const origen = obtenerId(animal?.establecimiento);

        setEstablecimientoOrigen(origen);

        setValue("animal", id, { shouldValidate: true });
        setValue("establecimientoDestino", "", { shouldValidate: true });
    }

    function iniciarEdicion(movimiento) {
        setMovimientoEditando(movimiento);
        setEstablecimientoOrigen(obtenerId(movimiento.establecimientoOrigen));

        reset({
            animal: obtenerId(movimiento.animal),
            establecimientoDestino: obtenerId(movimiento.establecimientoDestino),
            fecha: obtenerFechaInput(movimiento.fecha)
        });

        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    async function manejarEnvio(datos) {
        try {
            setError("");
            setMensaje("");

            if (movimientoEditando) {
                if (!datos.establecimientoDestino) {
                    setError("Seleccioná un establecimiento de destino.");
                    return;
                }

                if (datos.establecimientoDestino === establecimientoOrigen) {
                    setError("El destino debe ser diferente al origen.");
                    return;
                }
            } else {
                if (!datos.animal || !establecimientoOrigen ||
                    !datos.establecimientoDestino) {
                    setError("Completá todos los campos.");
                    return;
                }

                if (establecimientoOrigen === datos.establecimientoDestino) {
                    setError("El establecimiento de destino debe ser diferente al de origen.");
                    return;
                }
            }

            setGuardando(true);

            if (movimientoEditando) {
                await modificarMovimiento(obtenerId(movimientoEditando), {
                    fecha: datos.fecha,
                    establecimientoDestino: datos.establecimientoDestino
                });

                setMensaje("Movimiento actualizado correctamente. También se actualizó la ubicación del animal.");
            } else {
                await crearMovimiento({
                    animal: datos.animal,
                    establecimientoOrigen,
                    establecimientoDestino: datos.establecimientoDestino,
                    fecha: datos.fecha
                });

                setMensaje("Movimiento registrado correctamente.");
            }

            limpiarFormulario();
            await cargarDatos();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    }

    async function manejarEliminar(id) {
        const confirmar = window.confirm(
            "¿Estás seguro de eliminar este movimiento? El backend devolverá el animal al establecimiento de origen."
        );

        if (!confirmar) return;

        try {
            setError("");
            setMensaje("");

            await eliminarMovimiento(id);

            setMensaje("Movimiento eliminado correctamente.");
            await cargarDatos();
        } catch (err) {
            setError(err.message);
        }
    }

    function manejarCambioFiltro(e) {
        const { name, value } = e.target;

        setFiltros((actuales) => ({
            ...actuales,
            [name]: value
        }));

        setPagina(1);
    }

    function limpiarFiltros() {
        setFiltros({
            animal: "",
            establecimientoOrigen: "",
            establecimientoDestino: "",
            fechaDesde: "",
            fechaHasta: ""
        });

        setPagina(1);
    }

    return (
        <div className="pagina-dashboard">
            <BarraLateral />

            <main className="contenido-dashboard pagina-movimientos">
                <div className="encabezado-movimientos">
                    <div>
                        <h1>Movimientos</h1>
                        <p>Consultá y administrá los traslados de animales.</p>
                    </div>

                    <button
                        className="boton-nuevo-movimiento"
                        onClick={() => {
                            limpiarFormulario();
                            setMostrarFormulario(true);
                            setError("");
                            setMensaje("");
                        }}
                    >
                        + Registrar movimiento
                    </button>
                </div>

                {error && <div className="mensaje-error-movimientos">{error}</div>}
                {mensaje && <div className="mensaje-exito-movimientos">{mensaje}</div>}

                {mostrarFormulario && (
                    <section className="formulario-movimiento">
                        <h2>{movimientoEditando ? "Editar movimiento" : "Registrar movimiento"}</h2>

                        <form onSubmit={handleSubmit(manejarEnvio)}>
                            {movimientoEditando ? (
                                <>
                                    <div className="campo-movimiento">
                                        <label>Animal</label>
                                        <input
                                            type="text"
                                            value={movimientoEditando.animal?.caravana || "Animal"}
                                            disabled
                                        />
                                    </div>

                                    <div className="campo-movimiento">
                                        <label>Establecimiento de origen</label>
                                        <input
                                            type="text"
                                            value={obtenerNombreEstablecimiento(movimientoEditando.establecimientoOrigen)}
                                            disabled
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="campo-movimiento">
                                        <label>Animal</label>
                                        <select
                                            {...register("animal", {
                                                required: "Seleccioná un animal."
                                            })}
                                            onChange={(e) => manejarSeleccionAnimal(e.target.value)}
                                        >
                                            <option value="">Seleccionar animal</option>
                                            {animales.map((animal) => (
                                                <option key={obtenerId(animal)} value={obtenerId(animal)}>
                                                    {animal.caravana || obtenerId(animal)}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.animal && (
                                            <p role="alert">{errors.animal.message}</p>
                                        )}
                                    </div>

                                    <div className="campo-movimiento">
                                        <label>Establecimiento de origen</label>
                                        <input
                                            type="text"
                                            value={obtenerNombreEstablecimiento(
                                                animales.find((a) => obtenerId(a) === animalSeleccionado)?.establecimiento
                                            )}
                                            disabled
                                        />
                                    </div>
                                </>
                            )}

                            <div className="campo-movimiento">
                                <label>Establecimiento de destino</label>
                                <select
                                    {...register("establecimientoDestino", {
                                        required: "Seleccioná un establecimiento de destino."
                                    })}
                                    disabled={!movimientoEditando && !animalSeleccionado}
                                >
                                    <option value="">Seleccionar destino</option>
                                    {establecimientos
                                        .filter((item) => obtenerId(item) !== establecimientoOrigen)
                                        .map((item) => (
                                            <option key={obtenerId(item)} value={obtenerId(item)}>
                                                {item.nombre}
                                            </option>
                                        ))}
                                </select>
                                {errors.establecimientoDestino && (
                                    <p role="alert">{errors.establecimientoDestino.message}</p>
                                )}
                            </div>

                            <div className="campo-movimiento">
                                <label>Fecha del movimiento</label>
                                <input
                                    type="date"
                                    {...register("fecha", {
                                        required: "Seleccioná la fecha del movimiento."
                                    })}
                                />
                                {errors.fecha && (
                                    <p role="alert">{errors.fecha.message}</p>
                                )}
                            </div>

                            {movimientoEditando && (
                                <p className="ayuda-edicion-movimiento">
                                    El animal y el origen se mantienen para conservar la coherencia del historial.
                                </p>
                            )}

                            <div className="acciones-formulario-movimiento">
                                <button type="submit" className="boton-guardar-movimiento" disabled={guardando}>
                                    {guardando ? "Guardando..." : movimientoEditando ? "Guardar cambios" : "Registrar movimiento"}
                                </button>

                                <button
                                    type="button"
                                    className="boton-cancelar-movimiento"
                                    onClick={limpiarFormulario}
                                    disabled={guardando}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                <section className="filtros-movimientos">
                    <h2>Filtros</h2>

                    <div className="campos-filtros-movimientos">
                        <div className="campo-movimiento">
                            <label>Animal</label>
                            <select name="animal" value={filtros.animal} onChange={manejarCambioFiltro}>
                                <option value="">Todos los animales</option>
                                {animales.map((animal) => (
                                    <option key={obtenerId(animal)} value={obtenerId(animal)}>
                                        {animal.caravana || obtenerId(animal)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="campo-movimiento">
                            <label>Origen</label>
                            <select name="establecimientoOrigen" value={filtros.establecimientoOrigen} onChange={manejarCambioFiltro}>
                                <option value="">Todos</option>
                                {establecimientos.map((item) => (
                                    <option key={obtenerId(item)} value={obtenerId(item)}>{item.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="campo-movimiento">
                            <label>Destino</label>
                            <select name="establecimientoDestino" value={filtros.establecimientoDestino} onChange={manejarCambioFiltro}>
                                <option value="">Todos</option>
                                {establecimientos.map((item) => (
                                    <option key={obtenerId(item)} value={obtenerId(item)}>{item.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="campo-movimiento">
                            <label>Desde</label>
                            <input type="date" name="fechaDesde" value={filtros.fechaDesde} onChange={manejarCambioFiltro} />
                        </div>

                        <div className="campo-movimiento">
                            <label>Hasta</label>
                            <input type="date" name="fechaHasta" value={filtros.fechaHasta} onChange={manejarCambioFiltro} />
                        </div>
                    </div>

                    <button className="boton-limpiar-filtros-movimientos" onClick={limpiarFiltros}>
                        Limpiar filtros
                    </button>
                </section>

                <section className="tabla-movimientos">
                    <h2>Historial de movimientos</h2>

                    {cargando ? (
                        <p>Cargando movimientos...</p>
                    ) : movimientos.length === 0 ? (
                        <p className="sin-movimientos">No hay movimientos para mostrar.</p>
                    ) : (
                        <div className="contenedor-tabla-movimientos">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Animal</th>
                                        <th>Origen</th>
                                        <th>Destino</th>
                                        <th>Fecha</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {movimientos.map((movimiento) => (
                                        <tr key={obtenerId(movimiento)}>
                                            <td>{movimiento.animal?.caravana || "Animal"}</td>
                                            <td>{obtenerNombreEstablecimiento(movimiento.establecimientoOrigen)}</td>
                                            <td>{obtenerNombreEstablecimiento(movimiento.establecimientoDestino)}</td>
                                            <td>{formatearFecha(movimiento.fecha)}</td>
                                            <td>
                                                <div className="acciones-movimiento">
                                                    <button className="boton-editar-movimiento" onClick={() => iniciarEdicion(movimiento)}>
                                                        Editar
                                                    </button>

                                                    <button className="boton-eliminar-movimiento" onClick={() => manejarEliminar(obtenerId(movimiento))}>
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="paginacion-movimientos">
                        <button onClick={() => setPagina((actual) => Math.max(1, actual - 1))} disabled={pagina <= 1}>
                            Anterior
                        </button>

                        <span>Página {pagina} de {totalPaginas}</span>

                        <button onClick={() => setPagina((actual) => Math.min(totalPaginas, actual + 1))} disabled={pagina >= totalPaginas}>
                            Siguiente
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Movimientos;