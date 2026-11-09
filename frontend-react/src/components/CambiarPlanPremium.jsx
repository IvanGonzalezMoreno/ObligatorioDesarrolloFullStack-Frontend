import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { iniciarSesion } from "../features/auth/authSlice";
import { cambiarPlanPremium } from "../services/planesService";

function CambiarPlanPremium() {
    const dispatch = useDispatch();
    const plan = useSelector((state) => state.auth.usuario?.plan);

    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    if (plan?.toLowerCase() !== "plus" && !mensaje) {
        return null;
    }

    async function manejarCambioPlan() {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés cambiar tu plan a Premium?"
        );

        if (!confirmar) return;

        try {
            setCargando(true);
            setError("");
            setMensaje("");

            const resultado = await cambiarPlanPremium();

            localStorage.setItem("token", resultado.token);
            dispatch(iniciarSesion(resultado.token));

            setMensaje(resultado.mensaje);

        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="cambiar-plan-premium">
            {plan?.toLowerCase() === "plus" && (
                <>
                    <h2>Mejorá tu plan</h2>
                    <p>
                        Pasate a Premium y disfrutá de establecimientos ilimitados.
                    </p>

                    <button
                        onClick={manejarCambioPlan}
                        disabled={cargando}
                    >
                        {cargando ? "Procesando..." : "Cambiar a Premium"}
                    </button>
                </>
            )}

            {error && <p>{error}</p>}
            {mensaje && <p>{mensaje}</p>}
        </div>
    );
}

export default CambiarPlanPremium;