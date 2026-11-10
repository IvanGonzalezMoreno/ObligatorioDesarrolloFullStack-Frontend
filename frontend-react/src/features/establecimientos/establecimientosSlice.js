import { createSlice } from "@reduxjs/toolkit";

const establecimientosSlice = createSlice({
    name: "establecimientos",
    initialState: { lista: [] },
    reducers: {
        establecerEstablecimientos: (state, action) => {
            state.lista = action.payload;
        },
        limpiarEstablecimientos: (state) => {
            state.lista = [];
        }
    }
});

export const { establecerEstablecimientos, limpiarEstablecimientos } = establecimientosSlice.actions;
export default establecimientosSlice.reducer;