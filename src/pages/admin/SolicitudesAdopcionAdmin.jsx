import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { obtenerSolicitudesAdmin } from "../../services/solicitudService";
import { obtenerMascota } from "../../services/mascotaService";
import { obtenerTodosLosAlbergues } from "../../services/albergueService";

import { formatearFecha } from "../../utils/fechas";

import BarraFiltros from "../../components/BarraFiltros";
import Cargando from "../../components/Cargando";

import "../../styles/admin-solicitudes.css";

const ESTADOS = ["Pendiente", "Aprobada", "Concretada", "Rechazada", "Cancelada"];

// Supervisión de solicitudes de adopción.
//
// La administración ve todas las solicitudes para detectar problemas (un
// refugio que no responde, solicitudes que se acumulan), pero no las
// aprueba ni las rechaza: esa decisión es del refugio, que conoce al
// animal y es quien lo entrega (RN-05). Las reglas de Firestore tampoco le
// permiten a un administrador cambiar el estado de una solicitud.
//
// Los datos personales del solicitante se muestran solo al desplegar una
// tarjeta, cuando hace falta revisarlos.
function SolicitudesAdopcionAdmin() {

    const [parametros] = useSearchParams();
    const [solicitudes, setSolicitudes] = useState([]);
    const [refugios, setRefugios] = useState({});

    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState(ESTADOS.includes(parametros.get("estado")) ? parametros.get("estado") : "Pendiente");
    const [filtroRefugio, setFiltroRefugio] = useState("");

    const [expandida, setExpandida] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarSolicitudes = useCallback(async () => {

        setCargando(true);
        setError("");

        try {

            const lista = await obtenerSolicitudesAdmin();

            const albergues = await obtenerTodosLosAlbergues();

            const nombres = {};

            for (const albergue of albergues) {
                nombres[albergue.id] = albergue.nombreRefugio;
            }

            setRefugios(nombres);

            const completas = await Promise.all(lista.map(async (solicitud) => {

                let mascota = null;

                try {
                    mascota = await obtenerMascota(solicitud.mascotaId);
                } catch (errorCarga) {
                    console.error("No se pudo cargar la mascota de una solicitud:", errorCarga);
                }

                return { ...solicitud, mascota };
            }));

            completas.sort((a, b) => {
                const fechaA = a.fechaSolicitud?.seconds || 0;
                const fechaB = b.fechaSolicitud?.seconds || 0;
                return fechaB - fechaA;
            });

            setSolicitudes(completas);

        } catch (errorCarga) {

            console.error("Error al cargar solicitudes de adopción:", errorCarga);

            setError("No se pudieron cargar las solicitudes. Revisa tu conexión.");

        } finally {

            setCargando(false);
        }
    }, []);

    useEffect(() => {
        cargarSolicitudes();
    }, [cargarSolicitudes]);

    if (cargando) {
        return <Cargando texto="Cargando solicitudes" />;
    }

    function contar(estado) {
        return solicitudes.filter((solicitud) => solicitud.estado === estado).length;
    }

    const texto = busqueda.trim().toLowerCase();

    const filtradas = solicitudes.filter((solicitud) => {

        if (filtroEstado !== "" && solicitud.estado !== filtroEstado) {
            return false;
        }

        if (filtroRefugio !== "" && solicitud.albergueId !== filtroRefugio) {
            return false;
        }

        if (texto === "") {
            return true;
        }

        const campos = [
            solicitud.datosSolicitante?.nombreCompleto,
            solicitud.mascota?.nombre,
            refugios[solicitud.albergueId]
        ];

        return campos.some((campo) => (campo || "").toLowerCase().includes(texto));
    });

    const opcionesRefugio = Object.entries(refugios)
        .map(([id, nombre]) => ({ valor: id, texto: nombre || "Sin nombre" }))
        .sort((a, b) => a.texto.localeCompare(b.texto));

    return (
        <main className="admin-solicitudes-page">

            <section className="admin-solicitudes-container">

                <Link to="/admin" className="admin-solicitudes-back">← Volver al panel</Link>

                <header className="admin-solicitudes-header">
                    <span>RED HUELLA / ADMINISTRACIÓN</span>
                    <h1>Supervisión de solicitudes</h1>
                    <p>
                        Todas las solicitudes de adopción del sistema. La
                        evaluación la hace cada refugio; aquí se consulta su
                        estado y se detectan solicitudes sin respuesta.
                    </p>
                </header>

                {error && <div className="admin-solicitudes-alert admin-solicitudes-error">{error}</div>}

                <section className="admin-solicitudes-summary">
                    <article><strong>{contar("Pendiente")}</strong><span>Esperan respuesta del refugio</span></article>
                    <article><strong>{contar("Aprobada")}</strong><span>Aprobadas, sin concretar</span></article>
                    <article><strong>{contar("Concretada")}</strong><span>Adopciones concretadas</span></article>
                </section>

                <BarraFiltros
                    busqueda={busqueda}
                    alBuscar={setBusqueda}
                    marcador="Buscar por solicitante, mascota o refugio"
                    campos={[
                        {
                            id: "estado",
                            etiqueta: "Estado",
                            valor: filtroEstado,
                            alCambiar: setFiltroEstado,
                            opciones: [
                                { valor: "", texto: "Todos los estados" },
                                ...ESTADOS.map((estado) => ({ valor: estado, texto: estado }))
                            ]
                        },
                        {
                            id: "refugio",
                            etiqueta: "Refugio",
                            valor: filtroRefugio,
                            alCambiar: setFiltroRefugio,
                            opciones: [
                                { valor: "", texto: "Todos los refugios" },
                                ...opcionesRefugio
                            ]
                        }
                    ]}
                    total={solicitudes.length}
                    mostrados={filtradas.length}
                    sustantivo="solicitudes"
                />

                <div className="admin-solicitudes-section-title">
                    <div>
                        <span>SOLO LECTURA</span>
                        <h2>Solicitudes</h2>
                    </div>
                    <button type="button" onClick={cargarSolicitudes}>
                        Actualizar
                    </button>
                </div>

                {filtradas.length === 0 && (
                    <div className="admin-solicitudes-empty">
                        Ninguna solicitud coincide con los filtros.
                    </div>
                )}

                <div className="admin-solicitudes-list">

                    {filtradas.map((solicitud) => {

                        const datos = solicitud.datosSolicitante || {};

                        return (
                            <article className="admin-solicitud-card" key={solicitud.id}>

                                <div className="admin-solicitud-card-top">
                                    <div>
                                        <span className="admin-solicitud-kicker">
                                            {formatearFecha(solicitud.fechaSolicitud)} · {refugios[solicitud.albergueId] || "Refugio no encontrado"}
                                        </span>
                                        <h3>{datos.nombreCompleto || "Solicitante"}</h3>
                                        <p>
                                            Quiere adoptar a{" "}
                                            <Link to={"/gestion-mascotas?id=" + solicitud.mascotaId}>
                                                {solicitud.mascota?.nombre || "una mascota"}
                                            </Link>
                                        </p>
                                    </div>
                                    <span className={"admin-solicitud-status admin-solicitud-status-" + (solicitud.estado || "").toLowerCase()}>
                                        {solicitud.estado}
                                    </span>
                                </div>

                                {solicitud.observacionesAlbergue && (
                                    <p className="admin-solicitud-respuesta">
                                        Respuesta del refugio: {solicitud.observacionesAlbergue}
                                    </p>
                                )}

                                <button
                                    type="button"
                                    className="admin-solicitud-details-toggle"
                                    aria-expanded={expandida === solicitud.id}
                                    onClick={() => setExpandida(expandida === solicitud.id ? "" : solicitud.id)}
                                >
                                    {expandida === solicitud.id ? "Ocultar datos del solicitante" : "Ver datos del solicitante"}
                                </button>

                                {expandida === solicitud.id && (
                                    <div className="admin-solicitud-details">
                                        <div><span>Correo</span><strong>{datos.email || "No registrado"}</strong></div>
                                        <div><span>Celular</span><strong>{datos.telefono || "No registrado"}</strong></div>
                                        <div><span>Vivienda</span><strong>{datos.tipoVivienda || "Sin respuesta"}</strong></div>
                                        <div><span>Espacio exterior</span><strong>{datos.tieneEspacioExterior || "Sin respuesta"}</strong></div>
                                        <div><span>Otras mascotas</span><strong>{datos.otrasMascotas || "Sin respuesta"}</strong></div>
                                        <div><span>Personas en casa</span><strong>{datos.personasEnCasa ?? "Sin respuesta"}</strong></div>
                                        <div><span>Experiencia</span><strong>{datos.experiencia || "Sin respuesta"}</strong></div>
                                        <div className="admin-solicitud-motivation"><span>Motivación</span><p>{datos.motivacion || "Sin respuesta"}</p></div>
                                    </div>
                                )}

                            </article>
                        );
                    })}

                </div>

            </section>

        </main>
    );
}

export default SolicitudesAdopcionAdmin;
