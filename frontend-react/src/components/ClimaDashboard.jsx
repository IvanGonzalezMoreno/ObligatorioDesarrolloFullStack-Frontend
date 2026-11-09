
import { useEffect, useState } from "react";
import { obtenerAlertaClimatica } from "../services/establecimientosService";

function ClimaDashboard({ establecimientos }) {
    const [establecimientoId, setEstablecimientoId] = useState("");
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (establecimientos.length === 0) {
            setEstablecimientoId("");
            return;
        }

        const existeSeleccionado = establecimientos.some(
            (establecimiento) => establecimiento._id === establecimientoId
        );

        if (!existeSeleccionado) {
            setEstablecimientoId(establecimientos[0]._id);
        }
    }, [establecimientos, establecimientoId]);

    useEffect(() => {
        if (!establecimientoId) return;

        let cancelado = false;

        async function cargarClima() {
            try {
                setCargando(true);
                setError("");
                setDatos(null);

                const resultado = await obtenerAlertaClimatica(establecimientoId);

                if (!cancelado) {
                    setDatos(resultado);
                }
            } catch (error) {
                if (!cancelado) {
                    setError(error.message);
                }
            } finally {
                if (!cancelado) {
                    setCargando(false);
                }
            }
        }

        cargarClima();

        return () => {
            cancelado = true;
        };
    }, [establecimientoId]);

    const clima = datos?.clima;

    if (establecimientos.length === 0) {
        return (
            <section className="seccion-dashboard">
                <div className="titulo-seccion">
                    <div>
                        <h3>Clima y alertas inteligentes</h3>
                        <p>Información climática de tus establecimientos.</p>
                    </div>
                </div>

                <p>No tenés establecimientos registrados para consultar el clima.</p>
            </section>
        );
    }

    return (
        <section className="seccion-dashboard clima-dashboard">
            <div className="titulo-seccion">
                <div>
                    <h3>Clima y alertas inteligentes</h3>
                    <p>Condiciones climáticas del establecimiento seleccionado.</p>
                </div>
            </div>

            <div className="selector-clima-dashboard">
                <label htmlFor="establecimiento-clima">
                    Seleccionar establecimiento
                </label>

                <select
                    id="establecimiento-clima"
                    value={establecimientoId}
                    onChange={(e) => setEstablecimientoId(e.target.value)}
                >
                    {establecimientos.map((establecimiento) => (
                        <option key={establecimiento._id} value={establecimiento._id}>
                            {establecimiento.nombre} - {establecimiento.departamento}
                        </option>
                    ))}
                </select>
            </div>

            {cargando && (
                <p className="estado-clima-dashboard">Consultando clima y alertas...</p>
            )}

            {error && (
                <p className="error-clima-dashboard">{error}</p>
            )}

            {!cargando && !error && clima && (
                <>
                    <div className="datos-clima-dashboard">
                        <div className="temperatura-clima">
                            <span>Temperatura actual</span>
                            <strong>{clima.temperatura} °C</strong>
                            <small>{clima.departamento}</small>
                        </div>

                        <div className="dato-clima-dashboard">
                            <span>Humedad</span>
                            <strong>{clima.humedad}%</strong>
                        </div>

                        <div className="dato-clima-dashboard">
                            <span>Precipitaciones</span>
                            <strong>{clima.precipitacion} mm</strong>
                        </div>

                        <div className="dato-clima-dashboard">
                            <span>Viento</span>
                            <strong>{clima.viento} km/h</strong>
                        </div>
                    </div>

                    <div className="alerta-clima-dashboard">
                        <h4>Alerta inteligente</h4>
                        <p>{datos.alerta}</p>
                    </div>

                    {clima.medido_en && (
                        <small className="actualizacion-clima-dashboard">
                            Última actualización: {clima.medido_en}
                        </small>
                    )}
                </>
            )}
        </section>
    );
}

export default ClimaDashboard;