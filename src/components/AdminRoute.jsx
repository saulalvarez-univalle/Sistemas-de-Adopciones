import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Cargando from "./Cargando";

function AdminRoute({ children }) {
    const { usuarioFirebase, perfil, cargando } = useAuth();

    const location = useLocation();

    if (cargando) {
        return (
            <Cargando texto="Comprobando tus permisos" />
        );
    }

    if (!usuarioFirebase) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    volverA: location.pathname + location.search,
                    mensaje: "Inicia sesión con una cuenta de administración."
                }}
            />
        );
    }

    if (
        perfil === null ||
        (perfil.rol !== "Admin" &&
            perfil.rol !== "Superusuario")
    ) {
        return <Navigate to="/panel" replace />;
    }

    return children;
}

export default AdminRoute;