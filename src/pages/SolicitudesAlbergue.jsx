import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { obtenerAlberguePorUsuario } from "../services/albergueService";

import {
    obtenerSolicitudesPorAlbergue,
    evaluarSolicitud,
    concretarAdopcion,
    desistirAdopcion
} from "../services/solicitudService";

import { obtenerMascota } from "../services/mascotaService";

import "../styles/solicitudes.css";

import Cargando from "../components/Cargando";

import BarraFiltros from "../components/BarraFiltros";

import Volver from "../components/Volver";

function SolicitudesAlbergue() {

    const { usuarioFirebase } = useAuth();

    const [albergue, setAlbergue] = useState(null);
    const [solicitudes, setSolicitudes] = useState([]);

    const [busqueda, setBusqueda] = useState("");
    const [filtroMascota, setFiltroMascota] = useState("");

    const [observaciones, setObservaciones] = useState({});
    const [expandida, setExpandida] = useState("");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    // Id de la solicitud que se está guardando. Desactiva sus botones para
    // que un doble clic no envíe la misma decisión dos veces.
    const [procesando, setProcesando] = useState("");


    const cargarSolicitudes = useCallback(async () => {

        try {

            setCargando(true);
            setError("");

            if (!usuarioFirebase) {
                return;
            }

            const datosAlbergue =
                await obtenerAlberguePorUsuario(
                    usuarioFirebase.uid
                );

            setAlbergue(datosAlbergue);

            if (!datosAlbergue) {
                return;
            }

            const lista = await obtenerSolicitudesPorAlbergue(
                datosAlbergue.id
            );

            const conMascota = [];

            for (const solicitud of lista) {

                const mascota = await obtenerMascota(
                    solicitud.mascotaId
                );

                conMascota.push({
                    ...solicitud,
                    mascota: mascota
                });
            }

            setSolicitudes(conMascota);

        } catch (error) {

            console.error(
                "Error al cargar las solicitudes:",
                error
            );

            setError("No se pudieron cargar las solicitudes.");

        } finally {

            setCargando(false);
        }

    }, [usuarioFirebase]);


    useEffect(() => {

        cargarSolicitudes();

    }, [cargarSolicitudes]);


    function cambiarObservacion(id, valor) {

        setObservaciones({
            ...observaciones,
            [id]: valor
        });

        setError("");
    }


    function formatearFecha(fecha) {

        if (!fecha || !fecha.seconds) {
            return "Sin fecha";
        }

        const momento = new Date(fecha.seconds * 1000);

        return momento.toLocaleDateString("es-BO", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }


    async function evaluar(solicitud, estado) {

        setError("");
        setMensaje("");

        const nota = observaciones[solicitud.id] || "";

        setProcesando(solicitud.id);

        try {

            await evaluarSolicitud(
                solicitud.id,
                estado,
                nota
            );

            setMensaje(
                estado === "Aprobada"
                    ? "La solicitud fue aprobada. La mascota pasó a En proceso."
                    : "La solicitud fue rechazada con el motivo registrado."
            );

            await cargarSolicitudes();

        } catch (error) {

            console.error(
                "Error al evaluar la solicitud:",
                error
            );

            setError(
                error.message ||
                "No se pudo registrar la evaluación."
            );

        } finally {

            setProcesando("");
        }
    }


    async function concretar(solicitud) {

        setError("");
        setMensaje("");

        // Concretar no tiene vuelta atrás: la mascota pasa a Adoptada y las
        // demás solicitudes sobre ella se cierran.
        const aceptado = window.confirm(
            "¿Confirmas que " +
            (solicitud.mascota ? solicitud.mascota.nombre : "la mascota") +
            " ya fue entregada a " +
            (solicitud.datosSolicitante?.nombreCompleto || "la persona adoptante") +
            "? La mascota saldrá del catálogo y las demás solicitudes " +
            "pendientes sobre ella se cerrarán."
        );

        if (!aceptado) {
            return;
        }

        setProcesando(solicitud.id);

        try {

            await concretarAdopcion(solicitud.id);

            setMensaje(
                "Adopción registrada. " +
                (solicitud.mascota ? solicitud.mascota.nombre : "La mascota") +
                " pasó a estado Adoptada y salió del catálogo público."
            );

            await cargarSolicitudes();

        } catch (error) {

            console.error(
                "Error al concretar la adopción:",
                error
            );

            setError(
                error.message ||
                "No se pudo registrar la adopción."
            );

        } finally {

            setProcesando("");
        }
    }


    // La adopción aprobada no llegó a concretarse. La mascota vuelve a
    // Disponible para que las demás solicitudes puedan evaluarse.
    async function desistir(solicitud) {

        setError("");
        setMensaje("");

        const motivo = (observaciones[solicitud.id] || "").trim();

        if (motivo === "") {
            setError(
                "Escribe el motivo en el recuadro de la solicitud antes de " +
                "cerrarla: se le enviará a la persona."
            );
            return;
        }

        setProcesando(solicitud.id);

        try {

            await desistirAdopcion(solicitud.id, motivo);

            setMensaje(
                "La solicitud se cerró. " +
                (solicitud.mascota ? solicitud.mascota.nombre : "La mascota") +
                " volvió a estar Disponible."
            );

            await cargarSolicitudes();

        } catch (error) {

            console.error("Error al cerrar la solicitud:", error);

            setError(error.message || "No se pudo cerrar la solicitud.");

        } finally {

            setProcesando("");
        }
    }


    if (cargando) {

        return (
            <Cargando texto="Cargando solicitudes" />
        );
    }


    if (!albergue) {

        return (
            <main className="solicitud-page">

                <div className="solicitud-container">

                    <div className="solicitud-empty">

                        <span className="solicitud-empty-number">
                            !
                        </span>

                        <strong>
                            Todavía no registraste tu refugio
                        </strong>

                        <p>
                            Necesitas un refugio registrado y verificado
                            para recibir solicitudes de adopción.
                        </p>

                        <Link
                            to="/albergue"
                            className="solicitud-volver"
                        >
                            Registrar mi refugio
                        </Link>

                    </div>

                </div>

            </main>
        );
    }


    // El filtro se aplica antes de separar por estado, para que buscar
    // a una persona la encuentre esté su solicitud donde esté.
    const texto = busqueda.trim().toLowerCase();

    const visibles = solicitudes.filter((solicitud) => {

        if (
            filtroMascota !== "" &&
            solicitud.mascotaId !== filtroMascota
        ) {
            return false;
        }

        if (texto === "") {
            return true;
        }

        const datos = solicitud.datosSolicitante || {};

        const campos = [
            datos.nombreCompleto,
            datos.telefono,
            datos.email,
            solicitud.mascota ? solicitud.mascota.nombre : ""
        ];

        return campos.some(
            (campo) =>
                (campo || "").toLowerCase().includes(texto)
        );
    });

    // Las mascotas que efectivamente recibieron solicitudes, para no
    // ofrecer en el filtro opciones que no devolverían nada.
    const mascotasConSolicitud = [];

    for (const solicitud of solicitudes) {

        const nombre = solicitud.mascota
            ? solicitud.mascota.nombre
            : "Mascota retirada";

        if (
            !mascotasConSolicitud.some(
                (item) => item.valor === solicitud.mascotaId
            )
        ) {
            mascotasConSolicitud.push({
                valor: solicitud.mascotaId,
                texto: nombre
            });
        }
    }

    mascotasConSolicitud.sort(
        (a, b) => a.texto.localeCompare(b.texto)
    );

    const pendientes = visibles.filter(
        (solicitud) => solicitud.estado === "Pendiente"
    );

    const aprobadas = visibles.filter(
        (solicitud) => solicitud.estado === "Aprobada"
    );

    const historial = visibles.filter(
        (solicitud) =>
            solicitud.estado !== "Pendiente" &&
            solicitud.estado !== "Aprobada"
    );


    return (
        <main className="solicitud-page">

            <div className="solicitud-container">

                <Volver />


                <header className="solicitud-header">

                    <span className="solicitud-label">
                        RED HUELLA / EVALUACIÓN DE SOLICITUDES
                    </span>

                    <h1>
                        Solicitudes recibidas
                    </h1>

                    <p>
                        Revisa la información de cada solicitante antes
                        de aprobar o rechazar una adopción. El rechazo
                        exige registrar un motivo.
                    </p>

                </header>


                {mensaje !== "" && (
                    <div className="solicitud-success">
                        {mensaje}
                    </div>
                )}

                {error !== "" && (
                    <div className="solicitud-error">
                        <span>
                            {error}
                        </span>
                    </div>
                )}


                <div className="solicitud-counter">

                    <div>
                        <strong>
                            {pendientes.length}
                        </strong>

                        <span>
                            pendientes de revisión
                        </span>
                    </div>




                    <div>
                        <strong>
                            {aprobadas.length}
                        </strong>

                        <span>
                            aprobadas por concretar
                        </span>
                    </div>

                    <div>
                        <strong>
                            {historial.length}
                        </strong>

                        <span>
                            cerradas
                        </span>
                    </div>

                </div>

                <BarraFiltros
                    busqueda={busqueda}
                    alBuscar={setBusqueda}
                    marcador="Buscar por nombre, teléfono o mascota"
                    campos={[
                        {
                            id: "mascota",
                            etiqueta: "Mascota",
                            valor: filtroMascota,
                            alCambiar: setFiltroMascota,
                            opciones: [
                                { valor: "", texto: "Todas las mascotas" },
                                ...mascotasConSolicitud
                            ]
                        }
                    ]}
                    total={solicitudes.length}
                    mostrados={visibles.length}
                    sustantivo="solicitudes"
                />


                {pendientes.length === 0 && (

                    <div className="solicitud-empty">

                        <span className="solicitud-empty-number">
                            00
                        </span>

                        <strong>
                            No hay solicitudes pendientes
                        </strong>

                        <p>
                            Cuando alguien se interese por una de tus
                            mascotas, su solicitud aparecerá aquí.
                        </p>

                    </div>
                )}


                {pendientes.length > 0 && (

                    <div className="solicitud-list">

                        {pendientes.map((solicitud) => (

                            <article
                                key={solicitud.id}
                                className="solicitud-review"
                            >

                                <div className="solicitud-review-header">

                                    <div>

                                        <h3>
                                            {solicitud.datosSolicitante
                                                ?.nombreCompleto ||
                                                "Solicitante"}
                                        </h3>

                                        <p>
                                            Solicita a{" "}
                                            <strong>
                                                {solicitud.mascota
                                                    ? solicitud.mascota.nombre
                                                    : "una mascota"}
                                            </strong>
                                            {" "}· {formatearFecha(
                                                solicitud.fechaSolicitud
                                            )}
                                        </p>

                                    </div>

                                    <button
                                        type="button"
                                        className="solicitud-toggle"
                                        onClick={() =>
                                            setExpandida(
                                                expandida === solicitud.id
                                                    ? ""
                                                    : solicitud.id
                                            )
                                        }
                                    >
                                        {expandida === solicitud.id
                                            ? "Ocultar datos"
                                            : "Ver datos del solicitante"}
                                    </button>

                                </div>


                                {expandida === solicitud.id && (

                                    <div className="solicitud-datos">

                                        <div>
                                            <span>Teléfono</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.telefono}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Correo</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.email}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Vivienda</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.tipoVivienda}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Espacio exterior</span>
                                            <strong>
                                                {solicitud.datosSolicitante
                                                    ?.tieneEspacioExterior}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Otras mascotas</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.otrasMascotas}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Personas en el hogar</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.personasEnCasa}
                                            </strong>
                                        </div>

                                        <div className="solicitud-datos-full">
                                            <span>Experiencia</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.experiencia}
                                            </strong>
                                        </div>

                                        <div className="solicitud-datos-full">
                                            <span>Motivación</span>
                                            <strong>
                                                {solicitud.datosSolicitante?.motivacion}
                                            </strong>
                                        </div>

                                    </div>
                                )}


                                <div className="solicitud-review-footer">

                                    <label
                                        htmlFor={"nota-" + solicitud.id}
                                    >
                                        Observaciones
                                        <span> (obligatorio si rechazas)</span>
                                    </label>

                                    <textarea
                                        id={"nota-" + solicitud.id}
                                        rows="3"
                                        value={observaciones[solicitud.id] || ""}
                                        onChange={(evento) =>
                                            cambiarObservacion(
                                                solicitud.id,
                                                evento.target.value
                                            )
                                        }
                                        maxLength="400"
                                        placeholder="Explica tu decisión al solicitante."
                                    />

                                    <div className="solicitud-review-actions">

                                        <button
                                            type="button"
                                            className="solicitud-aprobar"
                                            disabled={
                                                procesando === solicitud.id ||
                                                solicitud.mascota?.estadoAdopcion !== "Disponible"
                                            }
                                            title={
                                                solicitud.mascota?.estadoAdopcion !== "Disponible"
                                                    ? "Ya hay otra solicitud aprobada para esta mascota"
                                                    : ""
                                            }
                                            onClick={() =>
                                                evaluar(solicitud, "Aprobada")
                                            }
                                        >
                                            {procesando === solicitud.id
                                                ? "Guardando…"
                                                : "Aprobar solicitud"}
                                        </button>

                                        <button
                                            type="button"
                                            className="solicitud-rechazar"
                                            disabled={procesando === solicitud.id}
                                            onClick={() =>
                                                evaluar(solicitud, "Rechazada")
                                            }
                                        >
                                            Rechazar
                                        </button>

                                    </div>

                                    {solicitud.mascota?.estadoAdopcion === "En proceso" && (
                                        <p className="solicitud-ayuda">
                                            Ya aprobaste a otra persona para esta mascota.
                                            Esta solicitud queda en espera: si esa adopción
                                            no se concreta, podrás aprobarla.
                                        </p>
                                    )}

                                </div>

                            </article>

                        ))}

                    </div>
                )}


                {aprobadas.length > 0 && (

                    <section className="solicitud-historial">

                        <h2>
                            Aprobadas · pendientes de concretar
                        </h2>

                        <p className="solicitud-ayuda">
                            Cuando la entrega se haya realizado, registra la
                            adopción. La mascota pasará a estado Adoptada, saldrá
                            del catálogo público y las demás solicitudes sobre
                            ella se cerrarán automáticamente.
                        </p>

                        <div className="solicitud-list">

                            {aprobadas.map((solicitud) => (

                                <article
                                    key={solicitud.id}
                                    className="solicitud-card"
                                >

                                    <div className="solicitud-card-image">

                                        <img
                                            src={
                                                solicitud.mascota &&
                                                solicitud.mascota.fotosUrls &&
                                                solicitud.mascota.fotosUrls.length > 0
                                                    ? solicitud.mascota.fotosUrls[0]
                                                    : "/imagenes/hero-mascota.png"
                                            }
                                            alt={
                                                solicitud.mascota
                                                    ? solicitud.mascota.nombre
                                                    : "Mascota"
                                            }
                                        />

                                    </div>

                                    <div className="solicitud-card-body">

                                        <div className="solicitud-card-header">

                                            <h3>
                                                {solicitud.mascota
                                                    ? solicitud.mascota.nombre
                                                    : "Mascota"}
                                            </h3>

                                            <span className="solicitud-estado solicitud-estado-aprobada">
                                                Aprobada
                                            </span>

                                        </div>

                                        <p className="solicitud-card-fecha">
                                            Adoptante: {solicitud.datosSolicitante
                                                ?.nombreCompleto}
                                            {" "}· {solicitud.datosSolicitante?.telefono}
                                        </p>

                                        <label
                                            className="solicitud-ayuda"
                                            htmlFor={"motivo-desistir-" + solicitud.id}
                                        >
                                            Si la adopción no se realiza, escribe el motivo:
                                        </label>

                                        <textarea
                                            id={"motivo-desistir-" + solicitud.id}
                                            className="solicitud-textarea"
                                            value={observaciones[solicitud.id] || ""}
                                            onChange={(evento) =>
                                                cambiarObservacion(
                                                    solicitud.id,
                                                    evento.target.value
                                                )
                                            }
                                            maxLength="400"
                                            rows="2"
                                        />

                                        <div className="solicitud-card-actions">

                                            <button
                                                type="button"
                                                className="solicitud-concretar"
                                                disabled={procesando === solicitud.id}
                                                onClick={() =>
                                                    concretar(solicitud)
                                                }
                                            >
                                                {procesando === solicitud.id
                                                    ? "Guardando…"
                                                    : "Registrar adopción concretada"}
                                            </button>

                                            <button
                                                type="button"
                                                className="solicitud-rechazar"
                                                disabled={procesando === solicitud.id}
                                                onClick={() =>
                                                    desistir(solicitud)
                                                }
                                            >
                                                La adopción no se concretó
                                            </button>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </section>
                )}


                {historial.length > 0 && (

                    <section className="solicitud-historial">

                        <h2>
                            Solicitudes cerradas
                        </h2>

                        <div className="solicitud-list">

                            {historial.map((solicitud) => (

                                <article
                                    key={solicitud.id}
                                    className="solicitud-card"
                                >

                                    <div className="solicitud-card-body">

                                        <div className="solicitud-card-header">

                                            <h3>
                                                {solicitud.datosSolicitante
                                                    ?.nombreCompleto ||
                                                    "Solicitante"}
                                            </h3>

                                            <span
                                                className={
                                                    "solicitud-estado solicitud-estado-" +
                                                    solicitud.estado.toLowerCase()
                                                }
                                            >
                                                {solicitud.estado}
                                            </span>

                                        </div>

                                        <p className="solicitud-card-fecha">
                                            {solicitud.mascota
                                                ? solicitud.mascota.nombre
                                                : "Mascota"}
                                            {" "}· {formatearFecha(
                                                solicitud.fechaSolicitud
                                            )}
                                        </p>

                                        {solicitud.observacionesAlbergue !== "" && (

                                            <div className="solicitud-observacion">

                                                <strong>
                                                    Observación registrada
                                                </strong>

                                                <p>
                                                    {solicitud.observacionesAlbergue}
                                                </p>

                                            </div>
                                        )}

                                    </div>

                                </article>

                            ))}

                        </div>

                    </section>
                )}

            </div>

        </main>
    );
}

export default SolicitudesAlbergue;
