import { createSlice } from "@reduxjs/toolkit";
import { cerrarSesion } from "../auth/authSlice";

const estadoInicial = {
    lista: [],
    paginacion: { page: 1, totalPages: 1, total: 0 }
};

const razasSlice = createSlice({
    name: "razas",
    initialState: estadoInicial,
    reducers: {
        establecerRazas: (state, action) => {
            state.lista = action.payload.data;
            state.paginacion = action.payload.pagination;
        },
        limpiarRazas: () => estadoInicial
    },
    extraReducers: (builder) => {
        builder.addCase(cerrarSesion, () => estadoInicial);
    }
});

export const { establecerRazas, limpiarRazas } = razasSlice.actions;
export default razasSlice.reducer;