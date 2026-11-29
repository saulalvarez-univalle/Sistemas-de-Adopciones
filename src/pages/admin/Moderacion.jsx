import { useEffect, useState, useCallback } from "react";

import {
    obtenerDenunciasPendientes,
    obtenerDenunciasResueltas,
    resolverDenuncia
} from "../../services/denunciaService";

import { obtenerPerfil } from "../../services/userService";

import {
    suspenderResponsable,
    reactivarResponsable
} from "../../services/moderacionService";

import AccionCuenta from "../../components/AccionCuenta";

import "../../styles/notificaciones.css";

import Cargando from "../../components/Cargando";

import BarraFiltros from "../../components/BarraFiltros";

import Volver from "../../components/Volver";

import { nombreTipoContenido } from "../../utils/estados";

function Moderacion() {

    const [pendientes, setPendientes] = useState([]);

    const [busqueda, setBusqueda] = useState("");
    const [filtroTipo, setFiltroTipo] = useState("");
    const [resueltas, setResueltas] = useState([]);

    const [autores, setAutores] = useState({});

    const [resoluciones, setResoluciones] = useState({});

    const [cargando, setCargando] = useState(true);

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");


    const cargar = useCallback(async () => {

        try {

            setCargando(true);
            setError("");

            const listaPendientes = await obtenerDenunciasPendientes();

            setPendientes(listaPendientes);
            setResueltas(await obtenerDenunciasResueltas());

            const mapa = {};

            for (const denuncia of listaPendientes) {

                if (
                    denuncia.contenidoUserId &&
                    !mapa[denuncia.contenidoUserId]
                ) {

                    try {

                        mapa[denuncia.contenidoUserId] =
                            await obtenerPerfil(denuncia.contenidoUserId);

                    } catch (error) {

                        console.error(
                            "No se pudo leer el perfil del autor:",
                            error
                        );
                    }
                }
            }

            setAutores(mapa);

        } catch (error) {

            console.error(
                "Error al cargar la moderación:",
                error
            );

            setError("No se pudieron cargar las denuncias.");

        } finally {

            setCargando(false);
        }

    }, []);


    useEffect(() => {

        cargar();

    }, [cargar]);


    function cambiarResolucion(id, valor) {

        setResoluciones({
            ...resoluciones,
            [id]: valor
        });

        setError("");
    }


    function formatearFecha(fecha) {

        if (!fecha || !fecha.seconds) {
            return "Sin fecha";
        }

        return new Date(fecha.seconds * 1000).toLocaleDateString(
            "es-BO",
            { day: "2-digit", month: "long", year: "numeric" }
        );
    }


    async function decidir(denuncia, estado) {

        setError("");
        setMensaje("");

        try {

            await resolverDenuncia(
                denuncia.id,
                estado,
                resoluciones[denuncia.id] || ""
            );

            setMensaje(
                estado === "Resuelta"
                    ? "Denuncia marcada como atendida. Se notificó a quien la reportó."
                    : "Denuncia desestimada. Se notificó a quien la reportó."
            );

            await cargar();

        } catch (error) {

            console.error(
                "Error al resolver la denuncia:",
                error
            );

            setError(
                error.message ||
                "No se pudo registrar la decisión."
            );
        }
    }


    // Misma medida que en Gestión de refugios y de establecimientos: se
    // suspende la cuenta y se oculta todo lo que tiene publicado. Antes,
    // desde aquí solo cambiaba estadoCuenta y el refugio denunciado seguía
    // visible. Los errores vuelven a AccionCuenta, que los muestra.
    async function cambiarEstadoCuenta(denuncia, suspender, motivo) {

        setError("");
        setMensaje("");

        if (!denuncia.contenidoUserId) {
            throw new Error(
                "Esta denuncia no tiene registrado el autor del contenido."
            );
        }

        if (suspender) {
            await suspenderResponsable(denuncia.contenidoUserId, motivo);
        } else {
            await reactivarResponsable(denuncia.contenidoUserId);
        }

        await cargar();

        setMensaje(
            suspender
                ? "Cuenta suspendida. Su sesión se cerró y lo que tenía " +
                  "publicado dejó de verse en público. Recuerda registrar " +
                  "la resolución de la denuncia."
                : "Cuenta reactivada."
        );
    }


    if (cargando) {

        return (
            <Cargando texto="Cargando la bandeja de moderación" />
        );
    }



    const texto = busqueda.trim().toLowerCase();

    function coincide(denuncia) {

        if (
            filtroTipo !== "" &&
            denuncia.tipoContenido !== filtroTipo
        ) {
            return false;
        }

        if (texto === "") {
            return true;
        }

        const campos = [
            denuncia.contenidoTitulo,
            denuncia.motivo,
            denuncia.observaciones
        ];

        return campos.some(
            (campo) => (campo || "").toLowerCase().includes(texto)
        );
    }

    const pendientesVisibles = pendientes.filter(coincide);
    const resueltasVisibles = resueltas.filter(coincide);

    return (
        <main className="notif-page">

            <div className="notif-container notif-container-ancho">

                <Volver />


                <header className="notif-header">

                    <div>

                        <span className="notif-label">
                            RED HUELLA · ADMINISTRACIÓN
                        </span>

                        <h1>
                            Moderación de contenido
                        </h1>

                        <p>
                            Revisa los reportes de la comunidad. Cada decisión
                            exige registrar su fundamento, y quien reportó
                            recibe la respuesta.
                        </p>

                    </div>

                    <div className="notif-counter">

                        <strong>
                            {pendientes.length}
                        </strong>

                        <span>
                            pendientes
                        </span>

                    </div>

                </header>


                <BarraFiltros
                    busqueda={busqueda}
                    alBuscar={setBusqueda}
                    marcador="Buscar por contenido, motivo o descripción"
                    campos={[
                        {
                            id: "tipo",
                            etiqueta: "Tipo de contenido",
                            valor: filtroTipo,
                            alCambiar: setFiltroTipo,
                            opciones: [
                                { valor: "", texto: "Todo el contenido" },
                                { valor: "Mascota", texto: "Mascotas" },
                                { valor: "Albergue", texto: "Refugios" },
                                { valor: "Servicio", texto: "Establecimientos" },
                                { valor: "Alerta", texto: "Alertas" }
                            ]
                        }
                    ]}
                    total={pendientes.length + resueltas.length}
                    mostrados={pendientesVisibles.length + resueltasVisibles.length}
                    sustantivo="reportes"
                />


                {mensaje !== "" && (
                    <div className="notif-success">
                        {mensaje}
                    </div>
                )}

                {error !== "" && (
                    <div className="notif-error">
                        {error}
                    </div>
                )}


                {pendientesVisibles.length === 0 && (

                    <div className="notif-empty">

                        <span className="notif-empty-number">
                            00
                        </span>

                        <strong>
                            No hay reportes pendientes
                        </strong>

                        <p>
                            Cuando alguien reporte una publicación, aparecerá
                            aquí para su revisión.
                        </p>

                    </div>
                )}


                {pendientesVisibles.map((denuncia) => (

                    <article
                        key={denuncia.id}
                        className="moderacion-card"
                    >

                        <div className="moderacion-header">

                            <div>

                                <span className="moderacion-tipo">
                                    {nombreTipoContenido(denuncia.tipoContenido)}
                                </span>

                                <h2>
                                    {denuncia.contenidoTitulo ||
                                        "Contenido reportado"}
                                </h2>

                            </div>

                            <span className="moderacion-fecha">
                                {formatearFecha(denuncia.fechaDenuncia)}
                            </span>

                        </div>

                        <div className="moderacion-motivo">

                            <strong>
                                {denuncia.motivo}
                            </strong>

                            <p>
                                {denuncia.observaciones}
                            </p>

                        </div>

                        {denuncia.contenidoUserId &&
                            autores[denuncia.contenidoUserId] && (

                            <div className="moderacion-autor">

                                <div>
                                    <span>Autor del contenido</span>
                                    <strong>
                                        {autores[denuncia.contenidoUserId]
                                            .nombreCompleto}
                                        {" · "}
                                        {autores[denuncia.contenidoUserId].rol === "Albergue/Refugio" ? "Refugio" : autores[denuncia.contenidoUserId].rol}
                                    </strong>
                                </div>

                                <AccionCuenta
                                    idCampo={denuncia.id}
                                    estadoCuenta={
                                        autores[denuncia.contenidoUserId]
                                            .estadoCuenta || "Activo"
                                    }
                                    motivoSuspension={
                                        autores[denuncia.contenidoUserId]
                                            .motivoSuspension
                                    }
                                    fechaSuspension={
                                        autores[denuncia.contenidoUserId]
                                            .fechaSuspension
                                    }
                                    sustantivo="registro"
                                    efectoSuspension={
                                        "La persona no podrá iniciar sesión y, si " +
                                        "está conectada, su sesión se cerrará. Su " +
                                        "refugio, establecimiento o alertas dejarán " +
                                        "de verse en público."
                                    }
                                    alSuspender={(motivo) =>
                                        cambiarEstadoCuenta(denuncia, true, motivo)
                                    }
                                    alReactivar={() =>
                                        cambiarEstadoCuenta(denuncia, false)
                                    }
                                />

                            </div>
                        )}

                        <div className="moderacion-footer">

                            <label htmlFor={"resolucion-" + denuncia.id}>
                                Resolución
                                <span> (obligatoria, se envía a quien reportó)</span>
                            </label>

                            <textarea
                                id={"resolucion-" + denuncia.id}
                                rows="3"
                                value={resoluciones[denuncia.id] || ""}
                                onChange={(evento) =>
                                    cambiarResolucion(
                                        denuncia.id,
                                        evento.target.value
                                    )
                                }
                                maxLength="400"
                                placeholder="Explica qué se verificó y qué medida se tomó."
                            />

                            <div className="moderacion-actions">

                                <button
                                    type="button"
                                    className="moderacion-resolver"
                                    onClick={() =>
                                        decidir(denuncia, "Resuelta")
                                    }
                                >
                                    Marcar como atendida
                                </button>

                                <button
                                    type="button"
                                    className="moderacion-desestimar"
                                    onClick={() =>
                                        decidir(denuncia, "Desestimada")
                                    }
                                >
                                    Desestimar
                                </button>

                            </div>

                        </div>

                    </article>

                ))}


                {resueltasVisibles.length > 0 && (

                    <section className="moderacion-historial">

                        <h2>
                            Reportes ya revisados
                        </h2>

                        {resueltasVisibles.map((denuncia) => (

                            <article
                                key={denuncia.id}
                                className="moderacion-card moderacion-card-cerrada"
                            >

                                <div className="moderacion-header">

                                    <div>

                                        <span className="moderacion-tipo">
                                            {nombreTipoContenido(denuncia.tipoContenido)}
                                        </span>

                                        <h2>
                                            {denuncia.contenidoTitulo ||
                                                "Contenido reportado"}
                                        </h2>

                                    </div>

                                    <span
                                        className={
                                            denuncia.estadoDenuncia === "Resuelta"
                                                ? "moderacion-estado moderacion-estado-resuelta"
                                                : "moderacion-estado moderacion-estado-desestimada"
                                        }
                                    >
                                        {denuncia.estadoDenuncia}
                                    </span>

                                </div>

                                <div className="moderacion-motivo">

                                    <strong>
                                        {denuncia.motivo}
                                    </strong>

                                    <p>
                                        {denuncia.resolucion}
                                    </p>

                                </div>

                            </article>

                        ))}

                    </section>
                )}

            </div>

        </main>
    );
}

export default Moderacion;
