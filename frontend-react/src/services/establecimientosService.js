export async function obtenerEstablecimientos(page = 1, limit = 10) {
    const token = localStorage.getItem("token");
    const parametros = new URLSearchParams();

    parametros.append("page", page);
    parametros.append("limit", limit);

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos?${parametros.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al obtener los establecimientos");
    }

    return resultado;
}

export async function crearEstablecimiento(datos) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(datos)
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al crear el establecimiento");
    }

    return resultado;
}

export async function eliminarEstablecimiento(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al eliminar el establecimiento");
    }

    return resultado;
}

export async function modificarEstablecimiento(id, datos) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(datos)
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al modificar el establecimiento");
    }

    return resultado;
}

export async function obtenerTodosEstablecimientos() {
    const limite = 100;

    const primeraPagina = await obtenerEstablecimientos(1, limite);

    let establecimientos = primeraPagina.data;

    for (let pagina = 2; pagina <= primeraPagina.pagination.totalPages; pagina++) {
        const resultado = await obtenerEstablecimientos(pagina, limite);

        establecimientos = establecimientos.concat(resultado.data);
    }

    return establecimientos;
}

export async function obtenerAlertaClimatica(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}/alerta-clima`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al obtener la información climática");
    }

    return resultado;
}

export async function obtenerResumenEstablecimiento(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}/resumen`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al obtener el resumen");
    }

    return resultado;
}

export async function obtenerClimaEstablecimiento(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}/clima`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al consultar el clima");
    }

    return resultado;
}

export async function analizarEstablecimiento(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/establecimientos/${id}/analisis`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al analizar el establecimiento");
    }

    return resultado;
}