import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { obtenerTodosLosAlbergues } from "../../services/albergueService";
import { obtenerTodosLosServicios } from "../../services/servicioService";

import { formatearFecha } from "../../utils/fechas";

import Cargando from "../../components/Cargando";
import Volver from "../../components/Volver";

import "../../styles/admin.css";

// Bandeja única de registros que esperan verificación. Refugios y
// establecimientos se gestionan en pantallas distintas; aquí se ven juntos,
// del más antiguo al más reciente, para atender primero a quien lleva más
// tiempo esperando. Cada tarjeta abre la ficha completa del registro en su
// pantalla de gestión, donde está la decisión (verificar o rechazar).
function VerificacionesPendientes() {

    const [registros, setRegistros] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        let vigente = true;

        async function cargar() {

            try {

                const [refugios, servicios] = await Promise.all([
                    obtenerTodosLosAlbergues(),
                    obtenerTodosLosServicios()
                ]);

                const pendientes = [

                    ...refugios.map((registro) => ({
                        ...registro,
                        tipo: "Refugio",
                        nombre: registro.nombreRefugio,
                        ruta: "/gestion-albergues"
                    })),

                    ...servicios.map((registro) => ({
                        ...registro,
                        tipo: "Establecimiento",
                        nombre: registro.nombreComercio,
                        ruta: "/gestion-servicios"
                    }))

                ].filter(
                    (registro) =>
                        registro.estadoVerificacion === "Pendiente_Verificacion"
                );

                pendientes.sort((a, b) => {

                    const fechaA = a.fechaSolicitud?.seconds || 0;
                    const fechaB = b.fechaSolicitud?.seconds || 0;

                    return fechaA - fechaB;
                });

                if (vigente) {
                    setRegistros(pendientes);
                }

            } catch (errorCarga) {

                console.error(
                    "Error al cargar los registros pendientes:",
                    errorCarga
                );

                if (vigente) {
                    setError(
                        "No se pudieron cargar los registros pendientes. " +
                        "Vuelve a intentarlo."
                    );
                }

            } finally {

                if (vigente) {
                    setCargando(false);
                }
            }
        }

        cargar();

        return () => {
            vigente = false;
        };

    }, []);


    if (cargando) {
        return (
            <Cargando texto="Cargando registros pendientes" />
        );
    }


    return (
        <main className="admin-page">

            <section className="admin-container">

                <Volver />

                <header className="admin-header">

                    <div className="admin-header-main">

                        <span className="admin-label">
                            RED HUELLA · ADMINISTRACIÓN
                        </span>

                        <h1>
                            Pendientes de verificar
                        </h1>

                        <p>
                            Refugios y establecimientos que esperan tu
                            revisión, del más antiguo al más reciente.
                        </p>

                    </div>

                </header>


                {error !== "" && (
                    <div className="admin-error" role="alert">
                        {error}
                    </div>
                )}


                {error === "" && registros.length === 0 && (

                    <section className="admin-information">

                        <div className="admin-information-mark">
                            ✓
                        </div>

                        <div>

                            <span className="admin-overline">
                                AL DÍA
                            </span>

                            <h2>
                                No hay registros pendientes
                            </h2>

                            <p>
                                Cuando un refugio o un establecimiento se
                                registre, aparecerá aquí para su revisión.
                            </p>

                        </div>

                    </section>
                )}


                {registros.length > 0 && (

                    <div className="admin-cards">

                        {registros.map((registro) => (

                            <article
                                className="admin-card"
                                key={registro.tipo + registro.id}
                            >

                                <div className="admin-card-top">

                                    <span className="admin-card-status">
                                        {registro.tipo.toUpperCase()}
                                    </span>

                                </div>

                                <div className="admin-card-content">

                                    <h3>
                                        {registro.nombre}
                                    </h3>

                                    <p>
                                        Solicitado el{" "}
                                        {formatearFecha(registro.fechaSolicitud)}
                                    </p>

                                    <p>
                                        {registro.direccion}
                                    </p>

                                </div>

                                <Link
                                    to={registro.ruta + "?id=" + encodeURIComponent(registro.id)}
                                    className="admin-card-action"
                                >
                                    Revisar {registro.tipo.toLowerCase()}
                                    <span aria-hidden="true">→</span>
                                </Link>

                            </article>
                        ))}

                    </div>
                )}

            </section>

        </main>
    );
}

export default VerificacionesPendientes;
