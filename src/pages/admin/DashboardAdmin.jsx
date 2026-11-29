import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import {
    obtenerDatosDelSistema,
    calcularIndicadores
} from "../../services/reporteService";

import "../../styles/admin.css";

// Herramientas agrupadas por la tarea que resuelven. Antes eran ocho
// tarjetas sueltas, numeradas y con la etiqueta "ACTIVO" en todas, en un
// orden que no seguía ningún criterio. Agrupadas, el administrador ve
// primero lo que requiere una decisión suya.
const GRUPOS_HERRAMIENTAS = [
    {
        etiqueta: "DECISIONES",
        titulo: "Verificación y moderación",
        herramientas: [
            {
                ruta: "/gestion-albergues",
                titulo: "Refugios",
                descripcion: "Verifica registros nuevos, retira la verificación o suspende la cuenta responsable.",
                accion: "Gestionar refugios"
            },
            {
                ruta: "/gestion-servicios",
                titulo: "Establecimientos",
                descripcion: "Verifica veterinarias, tiendas y peluquerías antes de que aparezcan en el mapa.",
                accion: "Gestionar establecimientos"
            },
            {
                ruta: "/moderacion",
                titulo: "Denuncias",
                descripcion: "Resuelve los reportes de la comunidad y, si corresponde, suspende al responsable.",
                accion: "Revisar denuncias"
            }
        ]
    },
    {
        etiqueta: "SEGUIMIENTO",
        titulo: "Supervisión",
        herramientas: [
            {
                ruta: "/admin/solicitudes",
                titulo: "Solicitudes de adopción",
                descripcion: "Consulta todas las solicitudes y su estado. La evaluación la hace cada refugio.",
                accion: "Ver solicitudes"
            },
            {
                ruta: "/gestion-mascotas",
                titulo: "Mascotas",
                descripcion: "Revisa el catálogo completo y retira o devuelve una publicación.",
                accion: "Supervisar mascotas"
            },
            {
                ruta: "/reportes",
                titulo: "Reportes",
                descripcion: "Indicadores de gestión por rango de fechas, con descarga en CSV.",
                accion: "Ver reportes"
            }
        ]
    },
    {
        etiqueta: "CONFIGURACIÓN",
        titulo: "Catálogos del sistema",
        herramientas: [
            {
                ruta: "/gestion-especies",
                titulo: "Especies",
                descripcion: "Agrega especies o desactiva las que no se usan en las publicaciones.",
                accion: "Gestionar especies"
            },
            {
                ruta: "/cargar-datos",
                titulo: "Catálogos base",
                descripcion: "Carga inicial de departamentos, municipios y especies.",
                accion: "Revisar catálogos"
            }
        ]
    }
];

