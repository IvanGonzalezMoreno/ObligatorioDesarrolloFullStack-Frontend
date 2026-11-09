export async function subirImagen(imagen) {
    const formulario = new FormData();

    formulario.append("imagen", imagen);

    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/uploads/cloudinary`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formulario
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al subir la imagen");
    }

    return resultado;
}