import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
    obtenerAlertasActivas,
    alertasNuevasPara
} from "../services/alertaService";

import { marcarAlertasVistas } from "../services/userService";

import {
    obtenerNotificaciones,
    marcarComoLeida,
    marcarTodasComoLeidas
} from "../services/notificacionService";

import "../styles/notificaciones.css";

import Cargando from "../components/Cargando";

import BarraFiltros from "../components/BarraFiltros";

import Volver from "../components/Volver";

const ICONOS = {
    Solicitud: "✉",
    Adopcion: "✓",
    Verificacion: "★",
    Moderacion: "!",
    Alerta: "⚑"
};

function Notificaciones() {

    const navigate = useNavigate();

    const { usuarioFirebase, perfil } = useAuth();

    const [notificaciones, setNotificaciones] = useState([]);
    const [alertasNuevas, setAlertasNuevas] = useState([]);

    const [permiso, setPermiso] = useState(
        "Notification" in window ? Notification.permission : "no-soportado"
    );

    const [busqueda, setBusqueda] = useState("");
    const [filtroTipo, setFiltroTipo] = useState("");
    const [filtroLectura, setFiltroLectura] = useState("");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");


    // Desde cuándo una alerta comunitaria cuenta como nueva.
    const alertasDesde = perfil?.ultimaAlertaVista || perfil?.fechaRegistro;

    const cargar = useCallback(async () => {

        try {

            setCargando(true);
            setError("");

            if (!usuarioFirebase) {
                return;
            }

            setNotificaciones(
                await obtenerNotificaciones(usuarioFirebase.uid)
            );

            setAlertasNuevas(
                alertasNuevasPara(
                    await obtenerAlertasActivas(),
                    usuarioFirebase.uid,
                    alertasDesde
                )
            );

        } catch (error) {

            console.error(
                "Error al cargar las notificaciones:",
                error
            );

            setError("No se pudieron cargar las notificaciones.");

        } finally {

            setCargando(false);
        }

    }, [usuarioFirebase, alertasDesde]);


    useEffect(() => {

        cargar();

    }, [cargar]);


    function formatearFecha(fecha) {

        if (!fecha || !fecha.seconds) {
            return "";
        }

        const momento = new Date(fecha.seconds * 1000);

        return momento.toLocaleDateString("es-BO", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }) + " · " + momento.toLocaleTimeString("es-BO", {
            hour: "2-digit",
            minute: "2-digit"
        });
    }


    async function leer(notificacion) {

        // Algunas notificaciones llevan a la pantalla donde se resuelven,
        // por ejemplo el seguimiento mensual de una alerta.
        if (notificacion.leido === true) {

            if (notificacion.enlace) {
                navigate(notificacion.enlace);
            }

            return;
        }

        try {

            await marcarComoLeida(notificacion.id);

            if (notificacion.enlace) {
                navigate(notificacion.enlace);
                return;
            }

            await cargar();

        } catch (error) {

            console.error(
                "Error al marcar la notificación:",
                error
            );
        }
    }


    async function activarAvisos() {

        const respuesta = await Notification.requestPermission();

        setPermiso(respuesta);
    }


    async function descartarAlertas() {

        try {

            await marcarAlertasVistas(usuarioFirebase.uid);

            setAlertasNuevas([]);

        } catch (error) {

            console.error("Error al marcar las alertas como vistas:", error);
        }
    }


    async function leerTodas() {

        try {

            await marcarTodasComoLeidas(usuarioFirebase.uid);

            await cargar();

        } catch (error) {

            console.error(
                "Error al marcar las notificaciones:",
                error
            );
        }
    }


    if (cargando) {

        return (
            <Cargando texto="Cargando notificaciones" />
        );
    }


    const noLeidas = notificaciones.filter(
        (notificacion) => notificacion.leido !== true
    );

    const texto = busqueda.trim().toLowerCase();

    const filtradas = notificaciones.filter((notificacion) => {

        if (filtroTipo !== "" && notificacion.tipo !== filtroTipo) {
            return false;
        }

        if (filtroLectura === "nuevas" && notificacion.leido === true) {
            return false;
        }

        if (filtroLectura === "leidas" && notificacion.leido !== true) {
            return false;
        }

        if (texto === "") {
            return true;
        }

        const campos = [notificacion.titulo, notificacion.mensaje];

        return campos.some(
            (campo) => (campo || "").toLowerCase().includes(texto)
        );
    });


    return (
        <main className="notif-page">

            <div className="notif-container">

                <Volver />


                <header className="notif-header">

                    <div>

                        <span className="notif-label">
                            RED HUELLA / NOTIFICACIONES
                        </span>

                        <h1>
                            Tus notificaciones
                        </h1>

                        <p>
                            Los avisos sobre tus solicitudes, verificaciones
                            y reportes.
                        </p>

                    </div>

                    {noLeidas.length > 0 && (

                        <button
                            type="button"
                            className="notif-leer-todas"
                            onClick={leerTodas}
                        >
                            Marcar todas como leídas ({noLeidas.length})
                        </button>
                    )}

                </header>


                {permiso === "default" && (

                    <div className="notif-permiso">

                        <p>
                            Activa los avisos en este dispositivo para enterarte
                            al momento cuando alguien publique una mascota
                            perdida o encontrada.
                        </p>

                        <button
                            type="button"
                            onClick={activarAvisos}
                        >
                            Activar avisos
                        </button>

                    </div>
                )}


                {alertasNuevas.length > 0 && (

                    <section className="notif-alertas">

                        <div className="notif-alertas-cabecera">

                            <h2>
                                Alertas nuevas de la comunidad ({alertasNuevas.length})
                            </h2>

                            <button
                                type="button"
                                onClick={descartarAlertas}
                            >
                                Marcar como vistas
                            </button>

                        </div>

                        {alertasNuevas.map((alerta) => (

                            <Link
                                key={alerta.id}
                                to="/alertas"
                                className="notif-alerta"
                            >
                                <span className="notif-icono notif-icono-alerta">
                                    ⚑
                                </span>

                                <span>
                                    <strong>
                                        {alerta.tipoAlerta === "Perdida"
                                            ? "Se perdió "
                                            : "Encontraron a "}
                                        {alerta.nombreMascota || "una mascota"}
                                    </strong>
                                    {" · "}
                                    {alerta.zonaExtravio}
                                </span>

                            </Link>
                        ))}

                    </section>
                )}


                {notificaciones.length > 0 && (

                    <BarraFiltros
                        busqueda={busqueda}
                        alBuscar={setBusqueda}
                        marcador="Buscar en tus avisos"
                        campos={[
                            {
                                id: "lectura",
                                etiqueta: "Lectura",
                                valor: filtroLectura,
                                alCambiar: setFiltroLectura,
                                opciones: [
                                    { valor: "", texto: "Todas" },
                                    { valor: "nuevas", texto: "Sin leer" },
                                    { valor: "leidas", texto: "Leídas" }
                                ]
                            },
                            {
                                id: "tipo",
                                etiqueta: "Tipo",
                                valor: filtroTipo,
                                alCambiar: setFiltroTipo,
                                opciones: [
                                    { valor: "", texto: "Todos los tipos" },
                                    { valor: "Solicitud", texto: "Solicitudes" },
                                    { valor: "Adopcion", texto: "Adopciones" },
                                    { valor: "Verificacion", texto: "Verificaciones" },
                                    { valor: "Moderacion", texto: "Moderación" },
                                    { valor: "Alerta", texto: "Alertas" }
                                ]
                            }
                        ]}
                        total={notificaciones.length}
                        mostrados={filtradas.length}
                        sustantivo="avisos"
                    />
                )}


                {error !== "" && (
                    <div className="notif-error">
                        {error}
                    </div>
                )}


                {notificaciones.length === 0 && (

                    <div className="notif-empty">

                        <span className="notif-empty-number">
                            00
                        </span>

                        <strong>
                            No tienes notificaciones
                        </strong>

                        <p>
                            Aquí aparecerán los avisos cuando un refugio
                            responda tus solicitudes o cuando haya novedades
                            sobre tus publicaciones.
                        </p>

                    </div>
                )}


                {filtradas.length > 0 && (

                    <div className="notif-lista">

                        {filtradas.map((notificacion) => (

                            <article
                                key={notificacion.id}
                                className={
                                    notificacion.leido === true
                                        ? "notif-card"
                                        : "notif-card notif-card-nueva"
                                }
                                onClick={() => leer(notificacion)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(evento) => {
                                    // Se abre también con el teclado, igual que un botón.
                                    if (evento.key === "Enter" || evento.key === " ") {
                                        evento.preventDefault();
                                        leer(notificacion);
                                    }
                                }}
                            >

                                <div
                                    className={
                                        "notif-icono notif-icono-" +
                                        (notificacion.tipo || "Solicitud")
                                            .toLowerCase()
                                    }
                                >
                                    {ICONOS[notificacion.tipo] || "•"}
                                </div>

                                <div className="notif-contenido">

                                    <div className="notif-card-header">

                                        <h3>
                                            {notificacion.titulo}
                                        </h3>

                                        {notificacion.leido !== true && (
                                            <span className="notif-punto"></span>
                                        )}

                                    </div>

                                    <p>
                                        {notificacion.mensaje}
                                    </p>

                                    <span className="notif-fecha">
                                        {formatearFecha(
                                            notificacion.fechaCreacion
                                        )}
                                    </span>

                                </div>

                            </article>

                        ))}

                    </div>
                )}

            </div>

        </main>
    );
}

export default Notificaciones;
