import { createSlice } from "@reduxjs/toolkit";

const animalesSlice = createSlice({
    name: "animales",
    initialState: { lista: [] },
    reducers: {
        establecerAnimales: (state, action) => {
            state.lista = action.payload;
        },
        limpiarAnimales: (state) => {
            state.lista = [];
        }
    }
});

export const { establecerAnimales, limpiarAnimales } = animalesSlice.actions;
export default animalesSlice.reducer;