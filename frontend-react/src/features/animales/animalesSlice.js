import { createSlice } from "@reduxjs/toolkit";
import { cerrarSesion } from "../auth/authSlice";

const estadoInicial = { lista: [] };

const animalesSlice = createSlice({
    name: "animales",
    initialState: estadoInicial,
    reducers: {
        establecerAnimales: (state, action) => {
            state.lista = action.payload;
        },
        limpiarAnimales: (state) => {
            state.lista = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(cerrarSesion, () => estadoInicial);
    }
});

export const { establecerAnimales, limpiarAnimales } = animalesSlice.actions;
export default animalesSlice.reducer;