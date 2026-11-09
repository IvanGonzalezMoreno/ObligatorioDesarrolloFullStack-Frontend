export async function obtenerAnimales(filtros = {}) {
    const token = localStorage.getItem("token");

    const parametros = new URLSearchParams();

    if (filtros.raza) {
        parametros.append("raza", filtros.raza);
    }

    if (filtros.establecimiento) {
        parametros.append("establecimiento", filtros.establecimiento);
    }

    if (filtros.pesoMin) {
        parametros.append("pesoMin", filtros.pesoMin);
    }

    if (filtros.pesoMax) {
        parametros.append("pesoMax", filtros.pesoMax);
    }

    if (filtros.page) {
        parametros.append("page", filtros.page);
    }

    if (filtros.limit) {
        parametros.append("limit", filtros.limit);
    }

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/animales?${parametros.toString()}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al obtener los animales");
    }

    return resultado;
}

export async function obtenerTodosAnimales() {
    const limite = 100;

    const primeraPagina = await obtenerAnimales({
        page: 1,
        limit: limite
    });

    let animales = primeraPagina.data;

    for (let pagina = 2; pagina <= primeraPagina.pagination.totalPages; pagina++) {
        const resultado = await obtenerAnimales({
            page: pagina,
            limit: limite
        });

        animales = animales.concat(resultado.data);
    }

    return animales;
}

export async function crearAnimal(datos) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/animales`,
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
        throw new Error(resultado.error || "Error al crear el animal");
    }

    return resultado;
}

export async function modificarAnimal(id, datos) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/animales/${id}`,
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
        throw new Error(resultado.error || "Error al modificar el animal");
    }

    return resultado;
}

export async function eliminarAnimal(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/animales/${id}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al eliminar el animal");
    }

    return resultado;
}

export async function obtenerTrazabilidadAnimal(id) {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/animales/${id}/trazabilidad`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al obtener la trazabilidad");
    }

    return resultado;
}