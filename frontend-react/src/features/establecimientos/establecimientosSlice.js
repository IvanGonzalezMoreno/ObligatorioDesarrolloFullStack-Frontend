import { createSlice } from "@reduxjs/toolkit";
import { cerrarSesion } from "../auth/authSlice";

const estadoInicial = { lista: [] };

const establecimientosSlice = createSlice({
    name: "establecimientos",
    initialState: estadoInicial,
    reducers: {
        establecerEstablecimientos: (state, action) => {
            state.lista = action.payload;
        },
        limpiarEstablecimientos: (state) => {
            state.lista = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(cerrarSesion, () => estadoInicial);
    }
});

export const { establecerEstablecimientos, limpiarEstablecimientos } = establecimientosSlice.actions;
export default establecimientosSlice.reducer;