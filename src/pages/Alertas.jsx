import { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
    publicarAlerta,
    obtenerAlertasActivas,
    obtenerAlertasPorUsuario,
    marcarComoResuelta,
    confirmarQueSigueActiva,
    necesitaConfirmacion,
    avisarAlAutor,
    filtrarAlertas,
    TIPOS_ALERTA
} from "../services/alertaService";

import { marcarAlertasVistas } from "../services/userService";

import { obtenerEspeciesActivas } from "../services/especieService";

import {
    obtenerDepartamentos,
    obtenerMunicipios
} from "../services/territorioService";

import { validarUrlImagen } from "../utils/imagenes";

import {
    subirImagen,
    subidaDisponible
} from "../services/imagenService";

import BotonDenunciar from "../components/BotonDenunciar";

import "../styles/alertas.css";
import "../styles/notificaciones.css";
import "../styles/cargando.css";

const FORMULARIO_VACIO = {
    tipoAlerta: "",
    nombreMascota: "",
    especieId: "",
    descripcion: "",
    departamentoId: "",
    municipioId: "",
    zonaExtravio: "",
    fechaSuceso: "",
    telefonoContacto: "",
    fotoUrl: ""
};

// Qué puede contarle alguien al autor de la alerta, según el caso.
const MOTIVOS_AVISO = {
    Perdida: [
        "Vi a esta mascota",
        "La tengo conmigo"
    ],
    Encontrada: [
        "Creo que es mi mascota",
        "Conozco a su familia"
    ]
};

