import { useSelector } from "react-redux";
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

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Grafica() {
    const animales = useSelector((state) => state.animales.lista);

    const cantidadesPorRaza = {};

    animales.forEach((animal) => {
        const nombreRaza = animal.raza?.nombre || "Sin raza";

        if (!cantidadesPorRaza[nombreRaza]) {
            cantidadesPorRaza[nombreRaza] = 0;
        }

        cantidadesPorRaza[nombreRaza]++;
    });

    const datos = {
        labels: Object.keys(cantidadesPorRaza),
        datasets: [
            {
                label: "Cantidad de animales",
                data: Object.values(cantidadesPorRaza),
                backgroundColor: "#477951",
                borderRadius: 6
            }
        ]
    };

    if (animales.length === 0) {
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