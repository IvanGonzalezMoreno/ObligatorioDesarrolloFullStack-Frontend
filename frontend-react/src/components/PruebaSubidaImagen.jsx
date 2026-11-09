import { useState } from "react";
import { subirImagen } from "../services/uploadService";

function PruebaSubidaImagen() {
    const [imagen, setImagen] = useState(null);
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarSubida() {
        if (!imagen) return;

        try {
            setCargando(true);
            setError("");
            setUrl("");

            const resultado = await subirImagen(imagen);
            setUrl(resultado.url);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    return (
        <div>
            <h2>Prueba de subida de imágenes</h2>

            <input
                type="file"
                accept="image/*"
                onChange={(evento) => setImagen(evento.target.files[0])}
            />

            <button onClick={manejarSubida} disabled={!imagen || cargando}>
                {cargando ? "Subiendo..." : "Subir imagen"}
            </button>

            {error && <p>{error}</p>}

            {url && (
                <div>
                    <p>Imagen subida correctamente:</p>
                    <img src={url} alt="Imagen subida" width="200" />
                    <p>{url}</p>
                </div>
            )}
        </div>
    );
}

export default PruebaSubidaImagen;