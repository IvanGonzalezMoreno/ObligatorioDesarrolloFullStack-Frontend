import { createSlice } from "@reduxjs/toolkit";
import { cerrarSesion } from "../auth/authSlice";

const estadoInicial = {
    lista: [],
    paginacion: { page: 1, totalPages: 1, total: 0 }
};

const movimientosSlice = createSlice({
    name: "movimientos",
    initialState: estadoInicial,
    reducers: {
        establecerMovimientos: (state, action) => {
            state.lista = action.payload.data;
            state.paginacion = action.payload.pagination;
        },
        limpiarMovimientos: () => estadoInicial
    },
    extraReducers: (builder) => {
        // Al cerrar sesión no debe quedar información del usuario anterior
        builder.addCase(cerrarSesion, () => estadoInicial);
    }
});

export const { establecerMovimientos, limpiarMovimientos } = movimientosSlice.actions;
export default movimientosSlice.reducer;