import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "../styles/volver.css";

// Enlace "volver" único para todas las pantallas internas. Antes había
// cinco versiones distintas ("Volver al panel" como botón al final, "←
// Panel administrativo" sin estilo, "← Volver al catálogo"...) y la
// mayoría de las pantallas no tenía ninguna.
//
// Sin parámetros vuelve al panel que le corresponde a la cuenta: el
// administrativo para Admin y Superusuario, "Mi panel" para el resto.
// Con "a" y "texto" sirve para cualquier otro destino, por ejemplo de la
// ficha de una mascota al catálogo.
function Volver({ a, texto }) {

    const { perfil } = useAuth();

    const esAdministracion =
        perfil?.rol === "Admin" || perfil?.rol === "Superusuario";

    const destino = a || (esAdministracion ? "/admin" : "/panel");

    const etiqueta =
        texto || (esAdministracion ? "Panel administrativo" : "Mi panel");

    return (
        <nav className="volver" aria-label="Volver">

            <Link to={destino}>
                <span aria-hidden="true">←</span>
                {etiqueta}
            </Link>

        </nav>
    );
}

export default Volver;
