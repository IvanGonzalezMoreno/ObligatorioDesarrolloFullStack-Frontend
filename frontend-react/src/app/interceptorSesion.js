import { store } from "./store";
import { cerrarSesion } from "../features/auth/authSlice";

const URL_API = import.meta.env.VITE_API_URL;
const fetchOriginal = window.fetch.bind(window);

window.fetch = async (...argumentos) => {
    const respuesta = await fetchOriginal(...argumentos);

    const entrada = argumentos[0];
    const url = typeof entrada === "string" ? entrada : entrada?.url || "";

    const esDeLaApi = url.startsWith(URL_API);
    const esAuth = url.includes("/v1/auth/");

    if (respuesta.status === 401 && esDeLaApi && !esAuth && localStorage.getItem("token")) {
        localStorage.removeItem("token");
        sessionStorage.setItem("sesionExpirada", "1");
        store.dispatch(cerrarSesion());
    }

    return respuesta;
};