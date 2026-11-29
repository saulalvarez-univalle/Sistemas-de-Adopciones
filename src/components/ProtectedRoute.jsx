import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Cargando from "./Cargando";

function ProtectedRoute({ children }) {
    const { usuarioFirebase, cargando } = useAuth();

    const location = useLocation();

    if (cargando) {
        return (
            <Cargando texto="Comprobando tu sesión" />
        );
    }

    if (!usuarioFirebase) {
        // Se recuerda a dónde quería ir, para volver ahí después de entrar
        // (por ejemplo, un enlace directo a /mis-solicitudes).
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    volverA: location.pathname + location.search,
                    mensaje: "Inicia sesión para continuar."
                }}
            />
        );
    }

    return children;
}

export default ProtectedRoute;