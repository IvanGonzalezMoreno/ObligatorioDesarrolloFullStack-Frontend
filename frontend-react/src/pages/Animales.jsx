import { useEffect, useState } from "react";
import "../estilos.css";
import {
    obtenerAnimales,
    obtenerTodosAnimales,
    crearAnimal,
    modificarAnimal,
    eliminarAnimal,
    obtenerTrazabilidadAnimal
} from "../services/animalesService";
import { obtenerRazas } from "../services/razasService";
import { obtenerTodosEstablecimientos } from "../services/establecimientosService";
import { subirImagen } from "../services/uploadService";
import BarraLateral from "../components/BarraLateral";

function formatearFecha(fecha) {
    if (!fecha) return "";

    const [año, mes, dia] = fecha.split("T")[0].split("-");
    return `${dia}/${mes}/${año}`;
}

function Animales() {
    const [animales, setAnimales] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [animalEditando, setAnimalEditando] = useState(null);

    const [razas, setRazas] = useState([]);
    const [establecimientos, setEstablecimientos] = useState([]);

    const [caravana, setCaravana] = useState("");
    const [raza, setRaza] = useState("");
    const [peso, setPeso] = useState("");
    const [establecimiento, setEstablecimiento] = useState("");
    const [imagen, setImagen] = useState(null);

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

            setAnimales(resultado.data || []);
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

            setRazas(resultadoRazas.data || []);
            setEstablecimientos(resultadoEstablecimientos || []);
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
        setCaravana("");
        setRaza("");
        setPeso("");
        setEstablecimiento("");
        setImagen(null);
        setMostrarFormulario(false);
    }

    async function manejarCrearAnimal(evento) {
        evento.preventDefault();

        setError("");
        setMensaje("");

        if (!caravana || !raza || !peso || !establecimiento) {
            setError("Completá todos los campos obligatorios.");
            return;
        }

        try {
            setGuardando(true);

            let urlImagen = "";

            if (imagen) {
                const resultadoImagen = await subirImagen(imagen);
                urlImagen = resultadoImagen.url;
            }

            await crearAnimal({
                caravana,
                raza,
                peso: Number(peso),
                establecimiento,
                imagen: urlImagen
            });

            setMensaje("Animal registrado correctamente.");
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
        setCaravana(animal.caravana);
        setRaza(animal.raza?._id || "");
        setPeso(animal.peso);
        setEstablecimiento(animal.establecimiento?._id || "");
        setImagen(null);
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    async function manejarGuardarEdicion(evento) {
        evento.preventDefault();

        setError("");
        setMensaje("");

        if (!caravana || !raza || !peso || !establecimiento) {
            setError("Completá todos los campos obligatorios.");
            return;
        }

        try {
            setGuardando(true);

            let urlImagen = animalEditando.imagen || "";

            if (imagen) {
                const resultadoImagen = await subirImagen(imagen);
                urlImagen = resultadoImagen.url;
            }

            await modificarAnimal(animalEditando._id, {
                caravana,
                raza,
                peso: Number(peso),
                establecimiento,
                imagen: urlImagen
            });

            setMensaje("Animal modificado correctamente.");
            limpiarFormulario();

            setCargando(true);
            await cargarAnimales();
        } catch (error) {
            setError(error.message);
        } finally {
            setGuardando(false);
        }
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
                        <select value={filtroRaza} onChange={(e) => setFiltroRaza(e.target.value)}>
                            <option value="">Todas las razas</option>
                            {razas.map((item) => (
                                <option key={item._id} value={item._id}>{item.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Establecimiento</label>
                        <select value={filtroEstablecimiento} onChange={(e) => setFiltroEstablecimiento(e.target.value)}>
                            <option value="">Todos los establecimientos</option>
                            {establecimientos.map((item) => (
                                <option key={item._id} value={item._id}>{item.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Peso mínimo (kg)</label>
                        <input type="number" value={filtroPesoMin} onChange={(e) => setFiltroPesoMin(e.target.value)} />
                    </div>

                    <div>
                        <label>Peso máximo (kg)</label>
                        <input type="number" value={filtroPesoMax} onChange={(e) => setFiltroPesoMax(e.target.value)} />
                    </div>

                    <button type="submit">Filtrar</button>
                    <button type="button" onClick={() => {
                        setFiltroRaza("");
                        setFiltroEstablecimiento("");
                        setFiltroPesoMin("");
                        setFiltroPesoMax("");
                        setCargando(true);
                        cargarAnimales();
                    }}>
                        Limpiar filtros
                    </button>
                </form>

                <button onClick={() => {
                    if (mostrarFormulario) {
                        limpiarFormulario();
                    } else {
                        setAnimalEditando(null);
                        setCaravana("");
                        setRaza("");
                        setPeso("");
                        setEstablecimiento("");
                        setImagen(null);
                        setMostrarFormulario(true);
                    }
                }}>
                    {mostrarFormulario ? "Cancelar" : "Agregar animal"}
                </button>

                {mostrarFormulario && (
                    <section className="formulario-animal">
                        <h2>{animalEditando ? "Editar animal" : "Nuevo animal"}</h2>

                        <form onSubmit={animalEditando ? manejarGuardarEdicion : manejarCrearAnimal}>
                            <div>
                                <label>Caravana</label>
                                <input value={caravana} onChange={(e) => setCaravana(e.target.value)} required />
                            </div>

                            <div>
                                <label>Raza</label>
                                <select value={raza} onChange={(e) => setRaza(e.target.value)} required>
                                    <option value="">Seleccionar raza</option>
                                    {razas.map((item) => (
                                        <option key={item._id} value={item._id}>{item.nombre}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Peso (kg)</label>
                                <input type="number" min="0" value={peso} onChange={(e) => setPeso(e.target.value)} required />
                            </div>

                            <div>
                                <label>Establecimiento</label>
                                <select value={establecimiento} onChange={(e) => setEstablecimiento(e.target.value)} required>
                                    <option value="">Seleccionar establecimiento</option>
                                    {establecimientos.map((item) => (
                                        <option key={item._id} value={item._id}>{item.nombre}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Imagen del animal</label>
                                <input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files[0])} />
                                {animalEditando?.imagen && !imagen && (
                                    <p>El animal conserva su imagen actual.</p>
                                )}
                            </div>

                            <button type="submit" disabled={guardando}>
                                {guardando ? "Guardando..." : animalEditando ? "Guardar cambios" : "Guardar animal"}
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
                                            <>
                                                <tr key={animal._id}>
                                                    <td>{animal.caravana}</td>
                                                    <td>{animal.raza?.nombre || "Sin raza"}</td>
                                                    <td>{animal.peso} kg</td>
                                                    <td>{animal.establecimiento?.nombre || "Sin establecimiento"}</td>
                                                    <td>
                                                        {animal.imagen ? (
                                                            <img src={animal.imagen} alt={`Animal ${animal.caravana}`} className="imagen-animal" />
                                                        ) : "Sin imagen"}
                                                    </td>
                                                    <td>
                                                        <div className="acciones-movimiento">
                                                            <button onClick={() => manejarEditarAnimal(animal)}>Editar</button>
                                                            <button onClick={() => manejarEliminarAnimal(animal._id)}>Eliminar</button>
                                                            <button onClick={() => manejarTrazabilidad(animal)}>Trazabilidad</button>
                                                        </div>
                                                    </td>
                                                </tr>

                                                {animalTrazabilidad?._id === animal._id && (
                                                    <tr key={`${animal._id}-trazabilidad`}>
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
                                                                            <p>Este animal todavía no tiene movimientos registrados.</p>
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
                                                                                                <td>{movimiento.establecimientoOrigen?.nombre || "Sin origen"}</td>
                                                                                                <td>{movimiento.establecimientoDestino?.nombre || "Sin destino"}</td>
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
                                            </>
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