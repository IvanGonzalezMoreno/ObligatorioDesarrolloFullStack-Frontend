export async function cambiarPlanPremium() {
    const token = localStorage.getItem("token");

    const respuesta = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/planes/premium`,
        {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al cambiar el plan");
    }

    return resultado;
}