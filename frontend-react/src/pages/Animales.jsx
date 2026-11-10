import { useEffect, useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import "../estilos.css";

import {
    obtenerAnimales,
    crearAnimal,
    modificarAnimal,
    eliminarAnimal,
    obtenerTrazabilidadAnimal
} from "../services/animalesService";

import { obtenerRazas } from "../services/razasService";
import { obtenerTodosEstablecimientos } from "../services/establecimientosService";
import { subirImagen } from "../services/uploadService";

import { establecerAnimales } from "../features/animales/animalesSlice";
import { establecerRazas } from "../features/razas/razasSlice";
import { establecerEstablecimientos } from "../features/establecimientos/establecimientosSlice";

import BarraLateral from "../components/BarraLateral";

function formatearFecha(fecha) {
    if (!fecha) return "";

    const [año, mes, dia] = fecha.split("T")[0].split("-");
    return `${dia}/${mes}/${año}`;
}

function Animales() {
    const dispatch = useDispatch();

    const animales = useSelector((state) => state.animales.lista);
    const razas = useSelector((state) => state.razas.lista);
    const establecimientos = useSelector((state) => state.establecimientos.lista);

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [animalEditando, setAnimalEditando] = useState(null);

    const [imagen, setImagen] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            caravana: "",
            raza: "",
            peso: "",
            establecimiento: ""
        }
    });

    const [filtroRaza, setFiltroRaza] = useState("");
    const [filtroEstablecimiento, setFiltroEstablecimiento] = useState("");
    const [filtroPesoMin, setFiltroPesoMin] = useState("");
    const [filtroPesoMax, setFiltroPesoMax] = useState("");

    const [animalTrazabilidad, setAnimalTrazabilidad] = useState(null);
    const [trazabilidad, setTrazabilidad] = useState(null);
    const [cargandoTrazabilidad, setCargandoTrazabilidad] = useState(false);

    async function cargarAnimales(filtros = {}) {
        try {
            setError("");

            const resultado = await obtenerAnimales({
                ...filtros,
                page: 1,
                limit: 100
            });

            dispatch(establecerAnimales(resultado.data || []));
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    async function cargarDatosFormulario() {
        try {
            const [resultadoRazas, resultadoEstablecimientos] = await Promise.all([
                obtenerRazas(1, 100),
                obtenerTodosEstablecimientos()
            ]);

            dispatch(establecerRazas({
                data: resultadoRazas.data || [],
                pagination: resultadoRazas.pagination || {
                    page: 1,
                    totalPages: 1,
                    total: 0
                }
            }));

            dispatch(establecerEstablecimientos(resultadoEstablecimientos || []));
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        cargarAnimales();
        cargarDatosFormulario();
    }, []);

    function limpiarFormulario() {
        setAnimalEditando(null);

        reset({
            caravana: "",
            raza: "",
            peso: "",
            establecimiento: ""
        });

        setImagen(null);
        setMostrarFormulario(false);
    }

    async function manejarGuardarAnimal(datos) {
        setError("");
        setMensaje("");

        try {
            setGuardando(true);

            let urlImagen = animalEditando?.imagen || "";

            if (imagen) {
                const resultadoImagen = await subirImagen(imagen);
                urlImagen = resultadoImagen.url;
            }

            const datosAnimal = {
                caravana: datos.caravana,
                raza: datos.raza,
                peso: Number(datos.peso),
                establecimiento: datos.establecimiento,
                imagen: urlImagen
            };

            if (animalEditando) {
                await modificarAnimal(animalEditando._id, datosAnimal);
                setMensaje("Animal modificado correctamente.");
            } else {
                await crearAnimal(datosAnimal);
                setMensaje("Animal registrado correctamente.");
            }

            limpiarFormulario();

            setCargando(true);
            await cargarAnimales();
        } catch (error) {
            setError(error.message);
        } finally {
            setGuardando(false);
        }
    }

    function manejarEditarAnimal(animal) {
        setAnimalEditando(animal);

        reset({
            caravana: animal.caravana,
            raza: animal.raza?._id || "",
            peso: animal.peso,
            establecimiento: animal.establecimiento?._id || ""
        });

        setImagen(null);
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    async function manejarEliminarAnimal(id) {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés eliminar este animal?"
        );

        if (!confirmar) return;

        try {
            setError("");
            setMensaje("");

            await eliminarAnimal(id);

            setMensaje("Animal eliminado correctamente.");

            if (animalTrazabilidad?._id === id) {
                setAnimalTrazabilidad(null);
                setTrazabilidad(null);
            }

            setCargando(true);
            await cargarAnimales();
        } catch (error) {
            setError(error.message);
        }
    }

    async function manejarFiltrarAnimales(evento) {
        evento.preventDefault();

        setCargando(true);

        await cargarAnimales({
            raza: filtroRaza,
            establecimiento: filtroEstablecimiento,
            pesoMin: filtroPesoMin,
            pesoMax: filtroPesoMax
        });
    }

    async function manejarTrazabilidad(animal) {
        if (animalTrazabilidad?._id === animal._id) {
            setAnimalTrazabilidad(null);
            setTrazabilidad(null);
            return;
        }

        try {
            setError("");
            setCargandoTrazabilidad(true);
            setAnimalTrazabilidad(animal);
            setTrazabilidad(null);

            const resultado = await obtenerTrazabilidadAnimal(animal._id);
            setTrazabilidad(resultado);
        } catch (error) {
            setError(error.message);
            setAnimalTrazabilidad(null);
        } finally {
            setCargandoTrazabilidad(false);
        }
    }

    return (
        <div className="pagina-dashboard">
            <BarraLateral />

            <main className="contenido-dashboard pagina-animales">
                <h1>Animales</h1>
                <p>Gestioná los animales de tus establecimientos.</p>

                <form onSubmit={manejarFiltrarAnimales} className="formulario-filtros">
                    <div>
                        <label>Raza</label>
                        <select
                            value={filtroRaza}
                            onChange={(e) => setFiltroRaza(e.target.value)}
                        >
                            <option value="">Todas las razas</option>
                            {razas.map((item) => (
                                <option key={item._id} value={item._id}>
                                    {item.nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Establecimiento</label>
                        <select
                            value={filtroEstablecimiento}
                            onChange={(e) => setFiltroEstablecimiento(e.target.value)}
                        >
                            <option value="">Todos los establecimientos</option>
                            {establecimientos.map((item) => (
                                <option key={item._id} value={item._id}>
                                    {item.nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Peso mínimo (kg)</label>
                        <input
                            type="number"
                            value={filtroPesoMin}
                            onChange={(e) => setFiltroPesoMin(e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Peso máximo (kg)</label>
                        <input
                            type="number"
                            value={filtroPesoMax}
                            onChange={(e) => setFiltroPesoMax(e.target.value)}
                        />
                    </div>

                    <button type="submit">Filtrar</button>

                    <button
                        type="button"
                        onClick={() => {
                            setFiltroRaza("");
                            setFiltroEstablecimiento("");
                            setFiltroPesoMin("");
                            setFiltroPesoMax("");
                            setCargando(true);
                            cargarAnimales();
                        }}
                    >
                        Limpiar filtros
                    </button>
                </form>

                <button
                    onClick={() => {
                        if (mostrarFormulario) {
                            limpiarFormulario();
                        } else {
                            setAnimalEditando(null);

                            reset({
                                caravana: "",
                                raza: "",
                                peso: "",
                                establecimiento: ""
                            });

                            setImagen(null);
                            setMostrarFormulario(true);
                        }
                    }}
                >
                    {mostrarFormulario ? "Cancelar" : "Agregar animal"}
                </button>

                {mostrarFormulario && (
                    <section className="formulario-animal">
                        <h2>{animalEditando ? "Editar animal" : "Nuevo animal"}</h2>

                        <form onSubmit={handleSubmit(manejarGuardarAnimal)}>
                            <div>
                                <label>Caravana</label>
                                <input
                                    {...register("caravana", {
                                        required: "La caravana es obligatoria."
                                    })}
                                />
                                {errors.caravana && (
                                    <p role="alert">{errors.caravana.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Raza</label>
                                <select
                                    {...register("raza", {
                                        required: "Tenés que seleccionar una raza."
                                    })}
                                >
                                    <option value="">Seleccionar raza</option>
                                    {razas.map((item) => (
                                        <option key={item._id} value={item._id}>
                                            {item.nombre}
                                        </option>
                                    ))}
                                </select>
                                {errors.raza && (
                                    <p role="alert">{errors.raza.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Peso (kg)</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    {...register("peso", {
                                        required: "El peso es obligatorio.",
                                        valueAsNumber: true,
                                        min: {
                                            value: 0,
                                            message: "El peso no puede ser negativo."
                                        }
                                    })}
                                />
                                {errors.peso && (
                                    <p role="alert">{errors.peso.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Establecimiento</label>
                                <select
                                    {...register("establecimiento", {
                                        required: "Tenés que seleccionar un establecimiento."
                                    })}
                                >
                                    <option value="">Seleccionar establecimiento</option>
                                    {establecimientos.map((item) => (
                                        <option key={item._id} value={item._id}>
                                            {item.nombre}
                                        </option>
                                    ))}
                                </select>
                                {errors.establecimiento && (
                                    <p role="alert">{errors.establecimiento.message}</p>
                                )}
                            </div>

                            <div>
                                <label>Imagen del animal</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setImagen(e.target.files[0] || null)}
                                />

                                {animalEditando?.imagen && !imagen && (
                                    <p>El animal conserva su imagen actual.</p>
                                )}
                            </div>

                            <button type="submit" disabled={guardando}>
                                {guardando
                                    ? "Guardando..."
                                    : animalEditando
                                        ? "Guardar cambios"
                                        : "Guardar animal"}
                            </button>
                        </form>
                    </section>
                )}

                {error && <p className="mensaje-error">{error}</p>}
                {mensaje && <p className="mensaje-exito">{mensaje}</p>}

                {cargando ? (
                    <p>Cargando animales...</p>
                ) : (
                    <>
                        <p>Total de animales: {animales.length}</p>

                        {animales.length === 0 ? (
                            <p>No hay animales registrados.</p>
                        ) : (
                            <div className="contenedor-tabla">
                                <table className="tabla-animales">
                                    <thead>
                                        <tr>
                                            <th>Caravana</th>
                                            <th>Raza</th>
                                            <th>Peso</th>
                                            <th>Establecimiento</th>
                                            <th>Imagen</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {animales.map((animal) => (
                                            <Fragment key={animal._id}>
                                                <tr>
                                                    <td>{animal.caravana}</td>
                                                    <td>{animal.raza?.nombre || "Sin raza"}</td>
                                                    <td>{animal.peso} kg</td>
                                                    <td>
                                                        {animal.establecimiento?.nombre || "Sin establecimiento"}
                                                    </td>
                                                    <td>
                                                        {animal.imagen ? (
                                                            <img
                                                                src={animal.imagen}
                                                                alt={`Animal ${animal.caravana}`}
                                                                className="imagen-animal"
                                                            />
                                                        ) : "Sin imagen"}
                                                    </td>
                                                    <td>
                                                        <div className="acciones-movimiento">
                                                            <button onClick={() => manejarEditarAnimal(animal)}>
                                                                Editar
                                                            </button>
                                                            <button onClick={() => manejarEliminarAnimal(animal._id)}>
                                                                Eliminar
                                                            </button>
                                                            <button onClick={() => manejarTrazabilidad(animal)}>
                                                                Trazabilidad
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>

                                                {animalTrazabilidad?._id === animal._id && (
                                                    <tr>
                                                        <td colSpan="6">
                                                            <div className="panel-trazabilidad">
                                                                <h3>Historial de {animal.caravana}</h3>

                                                                {cargandoTrazabilidad ? (
                                                                    <p>Consultando trazabilidad...</p>
                                                                ) : trazabilidad ? (
                                                                    <>
                                                                        <p>
                                                                            Cantidad de movimientos: {trazabilidad.cantidadMovimientos}
                                                                        </p>

                                                                        {trazabilidad.movimientos.length === 0 ? (
                                                                            <p>
                                                                                Este animal todavía no tiene movimientos registrados.
                                                                            </p>
                                                                        ) : (
                                                                            <div className="contenedor-tabla">
                                                                                <table>
                                                                                    <thead>
                                                                                        <tr>
                                                                                            <th>Origen</th>
                                                                                            <th>Destino</th>
                                                                                            <th>Fecha</th>
                                                                                        </tr>
                                                                                    </thead>

                                                                                    <tbody>
                                                                                        {trazabilidad.movimientos.map((movimiento) => (
                                                                                            <tr key={movimiento._id}>
                                                                                                <td>
                                                                                                    {movimiento.establecimientoOrigen?.nombre || "Sin origen"}
                                                                                                </td>
                                                                                                <td>
                                                                                                    {movimiento.establecimientoDestino?.nombre || "Sin destino"}
                                                                                                </td>
                                                                                                <td>{formatearFecha(movimiento.fecha)}</td>
                                                                                            </tr>
                                                                                        ))}
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        )}
                                                                    </>
                                                                ) : null}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}

export default Animales;