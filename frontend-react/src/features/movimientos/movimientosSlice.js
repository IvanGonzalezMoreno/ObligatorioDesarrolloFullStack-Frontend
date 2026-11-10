import { createSlice } from "@reduxjs/toolkit";

const movimientosSlice = createSlice({
    name: "movimientos",
    initialState: {
        lista: [],
        paginacion: { page: 1, totalPages: 1, total: 0 }
    },
    reducers: {
        establecerMovimientos: (state, action) => {
            state.lista = action.payload.data;
            state.paginacion = action.payload.pagination;
        },
        limpiarMovimientos: (state) => {
            state.lista = [];
            state.paginacion = { page: 1, totalPages: 1, total: 0 };
        }
    }
});

export const { establecerMovimientos, limpiarMovimientos } = movimientosSlice.actions;
export default movimientosSlice.reducer;