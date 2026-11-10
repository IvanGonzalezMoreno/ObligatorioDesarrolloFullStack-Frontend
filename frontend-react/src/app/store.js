import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import animalesReducer from "../features/animales/animalesSlice";
import establecimientosReducer from "../features/establecimientos/establecimientosSlice";
import razasReducer from "../features/razas/razasSlice";
import movimientosReducer from "../features/movimientos/movimientosSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        animales: animalesReducer,
        establecimientos: establecimientosReducer,
        razas: razasReducer,
        movimientos: movimientosReducer
    }
});