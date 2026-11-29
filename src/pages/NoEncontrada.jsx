import { Link } from "react-router-dom";

import "../styles/no-encontrada.css";

// Ruta comodín. Sin ella, una dirección mal escrita o un enlace viejo
// dejaba la página en blanco debajo de la barra de navegación.
function NoEncontrada() {

    return (
        <main className="no-encontrada">

            <section className="no-encontrada-contenido">

                <span className="no-encontrada-codigo">
                    404
                </span>

                <h1>
                    Esta página no existe
                </h1>

                <p>
                    Puede que el enlace esté mal escrito o que la página se
                    haya movido.
                </p>

                <div className="no-encontrada-acciones">

                    <Link to="/" className="no-encontrada-principal">
                        Ir al inicio
                    </Link>

                    <Link to="/mascotas" className="no-encontrada-secundaria">
                        Ver mascotas en adopción
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default NoEncontrada;
