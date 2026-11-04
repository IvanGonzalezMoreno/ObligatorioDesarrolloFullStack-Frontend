import { createSlice } from "@reduxjs/toolkit";

const tokenGuardado = localStorage.getItem("token");

const estadoInicial = {
    token: tokenGuardado,
    usuario: tokenGuardado ? decodificarToken(tokenGuardado) : null
};

function decodificarToken(token) {
    const parteToken = token.split(".")[1];
    const datos = JSON.parse(atob(parteToken));

    return {
        id: datos.id,
        username: datos.username,
        rol: datos.rol,
        plan: datos.plan
    };
}

const authSlice = createSlice({
    name: "auth",
    initialState: estadoInicial,
    reducers: {
        iniciarSesion: (state, action) => {
            state.token = action.payload;
            state.usuario = decodificarToken(action.payload);
        },
        cerrarSesion: (state) => {
            state.token = null;
            state.usuario = null;
        }
    }
});

export const { iniciarSesion, cerrarSesion } = authSlice.actions;

export default authSlice.reducer;