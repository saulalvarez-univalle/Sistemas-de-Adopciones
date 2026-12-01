import { useEffect, useState, useCallback } from "react";

import { useSearchParams } from "react-router-dom";

import { obtenerPerfil } from "../../services/userService";

import { formatearFecha } from "../../utils/fechas";

import {
    obtenerTodosLosServicios,
    actualizarEstadoServicio
} from "../../services/servicioService";

import {
    CATEGORIAS_BASE,
    obtenerCategoriasServicio
} from "../../services/categoriaServicioService";

import TiposServicio from "../../components/TiposServicio";

import {
    obtenerDepartamentos,
    obtenerMunicipios
} from "../../services/territorioService";

import "../../styles/servicios.css";
import "../../styles/admin-dueno.css";

import Cargando from "../../components/Cargando";

import BarraFiltros from "../../components/BarraFiltros";

import AccionCuenta from "../../components/AccionCuenta";

import {
    suspenderResponsable,
    reactivarResponsable
} from "../../services/moderacionService";

import {
    OPCIONES_VISIBILIDAD,
    cumpleFiltroVisibilidad
} from "../../utils/estados";

import Volver from "../../components/Volver";
import VerUbicacion from "../../components/VerUbicacion";

function GestionServicios() {

    // Enlace directo desde el directorio público: ?id=ID muestra solo ese
    // establecimiento, en cualquier estado.
    const [parametros, setParametros] = useSearchParams();

    const idEnfocado = parametros.get("id") || "";

    const [servicios, setServicios] = useState([]);
    const [duenos, setDuenos] = useState({});

    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState(
        idEnfocado ? "" : "Pendiente_Verificacion"
    );

    const [filtroVisibilidad, setFiltroVisibilidad] = useState("");
    const [filtroCategoria, setFiltroCategoria] = useState("");
    const [categorias, setCategorias] = useState(CATEGORIAS_BASE);

    const [departamentos, setDepartamentos] = useState([]);
    const [municipios, setMunicipios] = useState([]);

    const [motivos, setMotivos] = useState({});

    const [cargando, setCargando] = useState(true);

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");


    const cargarDatos = useCallback(async () => {

        try {

            setCargando(true);
            setError("");

            const pendientes = await obtenerTodosLosServicios();

            // Los perfiles de los responsables, para poder suspender la
            // cuenta sin salir de esta pantalla.
            const mapa = {};

            for (const registro of pendientes) {

                if (registro.userId && !mapa[registro.userId]) {

                    try {

                        mapa[registro.userId] =
                            await obtenerPerfil(registro.userId);

                    } catch (error) {

                        console.error(
                            "No se pudo leer el perfil del responsable:",
                            error
                        );
                    }
                }
            }

            setDuenos(mapa);


            const listaDepartamentos = await obtenerDepartamentos();

            setServicios(pendientes);
            setDepartamentos(listaDepartamentos);

            // En el filtro van todos los tipos, también los desactivados,
            // porque puede haber establecimientos que todavía los usan.
            setCategorias(
                (await obtenerCategoriasServicio()).map((tipo) => tipo.nombre)
            );

            let todos = [];

            for (const departamento of listaDepartamentos) {

                todos = todos.concat(
                    await obtenerMunicipios(departamento.id)
                );
            }

            setMunicipios(todos);

        } catch (error) {

            console.error(
                "Error al cargar los establecimientos:",
                error
            );

            setError("No se pudieron cargar los establecimientos.");

        } finally {

            setCargando(false);
        }

    }, []);


    useEffect(() => {

        cargarDatos();

    }, [cargarDatos]);


    // Tras agregar o desactivar un tipo, solo se actualiza el filtro; no
    // hace falta volver a cargar toda la pantalla.
    async function recargarCategorias() {

        setCategorias(
            (await obtenerCategoriasServicio()).map((tipo) => tipo.nombre)
        );
    }


    function nombreTerritorio(lista, id) {

        for (const item of lista) {

            if (item.id === id) {
                return item.nombre;
            }
        }

        return id;
    }


    // Las cuentas creadas por authService siempre nacen con estadoCuenta
    // "Activo", pero un documento viejo podría no tener el campo: sin este
    // respaldo se vería vacío y ofrecería "Reactivar" una cuenta que nunca
    // se suspendió.
    function estadoCuentaDe(userId) {

        const perfilDueno = duenos[userId];

        if (!perfilDueno || !perfilDueno.estadoCuenta) {
            return "Activo";
        }

        return perfilDueno.estadoCuenta;
    }


    function cambiarMotivo(id, valor) {

        setMotivos({
            ...motivos,
            [id]: valor
        });

        setError("");
    }



    // Bloquear al responsable es distinto de retirar la verificación:
    // una cuenta suspendida no puede iniciar sesión ni escribir nada, y su
    // establecimiento sale del directorio y del mapa. No se borra nada
    // (RNF-08). Los errores vuelven a AccionCuenta, que los muestra.
    async function cambiarCuenta(registro, suspender, motivo) {

        setError("");
        setMensaje("");

        if (!registro.userId) {
            throw new Error("Este registro no tiene una cuenta asociada.");
        }

        if (suspender) {

            await suspenderResponsable(registro.userId, motivo);

        } else {

            await reactivarResponsable(registro.userId);
        }

        await cargarDatos();

        setMensaje(
            (suspender ? "Cuenta suspendida: " : "Cuenta reactivada: ") +
            registro.nombreComercio + ". " +
            (suspender
                ? "Su sesión se cerró y el establecimiento salió del " +
                  "directorio y del mapa."
                : "Si el establecimiento está verificado, volvió al " +
                  "directorio y al mapa.")
        );
    }

    async function decidir(servicio, estado) {

        setError("");
        setMensaje("");

        try {

            await actualizarEstadoServicio(
                servicio.id,
                estado,
                motivos[servicio.id] || ""
            );

            const estabaVerificado =
                servicio.estadoVerificacion === "Verificado";

            if (estado === "Verificado") {

                setMensaje(
                    servicio.nombreComercio +
                    " fue verificado y ya aparece en el directorio."
                );

            } else if (estabaVerificado) {

                setMensaje(
                    "Se retiró la verificación de " +
                    servicio.nombreComercio +
                    ". Dejó de aparecer en el directorio y en el mapa, " +
                    "y se le notificó el motivo."
                );

            } else {

                setMensaje(
                    "La solicitud fue rechazada con el motivo registrado."
                );
            }

            await cargarDatos();

        } catch (error) {

            console.error(
                "Error al decidir sobre el establecimiento:",
                error
            );

            setError(
                error.message ||
                "No se pudo registrar la decisión."
            );
        }
    }


    if (cargando) {

        return (
            <Cargando texto="Cargando solicitudes" />
        );
    }



    const texto = busqueda.trim().toLowerCase();

    const filtrados = servicios.filter((servicio) => {

        if (idEnfocado !== "" && servicio.id !== idEnfocado) {
            return false;
        }

        if (!cumpleFiltroVisibilidad(servicio, filtroVisibilidad)) {
            return false;
        }

        if (
            filtroEstado !== "" &&
            servicio.estadoVerificacion !== filtroEstado
        ) {
            return false;
        }

        if (
            filtroCategoria !== "" &&
            servicio.categoria !== filtroCategoria
        ) {
            return false;
        }

        if (texto === "") {
            return true;
        }

        const campos = [
            servicio.nombreComercio,
            servicio.direccion,
            servicio.telefono
        ];

        return campos.some(
            (campo) => (campo || "").toLowerCase().includes(texto)
        );
    });

    return (
        <main className="servicio-page">

            <div className="servicio-container">

                <Volver />


                <header className="servicio-header">

                    <div>

                        <span className="servicio-label">
                            RED HUELLA · ADMINISTRACIÓN
                        </span>

                        <h1>
                            Gestión de establecimientos
                        </h1>

                        <p>
                            Revisa los datos de cada veterinaria, tienda o
                            peluquería antes de publicarla, y administra las
                            ya verificadas: puedes retirarles la verificación
                            o suspender la cuenta de su responsable.
                        </p>

                    </div>

                    <div className="servicio-counter">

                        <strong>
                            {servicios.length}
                        </strong>

                        <span>
                            registrados
                        </span>

                    </div>

                </header>


                {idEnfocado === "" && (
                    <TiposServicio alCambiar={recargarCategorias} />
                )}


                {idEnfocado !== "" && (

                    <div className="admin-enfoque">

                        <span>
                            Mostrando el establecimiento que abriste desde
                            el directorio público.
                        </span>

                        <button
                            type="button"
                            onClick={() => {
                                setParametros({});
                                setFiltroEstado("");
                            }}
                        >
                            Ver todos los establecimientos
                        </button>

                    </div>
                )}

                <BarraFiltros
                    busqueda={busqueda}
                    alBuscar={setBusqueda}
                    marcador="Buscar por nombre, dirección o teléfono"
                    campos={[
                        {
                            id: "estado",
                            etiqueta: "Verificación",
                            valor: filtroEstado,
                            alCambiar: setFiltroEstado,
                            opciones: [
                                { valor: "", texto: "Todos los estados" },
                                { valor: "Pendiente_Verificacion", texto: "Pendientes" },
                                { valor: "Verificado", texto: "Verificados" },
                                { valor: "Rechazado", texto: "Rechazados" }
                            ]
                        },
                        {
                            id: "visibilidad",
                            etiqueta: "Visibilidad",
                            valor: filtroVisibilidad,
                            alCambiar: setFiltroVisibilidad,
                            opciones: OPCIONES_VISIBILIDAD
                        },
                        {
                            id: "categoria",
                            etiqueta: "Categoría",
                            valor: filtroCategoria,
                            alCambiar: setFiltroCategoria,
                            opciones: [
                                { valor: "", texto: "Todas las categorías" },
                                ...categorias.map((categoria) => ({
                                    valor: categoria,
                                    texto: categoria
                                }))
                            ]
                        }
                    ]}
                    total={servicios.length}
                    mostrados={filtrados.length}
                    sustantivo="establecimientos"
                />


                {mensaje !== "" && (
                    <div className="servicio-success">
                        {mensaje}
                    </div>
                )}

                {error !== "" && (
                    <div className="servicio-error">
                        {error}
                    </div>
                )}


                {filtrados.length === 0 && (

                    <div className="servicio-empty">

                        <span className="servicio-empty-number">
                            00
                        </span>

                        <strong>
                            Nada que mostrar
                        </strong>

                        <p>
                            {servicios.length === 0
                                ? "Todavía no hay establecimientos registrados en la plataforma."
                                : "Ningún establecimiento coincide con los filtros aplicados."}
                        </p>

                    </div>
                )}


                {filtrados.map((servicio) => (

                    <article
                        key={servicio.id}
                        className="servicio-review"
                    >

                        <div className="servicio-review-header">

                            <div>

                                <span className="servicio-categoria">
                                    {servicio.categoria}
                                </span>

                                <h2>
                                    {servicio.nombreComercio}
                                </h2>

                            </div>

                            <span className="servicio-estado-chip">
                                {servicio.estadoVerificacion === "Verificado"
                                    ? "Verificado"
                                    : servicio.estadoVerificacion === "Rechazado"
                                        ? "Rechazado"
                                        : "Pendiente"}
                            </span>

                        </div>

                        <p className="servicio-review-descripcion">
                            {servicio.descripcion}
                        </p>

                        <div className="servicio-datos">

                            <div>
                                <span>Servicios</span>
                                <strong>
                                    {(servicio.serviciosOfrecidos || []).join(" · ")}
                                </strong>
                            </div>

                            <div>
                                <span>Teléfono</span>
                                <strong>
                                    {servicio.telefono}
                                    {servicio.telefonoEmergencias
                                        ? " · emergencias " + servicio.telefonoEmergencias
                                        : ""}
                                </strong>
                            </div>

                            <div>
                                <span>Horarios</span>
                                <strong>
                                    {servicio.horarioAtencion}
                                </strong>
                            </div>

                            <div>
                                <span>Ubicación</span>
                                <strong>
                                    {nombreTerritorio(municipios, servicio.municipioId)},
                                    {" "}
                                    {nombreTerritorio(departamentos, servicio.departamentoId)}
                                </strong>
                            </div>

                            <div className="servicio-datos-full">
                                <span>Dirección</span>
                                <strong>
                                    {servicio.direccion}
                                </strong>
                            </div>

                        </div>

                        {servicio.latitud && servicio.longitud && (

                            <VerUbicacion
                                latitud={servicio.latitud}
                                longitud={servicio.longitud}
                                titulo={servicio.nombreComercio}
                                direccion={servicio.direccion}
                                className="servicio-mapa-link"
                            />
                        )}


                        <section className="admin-ficha">

                            <h3>
                                Datos del registro
                            </h3>

                            <div className="admin-ficha-datos">

                                <div>
                                    <span>Fecha de solicitud</span>
                                    <strong>
                                        {formatearFecha(servicio.fechaSolicitud)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Estado de verificación</span>
                                    <strong>
                                        {servicio.estadoVerificacion ===
                                            "Pendiente_Verificacion"
                                            ? "Pendiente de revisar"
                                            : servicio.estadoVerificacion}
                                    </strong>
                                </div>

                                <div>
                                    <span>Visible en público</span>
                                    <strong>
                                        {servicio.estadoVerificacion === "Verificado" &&
                                            servicio.activo !== false
                                            ? "Sí"
                                            : "No"}
                                    </strong>
                                </div>

                                <div className="admin-ficha-ancho">
                                    <span>Identificador interno</span>
                                    <strong className="admin-ficha-id">
                                        {servicio.id}
                                    </strong>
                                </div>

                                {servicio.motivoRechazo && (

                                    <div className="admin-ficha-ancho">
                                        <span>Último motivo registrado</span>
                                        <strong>
                                            {servicio.motivoRechazo}
                                        </strong>
                                    </div>
                                )}

                            </div>

                        </section>


                        {duenos[servicio.userId] ? (

                            <div className="admin-dueno">

                                <div>
                                    <span>Responsable</span>
                                    <strong>
                                        {duenos[servicio.userId].nombreCompleto}
                                    </strong>
                                </div>

                                <div>
                                    <span>Correo</span>
                                    <strong>
                                        <a
                                            href={
                                                "mailto:" +
                                                duenos[servicio.userId].email
                                            }
                                        >
                                            {duenos[servicio.userId].email}
                                        </a>
                                    </strong>
                                </div>

                                <div>
                                    <span>Teléfono</span>
                                    <strong>
                                        {duenos[servicio.userId].telefono ||
                                            "Sin registrar"}
                                    </strong>
                                </div>

                                <div>
                                    <span>Miembro desde</span>
                                    <strong>
                                        {formatearFecha(
                                            duenos[servicio.userId].fechaRegistro
                                        )}
                                    </strong>
                                </div>

                                <AccionCuenta
                                    idCampo={servicio.id}
                                    registro={servicio}
                                    estadoCuenta={estadoCuentaDe(servicio.userId)}
                                    motivoSuspension={duenos[servicio.userId].motivoSuspension}
                                    fechaSuspension={duenos[servicio.userId].fechaSuspension}
                                    sustantivo="establecimiento"
                                    efectoSuspension={
                                        "La persona responsable no podrá iniciar " +
                                        "sesión y, si está conectada, su sesión se " +
                                        "cerrará. El establecimiento saldrá del " +
                                        "directorio y del mapa de servicios."
                                    }
                                    alSuspender={(motivo) =>
                                        cambiarCuenta(servicio, true, motivo)
                                    }
                                    alReactivar={() =>
                                        cambiarCuenta(servicio, false)
                                    }
                                />

                            </div>

                        ) : (

                            <div className="admin-dueno admin-dueno-huerfano">

                                <div>
                                    <span>Responsable</span>
                                    <strong>
                                        No se pudo leer la cuenta asociada a
                                        este establecimiento.
                                    </strong>
                                </div>

                            </div>
                        )}

                        <div className="servicio-review-footer">

                            <label htmlFor={"motivo-" + servicio.id}>
                                {servicio.estadoVerificacion === "Verificado"
                                    ? "Motivo para retirar la verificación"
                                    : "Motivo del rechazo"}
                                <span> (obligatorio, se le envía al establecimiento)</span>
                            </label>

                            <textarea
                                id={"motivo-" + servicio.id}
                                rows="3"
                                value={motivos[servicio.id] || ""}
                                onChange={(evento) =>
                                    cambiarMotivo(
                                        servicio.id,
                                        evento.target.value
                                    )
                                }
                                maxLength="400"
                                placeholder="Indica qué información falta o debe corregirse."
                            />

                            <div className="servicio-review-actions">

                                {servicio.estadoVerificacion !== "Verificado" && (

                                    <button
                                        type="button"
                                        className="servicio-aprobar"
                                        onClick={() =>
                                            decidir(servicio, "Verificado")
                                        }
                                    >
                                        ✓ Verificar establecimiento
                                    </button>
                                )}

                                {servicio.estadoVerificacion === "Verificado" ? (

                                    <button
                                        type="button"
                                        className="servicio-rechazar"
                                        onClick={() =>
                                            decidir(servicio, "Rechazado")
                                        }
                                    >
                                        Retirar verificación
                                    </button>

                                ) : (

                                    <button
                                        type="button"
                                        className="servicio-rechazar"
                                        onClick={() =>
                                            decidir(servicio, "Rechazado")
                                        }
                                    >
                                        Rechazar solicitud
                                    </button>
                                )}

                            </div>

                            <p className="servicio-nota">
                                Solo un administrador puede verificar un
                                establecimiento.
                            </p>

                        </div>

                    </article>

                ))}

            </div>

        </main>
    );
}

export default GestionServicios;
