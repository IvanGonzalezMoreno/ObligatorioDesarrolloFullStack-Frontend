import { createSlice } from "@reduxjs/toolkit";

const razasSlice = createSlice({
    name: "razas",
    initialState: {
        lista: [],
        paginacion: { page: 1, totalPages: 1, total: 0 }
    },
    reducers: {
        establecerRazas: (state, action) => {
            state.lista = action.payload.data;
            state.paginacion = action.payload.pagination;
        },
        limpiarRazas: (state) => {
            state.lista = [];
            state.paginacion = { page: 1, totalPages: 1, total: 0 };
        }
    }
});

export const { establecerRazas, limpiarRazas } = razasSlice.actions;
export default razasSlice.reducer;