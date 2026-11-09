import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";
import { obtenerTodosAnimales } from "../services/animalesService";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Grafica() {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function cargarGrafica() {
            try {
                const animales = await obtenerTodosAnimales();

                const cantidadesPorRaza = {};

                animales.forEach((animal) => {
                    const nombreRaza = animal.raza?.nombre || "Sin raza";

                    if (!cantidadesPorRaza[nombreRaza]) {
                        cantidadesPorRaza[nombreRaza] = 0;
                    }

                    cantidadesPorRaza[nombreRaza]++;
                });

                setDatos({
                    labels: Object.keys(cantidadesPorRaza),
                    datasets: [
                        {
                            label: "Cantidad de animales",
                            data: Object.values(cantidadesPorRaza),
                            backgroundColor: "#477951",
                            borderRadius: 6
                        }
                    ]
                });
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        }

        cargarGrafica();
    }, []);

    if (cargando) {
        return <p>Cargando gráfica...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!datos || datos.labels.length === 0) {
        return <p>No hay animales registrados para mostrar.</p>;
    }

    return (
        <div className="grafica-animales">
            <Bar
                data={datos}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                precision: 0
                            }
                        }
                    }
                }}
            />
        </div>
    );
}

export default Grafica;