function DashboardAdmin() {

    const {
        perfil
    } = useAuth();

    // HU-26. El panel dejó de mostrar rótulos fijos: ahora cada número
    // sale de la base de datos, de modo que el administrador ve de
    // entrada qué requiere su atención.
    const [indicadores, setIndicadores] = useState(null);

    const cargarIndicadores = useCallback(async () => {

        try {

            setIndicadores(
                calcularIndicadores(
                    await obtenerDatosDelSistema()
                )
            );

        } catch (error) {

            console.error(
                "Error al calcular los indicadores:",
                error
            );
        }

    }, []);


    useEffect(() => {

        cargarIndicadores();

    }, [cargarIndicadores]);


    // "1 refugio", "3 refugios"; mientras carga, un guion.
    function contar(valor, singular, plural) {

        if (indicadores === null) {
            return "—";
        }

        return valor + " " + (valor === 1 ? singular : plural);
    }


    function pendiente(valor) {

        if (indicadores === null) {
            return "—";
        }

        return valor;
    }


    return (
        <main className="admin-page">

            <section className="admin-container">

                <header className="admin-header">

                    <div className="admin-header-main">

                        <span className="admin-label">
                            RED HUELLA · ADMINISTRACIÓN
                        </span>

                        <h1>
                            Panel administrativo
                        </h1>

                        <p>
                            Gestiona y supervisa los componentes
                            principales de la plataforma.
                        </p>

                    </div>

                    <div className="admin-user">

                        <div className="admin-user-avatar">
                            {perfil?.nombreCompleto
                                ? perfil.nombreCompleto.charAt(0).toUpperCase()
                                : "A"}
                        </div>

                        <div className="admin-user-info">

                            <strong>
                                {perfil?.nombreCompleto}
                            </strong>

                            <span>
                                {perfil?.rol}
                            </span>

                        </div>

                    </div>

                </header>


                <section className="admin-overview">

                    <Link to="/admin/verificaciones" className="admin-overview-card">

                        <div className="admin-overview-top">
                            <span>
                                PENDIENTES DE VERIFICAR
                            </span>

                            <strong
                                className={
                                    indicadores &&
                                    indicadores.alberguesPendientes +
                                        indicadores.serviciosPendientes > 0
                                        ? "admin-number-alerta"
                                        : "admin-number-green"
                                }
                            >
                                {pendiente(
                                    indicadores
                                        ? indicadores.alberguesPendientes +
                                          indicadores.serviciosPendientes
                                        : 0
                                )}
                            </strong>
                        </div>

                        <p>
                            {contar(indicadores?.alberguesPendientes, "refugio", "refugios")}
                            {" · "}
                            {contar(indicadores?.serviciosPendientes, "establecimiento", "establecimientos")}
                            {" "}esperando tu revisión.
                        </p>

                    </Link>


                    <Link to="/moderacion" className="admin-overview-card">

                        <div className="admin-overview-top">
                            <span>
                                DENUNCIAS SIN RESOLVER
                            </span>

                            <strong
                                className={
                                    indicadores &&
                                    indicadores.denunciasPendientes > 0
                                        ? "admin-number-alerta"
                                        : "admin-number-green"
                                }
                            >
                                {pendiente(
                                    indicadores
                                        ? indicadores.denunciasPendientes
                                        : 0
                                )}
                            </strong>
                        </div>

                        <p>
                            Denuncias de la comunidad en espera.
                        </p>

                    </Link>


                    <Link to="/gestion-mascotas?publicacion=catalogo" className="admin-overview-card">

                        <div className="admin-overview-top">
                            <span>
                                MASCOTAS PUBLICADAS
                            </span>

                            <strong>
                                {pendiente(
                                    indicadores
                                        ? indicadores.mascotasEnCatalogo
                                        : 0
                                )}
                            </strong>
                        </div>

                        <p>
                            Disponibles o en proceso, de refugios visibles.
                        </p>

                    </Link>


                    <Link to="/admin/solicitudes?estado=Concretada" className="admin-overview-card">

                        <div className="admin-overview-top">
                            <span>
                                ADOPCIONES CONCRETADAS
                            </span>

                            <strong className="admin-number-green">
                                {pendiente(
                                    indicadores
                                        ? indicadores.adopcionesConcretadas
                                        : 0
                                )}
                            </strong>
                        </div>

                        <p>
                            Mascotas que ya están en un hogar.
                        </p>

                    </Link>

                </section>


                {GRUPOS_HERRAMIENTAS.map((grupo) => (

                    <section className="admin-section" key={grupo.titulo}>

                        <div className="admin-section-header">

                            <div>
                                <span className="admin-overline">
                                    {grupo.etiqueta}
                                </span>

                                <h2>
                                    {grupo.titulo}
                                </h2>
                            </div>

                        </div>

                        <div className="admin-cards">

                            {grupo.herramientas.map((herramienta) => (

                                <article
                                    className="admin-card"
                                    key={herramienta.ruta}
                                >

                                    <div className="admin-card-content">

                                        <h3>
                                            {herramienta.titulo}
                                        </h3>

                                        <p>
                                            {herramienta.descripcion}
                                        </p>

                                    </div>

                                    <Link
                                        to={herramienta.ruta}
                                        className="admin-card-action"
                                    >
                                        {herramienta.accion}
                                        <span aria-hidden="true">→</span>
                                    </Link>

                                </article>
                            ))}

                        </div>

                    </section>
                ))}


                <section className="admin-information">

                    <div className="admin-information-mark">
                        RH
                    </div>

                    <div>

                        <span className="admin-overline">
                            RED HUELLA
                        </span>

                        <h2>
                            Administración centralizada
                        </h2>

                        <p>
                            Desde este espacio puedes controlar los
                            componentes que requieren supervisión
                            administrativa antes de estar disponibles
                            para los usuarios de la plataforma.
                        </p>

                    </div>

                </section>

            </section>

        </main>
    );
}

export default DashboardAdmin;