function Alertas() {

    const navigate = useNavigate();

    const location = useLocation();

    const { usuarioFirebase, perfil } = useAuth();

    const [alertas, setAlertas] = useState([]);
    const [filtradas, setFiltradas] = useState([]);

    const [especies, setEspecies] = useState([]);
    const [departamentos, setDepartamentos] = useState([]);
    const [municipios, setMunicipios] = useState([]);

    const [texto, setTexto] = useState("");
    const [tipoAlerta, setTipoAlerta] = useState("");
    const [especieId, setEspecieId] = useState("");
    const [departamentoId, setDepartamentoId] = useState("");
    const [municipioId, setMunicipioId] = useState("");

    const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
    const [municipiosFormulario, setMunicipiosFormulario] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);

    const [error, setError] = useState("");

    const [subiendoFoto, setSubiendoFoto] = useState(false);
    const [mensaje, setMensaje] = useState("");

    const [misAlertas, setMisAlertas] = useState([]);

    // Formulario para avisar al autor: una alerta a la vez.
    const [avisoAbierto, setAvisoAbierto] = useState("");
    const [avisoMotivo, setAvisoMotivo] = useState("");
    const [avisoTexto, setAvisoTexto] = useState("");
    const [enviandoAviso, setEnviandoAviso] = useState(false);
    const [avisoEnviado, setAvisoEnviado] = useState("");

    const uid = usuarioFirebase?.uid || null;


    const cargarDatos = useCallback(async () => {

        try {

            setCargando(true);
            setError("");

            setAlertas(await obtenerAlertasActivas());
            setEspecies(await obtenerEspeciesActivas());
            setDepartamentos(await obtenerDepartamentos());

            if (uid) {

                const propias = await obtenerAlertasPorUsuario(uid);

                setMisAlertas(
                    propias.filter(
                        (alerta) =>
                            alerta.estadoAlerta === "Activa" &&
                            alerta.activo !== false
                    )
                );

            } else {

                setMisAlertas([]);
            }

        } catch (error) {

            console.error(
                "Error al cargar las alertas:",
                error
            );

            setError("No fue posible cargar las alertas.");

        } finally {

            setCargando(false);
        }

    }, [uid]);


    useEffect(() => {

        cargarDatos();

    }, [cargarDatos]);


    // Entrar al muro cuenta como haber visto las alertas nuevas.
    useEffect(() => {

        if (!uid || !perfil) {
            return;
        }

        marcarAlertasVistas(uid).catch((error) =>
            console.error("Error al marcar las alertas como vistas:", error)
        );

    // Solo una vez por visita; el perfil cambia al guardar la marca.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [uid, Boolean(perfil)]);


    // "Ver alerta" en el aviso de una alerta nueva trae ?alerta=ID. Si el
    // muro ya estaba abierto, se vuelve a cargar para que aparezca y se
    // lleva la vista hasta ella.
    const alertaDestacada =
        new URLSearchParams(location.search).get("alerta") || "";

    const primeraCarga = useRef(true);

    useEffect(() => {

        if (primeraCarga.current) {
            primeraCarga.current = false;
            return;
        }

        if (alertaDestacada) {
            cargarDatos();
        }

    }, [alertaDestacada, cargarDatos]);


    useEffect(() => {

        if (cargando || !alertaDestacada) {
            return;
        }

        document
            .getElementById("alerta-" + alertaDestacada)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });

    }, [cargando, alertaDestacada, alertas]);


    // La notificación de seguimiento lleva directo a "Mis alertas".
    useEffect(() => {

        if (cargando || !location.search.includes("mias=1")) {
            return;
        }

        document
            .getElementById("mis-alertas")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });

    }, [cargando, location.search]);


    useEffect(() => {

        async function cargarMunicipios() {

            if (!departamentoId) {

                setMunicipios([]);

                return;
            }

            setMunicipios(await obtenerMunicipios(departamentoId));
        }

        cargarMunicipios();

    }, [departamentoId]);


    useEffect(() => {

        setFiltradas(
            filtrarAlertas(alertas, {
                texto,
                tipoAlerta,
                especieId,
                departamentoId,
                municipioId
            })
        );

    }, [alertas, texto, tipoAlerta, especieId, departamentoId, municipioId]);


    function cambiarCampo(campo, valor) {

        setFormulario({
            ...formulario,
            [campo]: valor
        });

        setError("");
        setMensaje("");
    }


    async function subirFotoAlerta(evento) {

        const archivo = evento.target.files[0];

        evento.target.value = "";

        if (!archivo) {
            return;
        }

        setError("");
        setSubiendoFoto(true);

        try {

            cambiarCampo("fotoUrl", await subirImagen(archivo));

        } catch (error) {

            console.error(
                "Error al subir la fotografía:",
                error
            );

            setError(
                error.message ||
                "No se pudo subir la fotografía."
            );

        } finally {

            setSubiendoFoto(false);
        }
    }


    async function cambiarDepartamentoFormulario(evento) {

        const nuevo = evento.target.value;

        setFormulario({
            ...formulario,
            departamentoId: nuevo,
            municipioId: ""
        });

        setMunicipiosFormulario(
            nuevo ? await obtenerMunicipios(nuevo) : []
        );
    }


    function abrirFormulario() {

        if (!usuarioFirebase) {

            navigate("/login", {
                state: {
                    volverA: window.location.pathname + window.location.search,
                    mensaje: "Inicia sesión para publicar una alerta."
                }
            });

            return;
        }

        setFormulario({
            ...FORMULARIO_VACIO,
            telefonoContacto: perfil?.telefono || ""
        });

        setMunicipiosFormulario([]);
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }


    function validarFormulario() {

        if (formulario.tipoAlerta === "") {
            return "Indica si perdiste una mascota o encontraste una.";
        }

        if (formulario.especieId === "") {
            return "Selecciona la especie.";
        }

        if (formulario.descripcion.trim().length < 20) {
            return "La descripción debe tener al menos 20 caracteres.";
        }

        if (formulario.descripcion.trim().length > 600) {
            return "La descripción no puede superar los 600 caracteres.";
        }

        if (!formulario.departamentoId) {
            return "Selecciona el departamento.";
        }

        if (!formulario.municipioId) {
            return "Selecciona el municipio.";
        }

        if (formulario.zonaExtravio.trim().length < 5) {
            return "Indica la zona donde ocurrió.";
        }

        if (formulario.fechaSuceso === "") {
            return "Indica la fecha en que ocurrió.";
        }

        if (!/^[567]\d{7}$/.test(formulario.telefonoContacto.trim())) {
            return "El teléfono debe tener 8 dígitos y comenzar con 5, 6 o 7.";
        }

        const errorFoto = validarUrlImagen(formulario.fotoUrl);

        if (errorFoto !== "") {
            return errorFoto;
        }

        return "";
    }


    async function manejarPublicar(evento) {

        evento.preventDefault();

        if (guardando) {
            return;
        }

        setError("");
        setMensaje("");

        const errorFormulario = validarFormulario();

        if (errorFormulario !== "") {

            setError(errorFormulario);

            return;
        }

        try {

            setGuardando(true);

            await publicarAlerta({
                userId: usuarioFirebase.uid,
                tipoAlerta: formulario.tipoAlerta,
                nombreMascota: formulario.nombreMascota.trim(),
                especieId: formulario.especieId,
                descripcion: formulario.descripcion.trim(),
                departamentoId: formulario.departamentoId,
                municipioId: formulario.municipioId,
                zonaExtravio: formulario.zonaExtravio.trim(),
                fechaSuceso: formulario.fechaSuceso,
                telefonoContacto: formulario.telefonoContacto.trim(),
                fotoUrl: formulario.fotoUrl.trim()
            });

            setMensaje("Tu alerta se publicó correctamente.");

            setMostrarFormulario(false);
            setFormulario(FORMULARIO_VACIO);

            await cargarDatos();

        } catch (error) {

            console.error(
                "Error al publicar la alerta:",
                error
            );

            setError(
                error.message ||
                "No se pudo publicar la alerta."
            );

        } finally {

            setGuardando(false);
        }
    }


    async function resolver(alerta) {

        const confirmado = window.confirm(
            "¿Cerrar la alerta de " +
            (alerta.nombreMascota || "esta mascota") +
            "? Dejará de verse en el muro."
        );

        if (!confirmado) {
            return;
        }

        setError("");
        setMensaje("");

        try {

            await marcarComoResuelta(alerta.id);

            setMensaje(
                "Alerta cerrada. Nos alegra que se haya resuelto."
            );

            await cargarDatos();

        } catch (error) {

            console.error(
                "Error al cerrar la alerta:",
                error
            );

            setError("No se pudo cerrar la alerta.");
        }
    }


    async function seguirBuscando(alerta) {

        setError("");
        setMensaje("");

        try {

            await confirmarQueSigueActiva(alerta.id);

            setMensaje(
                "Listo, la alerta de " +
                (alerta.nombreMascota || "tu mascota") +
                " sigue publicada. Te volveremos a preguntar en un mes."
            );

            await cargarDatos();

        } catch (error) {

            console.error("Error al confirmar la alerta:", error);

            setError("No se pudo confirmar la alerta.");
        }
    }


    function abrirAviso(alerta) {

        if (!usuarioFirebase) {

            navigate("/login", {
                state: {
                    volverA: "/alertas",
                    mensaje: "Inicia sesión para avisar a quien publicó la alerta."
                }
            });

            return;
        }

        setAvisoAbierto(alerta.id);
        setAvisoMotivo(MOTIVOS_AVISO[alerta.tipoAlerta]?.[0] || "");
        setAvisoTexto("");
        setError("");
        setMensaje("");
    }


    async function enviarAviso(evento, alerta) {

        evento.preventDefault();

        if (enviandoAviso) {
            return;
        }

        if (avisoTexto.trim().length < 10) {

            setError("Cuéntale con al menos 10 caracteres dónde o cuándo la viste.");

            return;
        }

        try {

            setEnviandoAviso(true);
            setError("");

            await avisarAlAutor(
                alerta,
                perfil || {},
                avisoMotivo,
                avisoTexto.trim()
            );

            setAvisoAbierto("");
            setAvisoEnviado(alerta.id);

            setMensaje(
                "Le avisamos a quien publicó la alerta. Le llegará con tu " +
                "nombre y tu teléfono para que pueda contactarte."
            );

        } catch (error) {

            console.error("Error al enviar el aviso:", error);

            setError("No se pudo enviar el aviso.");

        } finally {

            setEnviandoAviso(false);
        }
    }


    function nombreEspecie(id) {

        for (const especie of especies) {

            if (especie.id === id) {
                return especie.nombre;
            }
        }

        return "Mascota";
    }


    function formatearFecha(valor) {

        if (!valor) {
            return "";
        }

        const partes = valor.split("-");

        if (partes.length !== 3) {
            return valor;
        }

        return partes[2] + "/" + partes[1] + "/" + partes[0];
    }


    function limpiarFiltros() {

        setTexto("");
        setTipoAlerta("");
        setEspecieId("");
        setDepartamentoId("");
        setMunicipioId("");
    }


    return (
        <main className="alertas-page">

            <section className="alertas-hero">

                <span className="alertas-label">
                    RED HUELLA / COMUNIDAD
                </span>

                <h1>
                    Mascotas perdidas
                    <span> y encontradas.</span>
                </h1>

                <p>
                    Un muro comunitario para ayudar a que los animales
                    extraviados vuelvan a casa. Publica tu caso o revisa si
                    alguien encontró al tuyo.
                </p>

                <button
                    type="button"
                    className="alertas-publicar"
                    onClick={abrirFormulario}
                >
                    + Publicar una alerta
                </button>

            </section>


            <section className="alertas-content">

                {mensaje !== "" && (
                    <div className="alertas-success">
                        {mensaje}
                    </div>
                )}

                {error !== "" && !mostrarFormulario && (
                    <div className="alertas-error">
                        {error}
                    </div>
                )}


                {mostrarFormulario && (

                    <form
                        className="alertas-form"
                        onSubmit={manejarPublicar}
                    >

                        <h2>
                            Publicar una alerta
                        </h2>

                        <div className="alertas-grid">

                            <div className="alertas-field">

                                <label htmlFor="tipo">
                                    ¿Qué ocurrió?
                                </label>

                                <select
                                    id="tipo"
                                    value={formulario.tipoAlerta}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "tipoAlerta",
                                            evento.target.value
                                        )
                                    }
                                >
                                    <option value="">
                                        Selecciona una opción
                                    </option>

                                    <option value="Perdida">
                                        Perdí a mi mascota
                                    </option>

                                    <option value="Encontrada">
                                        Encontré una mascota
                                    </option>
                                </select>

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="especie">
                                    Especie
                                </label>

                                <select
                                    id="especie"
                                    value={formulario.especieId}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "especieId",
                                            evento.target.value
                                        )
                                    }
                                >
                                    <option value="">
                                        Selecciona una opción
                                    </option>

                                    {especies.map((especie) => (

                                        <option
                                            key={especie.id}
                                            value={especie.id}
                                        >
                                            {especie.nombre}
                                        </option>

                                    ))}
                                </select>

                            </div>


                            <div className="alertas-field alertas-field-full">

                                <label htmlFor="nombre-mascota">
                                    Nombre de la mascota <span>(si lo sabes)</span>
                                </label>

                                <input
                                    id="nombre-mascota"
                                    type="text"
                                    value={formulario.nombreMascota}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "nombreMascota",
                                            evento.target.value
                                        )
                                    }
                                    maxLength="50"
                                    placeholder="Ej. Lucas"
                                />

                            </div>


                            <div className="alertas-field alertas-field-full">

                                <label htmlFor="descripcion-alerta">
                                    Descripción
                                </label>

                                <textarea
                                    id="descripcion-alerta"
                                    rows="4"
                                    value={formulario.descripcion}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "descripcion",
                                            evento.target.value
                                        )
                                    }
                                    maxLength="600"
                                    placeholder="Describe su color, tamaño, collar, señas particulares y cualquier detalle que ayude a identificarla."
                                />

                                <small>
                                    Entre 20 y 600 caracteres.
                                </small>

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="departamento-alerta">
                                    Departamento
                                </label>

                                <select
                                    id="departamento-alerta"
                                    value={formulario.departamentoId}
                                    onChange={cambiarDepartamentoFormulario}
                                >
                                    <option value="">
                                        Selecciona una opción
                                    </option>

                                    {departamentos.map((departamento) => (

                                        <option
                                            key={departamento.id}
                                            value={departamento.id}
                                        >
                                            {departamento.nombre}
                                        </option>

                                    ))}
                                </select>

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="municipio-alerta">
                                    Municipio
                                </label>

                                <select
                                    id="municipio-alerta"
                                    value={formulario.municipioId}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "municipioId",
                                            evento.target.value
                                        )
                                    }
                                    disabled={!formulario.departamentoId}
                                >
                                    <option value="">
                                        Selecciona una opción
                                    </option>

                                    {municipiosFormulario.map((municipio) => (

                                        <option
                                            key={municipio.id}
                                            value={municipio.id}
                                        >
                                            {municipio.nombre}
                                        </option>

                                    ))}
                                </select>

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="zona">
                                    Zona
                                </label>

                                <input
                                    id="zona"
                                    type="text"
                                    value={formulario.zonaExtravio}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "zonaExtravio",
                                            evento.target.value
                                        )
                                    }
                                    maxLength="150"
                                    placeholder="Ej. Parque Lincoln, av. Pando"
                                />

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="fecha">
                                    Fecha
                                </label>

                                <input
                                    id="fecha"
                                    type="date"
                                    value={formulario.fechaSuceso}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "fechaSuceso",
                                            evento.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="telefono-alerta">
                                    Teléfono de contacto
                                </label>

                                <input
                                    id="telefono-alerta"
                                    type="tel"
                                    value={formulario.telefonoContacto}
                                    onChange={(evento) => {

                                        if (/^[0-9]*$/.test(evento.target.value)) {
                                            cambiarCampo(
                                                "telefonoContacto",
                                                evento.target.value
                                            );
                                        }
                                    }}
                                    maxLength="8"
                                    placeholder="Ej. 71234567"
                                />

                            </div>


                            <div className="alertas-field">

                                <label htmlFor="foto-alerta">
                                    Fotografía
                                </label>

                                {subidaDisponible() && (

                                    <div className="alertas-subir">

                                        <label
                                            className="alertas-subir-boton"
                                            htmlFor="archivo-alerta"
                                        >
                                            {subiendoFoto
                                                ? "Subiendo..."
                                                : "Subir desde mi computadora"}
                                        </label>

                                        <input
                                            id="archivo-alerta"
                                            type="file"
                                            accept="image/jpeg,image/png"
                                            onChange={subirFotoAlerta}
                                            disabled={subiendoFoto}
                                        />

                                        <span>
                                            o pega un enlace
                                        </span>

                                    </div>
                                )}

                                <input
                                    id="foto-alerta"
                                    type="url"
                                    value={formulario.fotoUrl}
                                    onChange={(evento) =>
                                        cambiarCampo(
                                            "fotoUrl",
                                            evento.target.value
                                        )
                                    }
                                    maxLength="600"
                                    placeholder="https://ejemplo.com/foto.jpg"
                                />

                                {formulario.fotoUrl !== "" && (

                                    <img
                                        className="alertas-vista-previa"
                                        src={formulario.fotoUrl}
                                        alt="Vista previa de la fotografía"
                                    />
                                )}

                                <small>
                                    {subidaDisponible()
                                        ? "Sube una foto desde tu computadora (JPG o PNG, hasta 3 MB) o pega el enlace de una imagen publicada."
                                        : "Pega el enlace de una imagen publicada."}
                                </small>

                            </div>

                        </div>


                        {error !== "" && (
                            <div className="alertas-error">
                                {error}
                            </div>
                        )}


                        <div className="alertas-actions">

                            <button
                                type="submit"
                                className="alertas-save"
                                disabled={guardando}
                            >
                                {guardando
                                    ? "Publicando..."
                                    : "Publicar alerta"}
                            </button>

                            <button
                                type="button"
                                className="alertas-cancel"
                                onClick={() => setMostrarFormulario(false)}
                                disabled={guardando}
                            >
                                Cancelar
                            </button>

                        </div>

                    </form>
                )}


                <div className="alertas-filtros">

                    <div className="alertas-field">

                        <label htmlFor="buscar-alerta">
                            Buscar por nombre o zona
                        </label>

                        <input
                            id="buscar-alerta"
                            type="text"
                            value={texto}
                            onChange={(evento) =>
                                setTexto(evento.target.value)
                            }
                            maxLength="60"
                            placeholder="Ej. Lincoln"
                        />

                    </div>

                    <div className="alertas-field">

                        <label htmlFor="tipo-filtro">
                            Tipo
                        </label>

                        <select
                            id="tipo-filtro"
                            value={tipoAlerta}
                            onChange={(evento) =>
                                setTipoAlerta(evento.target.value)
                            }
                        >
                            <option value="">
                                Todas
                            </option>

                            {TIPOS_ALERTA.map((opcion) => (

                                <option
                                    key={opcion}
                                    value={opcion}
                                >
                                    {opcion === "Perdida"
                                        ? "Perdidas"
                                        : "Encontradas"}
                                </option>

                            ))}
                        </select>

                    </div>

                    <div className="alertas-field">

                        <label htmlFor="especie-filtro">
                            Especie
                        </label>

                        <select
                            id="especie-filtro"
                            value={especieId}
                            onChange={(evento) =>
                                setEspecieId(evento.target.value)
                            }
                        >
                            <option value="">
                                Todas
                            </option>

                            {especies.map((especie) => (

                                <option
                                    key={especie.id}
                                    value={especie.id}
                                >
                                    {especie.nombre}
                                </option>

                            ))}
                        </select>

                    </div>

                    <div className="alertas-field">

                        <label htmlFor="departamento-filtro-alerta">
                            Departamento
                        </label>

                        <select
                            id="departamento-filtro-alerta"
                            value={departamentoId}
                            onChange={(evento) => {

                                setDepartamentoId(evento.target.value);

                                setMunicipioId("");
                            }}
                        >
                            <option value="">
                                Todos
                            </option>

                            {departamentos.map((departamento) => (

                                <option
                                    key={departamento.id}
                                    value={departamento.id}
                                >
                                    {departamento.nombre}
                                </option>

                            ))}
                        </select>

                    </div>

                    <div className="alertas-field">

                        <label htmlFor="municipio-filtro-alerta">
                            Municipio
                        </label>

                        <select
                            id="municipio-filtro-alerta"
                            value={municipioId}
                            onChange={(evento) =>
                                setMunicipioId(evento.target.value)
                            }
                            disabled={!departamentoId}
                        >
                            <option value="">
                                Todos
                            </option>

                            {municipios.map((municipio) => (

                                <option
                                    key={municipio.id}
                                    value={municipio.id}
                                >
                                    {municipio.nombre}
                                </option>

                            ))}
                        </select>

                    </div>

                    <button
                        type="button"
                        className="alertas-limpiar"
                        onClick={limpiarFiltros}
                    >
                        Limpiar filtros
                    </button>

                </div>


                {misAlertas.length > 0 && (

                    <section
                        id="mis-alertas"
                        className="alertas-mias"
                    >

                        <h2>
                            Mis alertas
                        </h2>

                        <p>
                            Cuando tu caso se resuelva, ciérralo aquí. Cada mes
                            te preguntaremos si sigue activo; mientras no lo
                            cierres, seguirá publicado.
                        </p>

                        {misAlertas.map((alerta) => (

                            <div
                                key={alerta.id}
                                className={
                                    necesitaConfirmacion(alerta)
                                        ? "alerta-mia alerta-mia-vencida"
                                        : "alerta-mia"
                                }
                            >

                                <div className="alerta-mia-texto">

                                    <strong>
                                        {alerta.tipoAlerta === "Perdida"
                                            ? "Se perdió "
                                            : "Encontraste a "}
                                        {alerta.nombreMascota || "una mascota"}
                                    </strong>

                                    <span>
                                        {necesitaConfirmacion(alerta)
                                            ? "Ya pasó un mes. ¿Ya se resolvió?"
                                            : "Publicada · " + alerta.zonaExtravio}
                                    </span>

                                </div>

                                <div className="alerta-mia-acciones">

                                    <button
                                        type="button"
                                        className="alerta-resolver"
                                        onClick={() => resolver(alerta)}
                                    >
                                        {alerta.tipoAlerta === "Perdida"
                                            ? "Ya apareció"
                                            : "Ya volvió con su familia"}
                                    </button>

                                    {necesitaConfirmacion(alerta) && (

                                        <button
                                            type="button"
                                            className="alerta-seguir"
                                            onClick={() => seguirBuscando(alerta)}
                                        >
                                            Todavía la busco
                                        </button>
                                    )}

                                </div>

                            </div>
                        ))}

                    </section>
                )}


                {cargando && (
                    <div className="alertas-empty">

                        <div className="loading-spinner"></div>

                        <p>
                            Cargando alertas...
                        </p>

                    </div>
                )}


                {!cargando && filtradas.length === 0 && (

                    <div className="alertas-empty">

                        <span className="alertas-empty-number">
                            00
                        </span>

                        <strong>
                            No hay alertas activas
                        </strong>

                        <p>
                            Cuando alguien publique una mascota perdida o
                            encontrada, aparecerá aquí.
                        </p>

                    </div>
                )}


                {filtradas.length > 0 && (

                    <div className="alertas-lista">

                        {filtradas.map((alerta) => (

                            <article
                                key={alerta.id}
                                id={"alerta-" + alerta.id}
                                className={
                                    (alerta.tipoAlerta === "Perdida"
                                        ? "alerta-card alerta-card-perdida"
                                        : "alerta-card alerta-card-encontrada") +
                                    (alerta.id === alertaDestacada
                                        ? " alerta-card-destacada"
                                        : "")
                                }
                            >

                                <div className="alerta-card-image">

                                    <img
                                        src={
                                            alerta.fotoUrl ||
                                            "/imagenes/hero-mascota.png"
                                        }
                                        alt={alerta.nombreMascota || "Mascota"}
                                    />

                                    <span className="alerta-tipo">
                                        {alerta.tipoAlerta === "Perdida"
                                            ? "Se perdió"
                                            : "Fue encontrada"}
                                    </span>

                                </div>

                                <div className="alerta-card-body">

                                    <div className="alerta-card-header">

                                        <h3>
                                            {alerta.nombreMascota ||
                                                nombreEspecie(alerta.especieId)}
                                        </h3>

                                        <span className="alerta-especie">
                                            {nombreEspecie(alerta.especieId)}
                                        </span>

                                    </div>

                                    <p className="alerta-descripcion">
                                        {alerta.descripcion}
                                    </p>

                                    <div className="alerta-datos">

                                        <div>
                                            <span>Zona</span>
                                            <strong>
                                                {alerta.zonaExtravio}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Fecha</span>
                                            <strong>
                                                {formatearFecha(
                                                    alerta.fechaSuceso
                                                )}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Contacto</span>
                                            <strong>
                                                {alerta.telefonoContacto}
                                            </strong>
                                        </div>

                                    </div>

                                    {usuarioFirebase &&
                                        alerta.userId === usuarioFirebase.uid && (

                                        <button
                                            type="button"
                                            className="alerta-resolver"
                                            onClick={() => resolver(alerta)}
                                        >
                                            {alerta.tipoAlerta === "Perdida"
                                                ? "Ya apareció: cerrar alerta"
                                                : "Ya volvió con su familia: cerrar alerta"}
                                        </button>
                                    )}

                                    {(!usuarioFirebase ||
                                        alerta.userId !== usuarioFirebase.uid) && (

                                        <div className="alerta-reporte">

                                            {avisoEnviado === alerta.id && (
                                                <span className="alerta-aviso-ok">
                                                    Aviso enviado
                                                </span>
                                            )}

                                            {avisoAbierto !== alerta.id &&
                                                avisoEnviado !== alerta.id && (

                                                <button
                                                    type="button"
                                                    className="alerta-avisar"
                                                    onClick={() => abrirAviso(alerta)}
                                                >
                                                    {alerta.tipoAlerta === "Perdida"
                                                        ? "La vi / tengo información"
                                                        : "Es mía / conozco a su familia"}
                                                </button>
                                            )}

                                            <BotonDenunciar
                                                tipoContenido="Alerta"
                                                contenidoReferenciaId={alerta.id}
                                                contenidoUserId={alerta.userId}
                                                contenidoTitulo={
                                                    "Alerta: " +
                                                    (alerta.nombreMascota ||
                                                        "sin nombre")
                                                }
                                            />

                                        </div>
                                    )}

                                    {avisoAbierto === alerta.id && (

                                        <form
                                            className="alerta-aviso-form"
                                            onSubmit={(evento) => enviarAviso(evento, alerta)}
                                        >

                                            <label htmlFor={"motivo-" + alerta.id}>
                                                ¿Qué quieres contarle?
                                            </label>

                                            <select
                                                id={"motivo-" + alerta.id}
                                                value={avisoMotivo}
                                                onChange={(evento) =>
                                                    setAvisoMotivo(evento.target.value)
                                                }
                                            >
                                                {(MOTIVOS_AVISO[alerta.tipoAlerta] || []).map(
                                                    (motivo) => (
                                                        <option key={motivo} value={motivo}>
                                                            {motivo}
                                                        </option>
                                                    )
                                                )}
                                            </select>

                                            <label htmlFor={"texto-" + alerta.id}>
                                                Dónde y cuándo
                                            </label>

                                            <textarea
                                                id={"texto-" + alerta.id}
                                                rows={3}
                                                maxLength={400}
                                                value={avisoTexto}
                                                onChange={(evento) =>
                                                    setAvisoTexto(evento.target.value)
                                                }
                                                placeholder="Por ejemplo: la vi hoy a las 8 en la plaza principal, iba con un collar rojo."
                                            />

                                            <small>
                                                Le llegará como notificación con tu
                                                nombre y tu teléfono del perfil.
                                            </small>

                                            <div className="alerta-aviso-acciones">

                                                <button
                                                    type="submit"
                                                    className="alerta-resolver"
                                                    disabled={enviandoAviso}
                                                >
                                                    {enviandoAviso ? "Enviando..." : "Enviar aviso"}
                                                </button>

                                                <button
                                                    type="button"
                                                    className="alerta-seguir"
                                                    onClick={() => setAvisoAbierto("")}
                                                >
                                                    Cancelar
                                                </button>

                                            </div>

                                        </form>
                                    )}

                                </div>

                            </article>

                        ))}

                    </div>
                )}

            </section>

        </main>
    );
}

export default Alertas;
