async function realizarSolicitud(url, opciones = {}) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/razas${url}`,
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
        throw new Error(resultado.error || "Ocurrió un error al procesar la solicitud");
    }

    return resultado;
}

export async function obtenerRazas(page = 1, limit = 10) {
    return await realizarSolicitud(`?page=${page}&limit=${limit}`);
}

export async function crearRaza(datos) {
    return await realizarSolicitud("", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

export async function modificarRaza(id, datos) {
    return await realizarSolicitud(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(datos)
    });
}

export async function eliminarRaza(id) {
    return await realizarSolicitud(`/${id}`, {
        method: "DELETE"
    });
}