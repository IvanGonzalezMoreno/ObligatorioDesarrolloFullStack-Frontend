import { createSlice } from "@reduxjs/toolkit";

function decodificarToken(token) {
    try {
        const parteToken = token.split(".")[1];
        const base64 = parteToken.replace(/-/g, "+").replace(/_/g, "/");
        const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
        const datos = JSON.parse(new TextDecoder().decode(bytes));

        if (datos.exp && datos.exp * 1000 < Date.now()) {
            return null;
        }

        return {
            id: datos.id,
            username: datos.username,
            rol: datos.rol,
            plan: datos.plan
        };
    } catch {
        return null;
    }
}

const tokenGuardado = localStorage.getItem("token");
const usuarioGuardado = tokenGuardado ? decodificarToken(tokenGuardado) : null;

if (tokenGuardado && !usuarioGuardado) {
    localStorage.removeItem("token");
}

const estadoInicial = {
    token: usuarioGuardado ? tokenGuardado : null,
    usuario: usuarioGuardado
};

const authSlice = createSlice({
    name: "auth",
    initialState: estadoInicial,
    reducers: {
        iniciarSesion: (state, action) => {
            const usuario = decodificarToken(action.payload);

            state.token = usuario ? action.payload : null;
            state.usuario = usuario;
        },
        cerrarSesion: (state) => {
            state.token = null;
            state.usuario = null;
        }
    }
});

export const { iniciarSesion, cerrarSesion } = authSlice.actions;

export default authSlice.reducer;