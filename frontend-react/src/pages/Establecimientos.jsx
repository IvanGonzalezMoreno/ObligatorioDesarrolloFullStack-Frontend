import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import "../estilos.css";

import {
    obtenerTodosEstablecimientos,
    crearEstablecimiento,
    eliminarEstablecimiento,
    modificarEstablecimiento,
    obtenerResumenEstablecimiento,
    analizarEstablecimiento,
    obtenerAlertaClimatica
} from "../services/establecimientosService";

import { obtenerTodosAnimales } from "../services/animalesService";

import {
    establecerEstablecimientos
} from "../features/establecimientos/establecimientosSlice";

import {
    establecerAnimales
} from "../features/animales/animalesSlice";

import ReporteUso from "../components/ReporteUso";
import BarraLateral from "../components/BarraLateral";
import CambiarPlanPremium from "../components/CambiarPlanPremium";
import { LIMITE_PLUS } from "../utils/limites";

function Establecimientos() {
    const dispatch = useDispatch();

    const establecimientos = useSelector(
        (state) => state.establecimientos.lista
    );

    const animales = useSelector(
        (state) => state.animales.lista
    );

    const usuario = useSelector((state) => state.auth.usuario);

    const esPlus = usuario?.plan?.toLowerCase() === "plus";
    const limiteAlcanzado = esPlus && establecimientos.length >= LIMITE_PLUS;

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [establecimientoEditando, setEstablecimientoEditando] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            nombre: "",
            departamento: "",
            superficie: ""
        }
    });

    const [establecimientoSeleccionado, setEstablecimientoSeleccionado] = useState(null);
    const [resumen, setResumen] = useState(null);
    const [clima, setClima] = useState(null);
    const [alerta, setAlerta] = useState("");
    const [analisis, setAnalisis] = useState("");

    const [cargandoDetalle, setCargandoDetalle] = useState(false);
    const [cargandoAnalisis, setCargandoAnalisis] = useState(false);

    async function cargarEstablecimientos() {
        try {
            setError("");

            const [resultadoEstablecimientos, resultadoAnimales] = await Promise.all([
                obtenerTodosEstablecimientos(),
                obtenerTodosAnimales()
            ]);

            dispatch(establecerEstablecimientos(resultadoEstablecimientos || []));
            dispatch(establecerAnimales(resultadoAnimales || []));
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    function contarAnimales(idEstablecimiento) {
        return animales.filter((animal) => {
            const id = typeof animal.establecimiento === "object"
                ? animal.establecimiento?._id
                : animal.establecimiento;

            return id === idEstablecimiento;
        }).length;
    }

    useEffect(() => {
        cargarEstablecimientos();
    }, []);

    function limpiarFormulario() {
        setEstablecimientoEditando(null);

        reset({
            nombre: "",
            departamento: "",
            superficie: ""
        });

        setMostrarFormulario(false);
    }

    async function manejarGuardarEstablecimiento(datos) {
        setError("");
        setMensaje("");

        if (!establecimientoEditando && limiteAlcanzado) {
            setError(
                `Tu plan Plus permite hasta ${LIMITE_PLUS} establecimientos. Pasate a Premium para agregar más.`
            );
            return;
        }

        try {
            setGuardando(true);

            const datosEstablecimiento = {
                nombre: datos.nombre,
                departamento: datos.departamento,
                superficie: Number(datos.superficie)
            };

            if (establecimientoEditando) {
                await modificarEstablecimiento(
                    establecimientoEditando._id,
                    datosEstablecimiento
                );

                setMensaje("Establecimiento modificado correctamente.");
            } else {
                await crearEstablecimiento(datosEstablecimiento);

                setMensaje("Establecimiento registrado correctamente.");
            }

            limpiarFormulario();

            setCargando(true);
            await cargarEstablecimientos();
        } catch (error) {
            setError(error.message);
        } finally {
            setGuardando(false);
        }
    }

    function manejarEditarEstablecimiento(establecimiento) {
        setEstablecimientoEditando(establecimiento);

        reset({
            nombre: establecimiento.nombre,
            departamento: establecimiento.departamento,
            superficie: establecimiento.superficie
        });

        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    async function manejarEliminarEstablecimiento(id) {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés eliminar este establecimiento?"
        );

        if (!confirmar) return;

        try {
            setError("");
            setMensaje("");

            await eliminarEstablecimiento(id);

            setMensaje("Establecimiento eliminado correctamente.");

            if (establecimientoSeleccionado?._id === id) {
                limpiarDetalle();
            }

            setCargando(true);
            await cargarEstablecimientos();
        } catch (error) {
            setError(error.message);
        }
    }

    function limpiarDetalle() {
        setEstablecimientoSeleccionado(null);
        setResumen(null);
        setClima(null);
        setAlerta("");
        setAnalisis("");
    }

    async function manejarResumen(establecimiento) {
        if (establecimientoSeleccionado?._id === establecimiento._id) {
            limpiarDetalle();
            return;
        }

        try {
            setError("");
            setMensaje("");
            setCargandoDetalle(true);

            setEstablecimientoSeleccionado(establecimiento);
            setResumen(null);
            setClima(null);
            setAlerta("");
            setAnalisis("");

            const resultado = await obtenerResumenEstablecimiento(establecimiento._id);
            setResumen(resultado);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargandoDetalle(false);
        }
    }

    async function manejarClimaYAlertas(establecimiento) {
        if (
            establecimientoSeleccionado?._id === establecimiento._id &&
            clima
        ) {
            limpiarDetalle();
            return;
        }

        try {
            setError("");
            setMensaje("");
            setCargandoDetalle(true);

            setEstablecimientoSeleccionado(establecimiento);
            setResumen(null);
            setAnalisis("");
            setClima(null);
            setAlerta("");

            const resultado = await obtenerAlertaClimatica(establecimiento._id);

            setClima(resultado.clima);
            setAlerta(resultado.alerta);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargandoDetalle(false);
        }
    }

    async function manejarAnalisis(establecimiento) {
        try {
            setError("");
            setMensaje("");
            setCargandoAnalisis(true);

            setEstablecimientoSeleccionado(establecimiento);
            setResumen(null);
            setClima(null);
            setAlerta("");
            setAnalisis("");

            const resultado = await analizarEstablecimiento(establecimiento._id);
            setAnalisis(resultado.analisis);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargandoAnalisis(false);
        }
    }

    return (
        <div className="pagina-dashboard">
            <BarraLateral />

            <main className="contenido-dashboard pagina-establecimientos">
                <h1>Establecimientos</h1>
                <p>Gestioná los establecimientos de tu actividad ganadera.</p>

                <ReporteUso
                    plan={usuario?.plan}
                    cantidad={establecimientos.length}
                />

                <CambiarPlanPremium />

                {limiteAlcanzado && (
                    <p className="mensaje-error">
                        Alcanzaste el límite de {LIMITE_PLUS} establecimientos de tu plan Plus.
                        Pasate a Premium para agregar más.
                    </p>
                )}

                <button
                    disabled={limiteAlcanzado && !mostrarFormulario}
                    onClick={() => {
                        if (mostrarFormulario) {
                            limpiarFormulario();
                        } else {
                            setEstablecimientoEditando(null);
                            reset({
                                nombre: "",
                                departamento: "",
                                superficie: ""
                            });
                            setMostrarFormulario(true);
                        }
                    }}
                >
                    {mostrarFormulario ? "Cancelar" : "Agregar establecimiento"}
                </button>

                {mostrarFormulario && (
                    <section className="formulario-establecimiento">
                        <h2>
                            {establecimientoEditando ? "Editar establecimiento" : "Nuevo establecimiento"}
                        </h2>

                        <form onSubmit={handleSubmit(manejarGuardarEstablecimiento)}>
                            <div>
                                <label>Nombre</label>
                                <input
                                    {...register("nombre", {
                                        required: "El nombre es obligatorio."
                                    })}
                                />
                                {errors.nombre && (
                                    <p role="alert">{errors.nombre.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Departamento</label>
                                <input
                                    {...register("departamento", {
                                        required: "El departamento es obligatorio."
                                    })}
                                />
                                {errors.departamento && (
                                    <p role="alert">{errors.departamento.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Superficie (hectáreas)</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    {...register("superficie", {
                                        required: "La superficie es obligatoria.",
                                        valueAsNumber: true,
                                        min: {
                                            value: 0,
                                            message: "La superficie no puede ser negativa."
                                        }
                                    })}
                                />
                                {errors.superficie && (
                                    <p role="alert">{errors.superficie.message}</p>
                                )}
                            </div>

                            <button type="submit" disabled={guardando}>
                                {guardando
                                    ? "Guardando..."
                                    : establecimientoEditando
                                        ? "Guardar cambios"
                                        : "Guardar establecimiento"}
                            </button>
                        </form>
                    </section>
                )}

                {error && <p className="mensaje-error">{error}</p>}
                {mensaje && <p className="mensaje-exito">{mensaje}</p>}

                {cargando ? (
                    <p>Cargando establecimientos...</p>
                ) : (
                    <>
                        <p>Total de establecimientos: {establecimientos.length}</p>

                        {establecimientos.length === 0 ? (
                            <p>No hay establecimientos registrados.</p>
                        ) : (
                            <div className="contenedor-tabla">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Nombre</th>
                                            <th>Departamento</th>
                                            <th>Superficie (ha)</th>
                                            <th>Animales</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {establecimientos.map((establecimiento) => (
                                            <tr key={establecimiento._id}>
                                                <td>{establecimiento.nombre}</td>
                                                <td>{establecimiento.departamento}</td>
                                                <td>{establecimiento.superficie}</td>
                                                <td>{contarAnimales(establecimiento._id)}</td>
                                                <td>
                                                    <div className="acciones-establecimiento">
                                                        <button onClick={() => manejarEditarEstablecimiento(establecimiento)}>
                                                            Editar
                                                        </button>
                                                        <button onClick={() => manejarEliminarEstablecimiento(establecimiento._id)}>
                                                            Eliminar
                                                        </button>
                                                        <button onClick={() => manejarResumen(establecimiento)}>
                                                            Resumen
                                                        </button>
                                                        <button onClick={() => manejarClimaYAlertas(establecimiento)}>
                                                            Clima y alertas
                                                        </button>
                                                        <button onClick={() => manejarAnalisis(establecimiento)}>
                                                            Análisis IA
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}

                {establecimientoSeleccionado && (
                    <section className="detalle-establecimiento">
                        <div className="encabezado-detalle-establecimiento">
                            <div>
                                <h2>{establecimientoSeleccionado.nombre}</h2>
                                <p>{establecimientoSeleccionado.departamento}</p>
                            </div>

                            <button onClick={limpiarDetalle}>Cerrar</button>
                        </div>

                        {cargandoDetalle && <p>Consultando información...</p>}

                        {resumen && (
                            <div>
                                <h3>Resumen del establecimiento</h3>

                                <div className="resumen-establecimiento">
                                    <article>
                                        <span>Animales registrados</span>
                                        <strong>{resumen.cantidadAnimales}</strong>
                                    </article>

                                    <article>
                                        <span>Peso promedio</span>
                                        <strong>{resumen.pesoPromedio} kg</strong>
                                    </article>
                                </div>

                                <h3>Distribución por raza</h3>

                                {resumen.porRaza?.length ? (
                                    <div className="contenedor-tabla">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Raza</th>
                                                    <th>Cantidad</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {resumen.porRaza.map((item) => (
                                                    <tr key={item.raza}>
                                                        <td>{item.raza}</td>
                                                        <td>{item.cantidad}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p>No hay animales registrados en este establecimiento.</p>
                                )}
                            </div>
                        )}

                        {clima && (
                            <div className="detalle-clima-establecimiento">
                                <h3>Condiciones climáticas</h3>

                                <div className="resumen-establecimiento">
                                    <article>
                                        <span>Temperatura</span>
                                        <strong>{clima.temperatura} °C</strong>
                                    </article>
                                    <article>
                                        <span>Humedad</span>
                                        <strong>{clima.humedad}%</strong>
                                    </article>
                                    <article>
                                        <span>Precipitaciones</span>
                                        <strong>{clima.precipitacion} mm</strong>
                                    </article>
                                    <article>
                                        <span>Viento</span>
                                        <strong>{clima.viento} km/h</strong>
                                    </article>
                                </div>

                                {clima.medido_en && (
                                    <p>Última actualización: {clima.medido_en}</p>
                                )}

                                <div className="alerta-establecimiento">
                                    <h3>Alerta climática inteligente</h3>
                                    {alerta ? (
                                        <p>{alerta}</p>
                                    ) : (
                                        <p>No se generó una alerta para las condiciones actuales.</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {cargandoAnalisis && (
                            <p>Generando análisis con inteligencia artificial...</p>
                        )}

                        {analisis && (
                            <div className="analisis-establecimiento">
                                <h3>Análisis inteligente del establecimiento</h3>
                                <p>{analisis}</p>
                            </div>
                        )}
                    </section>
                )}
            </main>
        </div>
    );
}

export default Establecimientos;