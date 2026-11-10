import { LIMITE_PLUS } from "../utils/limites";

function ReporteUso({ plan, cantidad }) {
    const esPlus = plan?.toLowerCase() === "plus";
    const esPremium = plan?.toLowerCase() === "premium";

    if (esPlus) {
        const limite = LIMITE_PLUS;
        const porcentaje = Math.min((cantidad / limite) * 100, 100);

        return (
            <div className="reporte-uso">
                <h2>Uso de establecimientos</h2>
                <p>{cantidad} de {limite} establecimientos utilizados</p>

                <div className="barra-progreso">
                    <div
                        className="progreso"
                        style={{ width: `${porcentaje}%` }}
                    ></div>
                </div>

                <p>{porcentaje}% del límite utilizado</p>
            </div>
        );
    }

    if (esPremium) {
        return (
            <div className="reporte-uso">
                <h2>Uso de establecimientos</h2>
                <p>Tenés {cantidad} establecimientos registrados.</p>
                <p>Tu plan Premium no tiene límite de establecimientos.</p>
            </div>
        );
    }

    return null;
}

export default ReporteUso;