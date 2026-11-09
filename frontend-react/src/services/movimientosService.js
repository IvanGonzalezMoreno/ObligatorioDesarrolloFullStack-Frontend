
async function realizarSolicitud(url, opciones = {}) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/movimientos${url}`,
        {
            ...opciones,
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                ...opciones.headers
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al procesar el movimiento");
    }

    return resultado;
}

export async function obtenerMovimientos(filtros = {}, page = 1, limit = 10) {
    const parametros = new URLSearchParams();

    parametros.append("page", page);
    parametros.append("limit", limit);

    if (filtros.animal) parametros.append("animal", filtros.animal);
    if (filtros.establecimientoOrigen) {
        parametros.append("establecimientoOrigen", filtros.establecimientoOrigen);
    }
    if (filtros.establecimientoDestino) {
        parametros.append("establecimientoDestino", filtros.establecimientoDestino);
    }
    if (filtros.fechaDesde) parametros.append("fechaDesde", filtros.fechaDesde);
    if (filtros.fechaHasta) parametros.append("fechaHasta", filtros.fechaHasta);

    return await realizarSolicitud(`?${parametros.toString()}`);
}

export async function crearMovimiento(datos) {
    return await realizarSolicitud("", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

export async function modificarMovimiento(id, datos) {
    return await realizarSolicitud(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(datos)
    });
}

export async function eliminarMovimiento(id) {
    return await realizarSolicitud(`/${id}`, {
        method: "DELETE"
    });
}