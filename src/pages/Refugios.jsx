import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { obtenerAlberguesVerificados } from "../services/albergueService";
import { obtenerMascotasPublicas } from "../services/mascotaService";
import { useAuth } from "../context/AuthContext";
import departamentos from "../../datos-semilla/departamentos.json";
import municipios from "../../datos-semilla/municipios.json";

import BotonDenunciar from "../components/BotonDenunciar";

import "../styles/refugios.css";
import "../styles/notificaciones.css";

function Refugios() {

    const { perfil } = useAuth();

    const esAdmin =
        perfil?.rol === "Admin" || perfil?.rol === "Superusuario";

    // Enlace directo a un refugio: /refugios?refugio=ID. Si el refugio no
    // está visible (sin verificar o suspendido), simplemente no aparece,
    // igual que en el listado.
    const [parametros, setParametros] = useSearchParams();

    const refugioEnfocado = parametros.get("refugio") || "";

    const [albergues, setAlbergues] = useState([]);

    // Mascotas disponibles agrupadas por refugio: { albergueId: [...] }
    const [mascotasPorRefugio, setMascotasPorRefugio] = useState({});
    const [alberguesFiltrados, setAlberguesFiltrados] = useState([]);

    const [departamentoSeleccionado, setDepartamentoSeleccionado] = useState("");
    const [municipioSeleccionado, setMunicipioSeleccionado] = useState("");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        cargarAlbergues();
    }, []);

    useEffect(() => {

        if (perfil && !refugioEnfocado) {

            if (perfil.departamentoId) {
                setDepartamentoSeleccionado(perfil.departamentoId);
            }

            if (perfil.municipioId) {
                setMunicipioSeleccionado(perfil.municipioId);
            }
        }

    }, [perfil, refugioEnfocado]);

    useEffect(() => {

        filtrarAlbergues();

    }, [
        albergues,
        departamentoSeleccionado,
        municipioSeleccionado,
        refugioEnfocado
    ]);

    async function cargarAlbergues() {

        setCargando(true);
        setError("");

        try {

            const resultado = await obtenerAlberguesVerificados();

            setAlbergues(resultado);

            // Una sola lectura del catálogo público, agrupada acá, en
            // lugar de una consulta por cada tarjeta de refugio.
            const publicas = await obtenerMascotasPublicas(resultado);

            const agrupadas = {};

            for (const mascota of publicas) {

                if (!agrupadas[mascota.albergueId]) {
                    agrupadas[mascota.albergueId] = [];
                }

                agrupadas[mascota.albergueId].push(mascota);
            }

            setMascotasPorRefugio(agrupadas);

        } catch (error) {

            console.error(
                "Error al cargar los refugios:",
                error
            );

            setError(
                "No fue posible cargar los refugios."
            );

        } finally {

            setCargando(false);

        }
    }

    function filtrarAlbergues() {

        let resultado = [];

        for (const albergue of albergues) {

            if (refugioEnfocado && albergue.id !== refugioEnfocado) {
                continue;
            }

            if (
                departamentoSeleccionado &&
                albergue.departamentoId !== departamentoSeleccionado
            ) {
                continue;
            }

            if (
                municipioSeleccionado &&
                albergue.municipioId !== municipioSeleccionado
            ) {
                continue;
            }

            resultado.push(albergue);
        }

        setAlberguesFiltrados(resultado);
    }

    function obtenerGoogleMaps(latitud, longitud) {

        return (
            "https://www.google.com/maps?q=" +
            latitud +
            "," +
            longitud
        );
    }

    function limpiarFiltros() {

        setDepartamentoSeleccionado("");

        setMunicipioSeleccionado("");

        setParametros({});
    }

    function obtenerTextoZona() {

        if (perfil?.municipioId) {
            return "Mostrando refugios de tu municipio";
        }

        if (perfil?.departamentoId) {
            return "Mostrando refugios de tu departamento";
        }

        return "Explora los refugios verificados disponibles";
    }

    return (
        <main className="refugios-page">

            <section className="refugios-hero">

                <div className="refugios-hero-content">

                    <span className="refugios-eyebrow">
                        RED HUELLA / REFUGIOS
                    </span>

                    <h1>
                        Encuentra un refugio
                        <span> cerca de ti.</span>
                    </h1>

                    <p>
                        Conoce refugios verificados, consulta
                        su información y encuentra la ubicación
                        que necesitas para acercarte a ellos.
                    </p>

                    <div className="refugios-hero-meta">

                        <div>
                            <strong>
                                {albergues.length}
                            </strong>

                            <span>
                                refugios verificados
                            </span>
                        </div>

                        <div>
                            <strong>
                                Bolivia
                            </strong>

                            <span>
                                cobertura territorial
                            </span>
                        </div>

                    </div>

                </div>

                <div className="refugios-hero-image">

                    <img
                        src="/imagenes/refugio2.jpg"
                        alt="Refugio de animales"
                    />

                    <div className="refugios-hero-floating">

                        <span className="refugios-floating-number">
                            01
                        </span>

                        <div>
                            <strong>
                                Información verificada
                            </strong>

                            <p>
                                Consulta datos registrados
                                por cada refugio.
                            </p>
                        </div>

                    </div>

                </div>

            </section>


            <section className="refugios-content">

                <div className="refugios-heading">

                    <div>

                        <span className="refugios-section-tag">
                            EXPLORAR REFUGIOS
                        </span>

                        <h2>
                            Refugios disponibles
                            <span> en tu zona.</span>
                        </h2>

                    </div>

                    <p>
                        {obtenerTextoZona()}
                    </p>

                </div>


                <div className="refugios-filter">

                    <div className="refugios-filter-main">

                        <div className="refugios-filter-label">

                            <span>
                                FILTRAR RESULTADOS
                            </span>

                            <strong>
                                Ubicación
                            </strong>

                        </div>

                        <div className="refugios-filter-fields">

                            <div className="refugios-filter-field">

                                <label>
                                    Departamento
                                </label>

                                <select
                                    value={departamentoSeleccionado}
                                    onChange={(event) => {

                                        setDepartamentoSeleccionado(
                                            event.target.value
                                        );

                                        setMunicipioSeleccionado("");

                                    }}
                                >
                                    <option value="">
                                        Todos los departamentos
                                    </option>

                                    {
                                        [
                                            ...new Set(
                                                albergues.map(
                                                    (albergue) =>
                                                        albergue.departamentoId
                                                )
                                            )
                                        ].map((departamento) => (

                                            <option
                                                key={departamentos[departamento]?.nombre || departamento}
                                                value={departamentos[departamento]?.nombre || departamento}
                                            >
                                                {departamentos[departamento]?.nombre || departamento}
                                            </option>

                                        ))
                                    }

                                </select>

                            </div>


                            <div className="refugios-filter-field">

                                <label>
                                    Municipio
                                </label>

                                <select
                                    value={municipioSeleccionado}
                                    onChange={(event) => {
                                        setMunicipioSeleccionado(
                                            event.target.value
                                        );
                                    }}
                                >

                                    <option value="">
                                        Todos los municipios
                                    </option>

                                    {
                                        [
                                            ...new Set(
                                                albergues
                                                    .filter(
                                                        (albergue) => {

                                                            if (
                                                                !departamentoSeleccionado
                                                            ) {
                                                                return true;
                                                            }

                                                            return (
                                                                albergue.departamentoId ===
                                                                departamentoSeleccionado
                                                            );
                                                        }
                                                    )
                                                    .map(
                                                        (albergue) =>
                                                            albergue.municipioId
                                                    )
                                            )
                                        ].map((municipio) => (

                                            <option
                                                key={municipios[municipio]?.nombre || municipio}
                                                value={municipios[municipio]?.nombre || municipio}
                                            >
                                                {municipios[municipio]?.nombre || municipio}
                                            </option>

                                        ))
                                    }

                                </select>

                            </div>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="refugios-clear-button"
                        onClick={limpiarFiltros}
                    >
                        Limpiar filtros
                    </button>

                </div>


                {
                    cargando && (

                        <div className="refugios-state">

                            <div className="refugios-spinner"></div>

                            <h3>
                                Cargando refugios
                            </h3>

                            <p>
                                Estamos buscando refugios
                                verificados.
                            </p>

                        </div>

                    )
                }


                {
                    !cargando && error && (

                        <div className="refugios-state refugios-state-error">

                            <span>
                                !
                            </span>

                            <h3>
                                No pudimos cargar los refugios
                            </h3>

                            <p>
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={cargarAlbergues}
                            >
                                Intentar nuevamente
                            </button>

                        </div>

                    )
                }


                {
                    !cargando &&
                    !error &&
                    alberguesFiltrados.length === 0 && (

                        <div className="refugios-state refugios-state-empty">

                            <div className="refugios-empty-number">
                                00
                            </div>

                            <h3>
                                No encontramos refugios en esta zona
                            </h3>

                            <p>
                                Prueba seleccionando otra ubicación
                                para consultar los refugios disponibles.
                            </p>

                            <button
                                type="button"
                                onClick={limpiarFiltros}
                            >
                                Ver todos los refugios
                            </button>

                        </div>

                    )
                }


                {
                    !cargando &&
                    !error &&
                    alberguesFiltrados.length > 0 && (

                        <div className="refugios-grid">

                            {
                                alberguesFiltrados.map(
                                    (albergue, indice) => (

                                        <article
                                            className="refugio-card"
                                            key={albergue.id}
                                        >

                                            <div className="refugio-card-image">

                                                <img
                                                    src={
                                                        albergue.logoUrl ||
                                                        "/imagenes/perfilref.jpg"
                                                    }
                                                    alt={
                                                        "Refugio " +
                                                        albergue.nombreRefugio
                                                    }
                                                />

                                                <span>
                                                    VERIFICADO
                                                </span>

                                            </div>


                                            <div className="refugio-card-content">

                                                <div className="refugio-card-number">
                                                    {
                                                        String(
                                                            indice + 1
                                                        ).padStart(2, "0")
                                                    }
                                                </div>

                                                <h3>
                                                    {albergue.nombreRefugio}
                                                </h3>

                                                <p className="refugio-description">
                                                    {
                                                        albergue.descripcion ||
                                                        "Refugio registrado en Red Huella."
                                                    }
                                                </p>


                                                <div className="refugio-details">

                                                    <div>

                                                        <span>
                                                            UBICACIÓN
                                                        </span>

                                                        <strong>
                                                            {
                                                                albergue.direccion ||
                                                                "Dirección no registrada"
                                                            }
                                                        </strong>

                                                    </div>


                                                    <div>

                                                        <span>
                                                            CONTACTO
                                                        </span>

                                                        <strong>
                                                            {albergue.telefonoContacto ? (
                                                                <a href={"tel:" + albergue.telefonoContacto}>
                                                                    {albergue.telefonoContacto}
                                                                </a>
                                                            ) : (
                                                                "No disponible"
                                                            )}
                                                        </strong>

                                                    </div>


                                                    <div>

                                                        <span>
                                                            ATENCIÓN
                                                        </span>

                                                        <strong>
                                                            {
                                                                albergue.horariosAtencion ||
                                                                "Horario no registrado"
                                                            }
                                                        </strong>

                                                    </div>

                                                </div>


                                                <div className="refugio-mascotas">

                                                    {(mascotasPorRefugio[albergue.id] || []).length === 0 ? (

                                                        <p className="refugio-mascotas-vacio">
                                                            Por ahora no tiene mascotas publicadas.
                                                        </p>

                                                    ) : (
                                                        <>
                                                            <div className="refugio-mascotas-cabecera">

                                                                <strong>
                                                                    {mascotasPorRefugio[albergue.id].length}
                                                                    {mascotasPorRefugio[albergue.id].length === 1
                                                                        ? " mascota busca hogar"
                                                                        : " mascotas buscan hogar"}
                                                                </strong>

                                                                <Link
                                                                    to={"/mascotas?albergue=" + albergue.id}
                                                                >
                                                                    Ver todas →
                                                                </Link>

                                                            </div>

                                                            <div className="refugio-mascotas-fila">

                                                                {mascotasPorRefugio[albergue.id]
                                                                    .slice(0, 4)
                                                                    .map((mascota) => (

                                                                    <Link
                                                                        key={mascota.id}
                                                                        to={"/mascotas/" + mascota.id}
                                                                        className="refugio-mascota"
                                                                        title={mascota.nombre}
                                                                    >

                                                                        <img
                                                                            src={
                                                                                mascota.fotosUrls &&
                                                                                mascota.fotosUrls.length > 0
                                                                                    ? mascota.fotosUrls[0]
                                                                                    : "/imagenes/hero-mascota.png"
                                                                            }
                                                                            alt={mascota.nombre}
                                                                        />

                                                                        <span>
                                                                            {mascota.nombre}
                                                                        </span>

                                                                    </Link>
                                                                ))}

                                                                {mascotasPorRefugio[albergue.id].length > 4 && (

                                                                    <Link
                                                                        to={"/mascotas?albergue=" + albergue.id}
                                                                        className="refugio-mascota refugio-mascota-mas"
                                                                    >
                                                                        +{mascotasPorRefugio[albergue.id].length - 4}
                                                                    </Link>
                                                                )}

                                                            </div>
                                                        </>
                                                    )}

                                                </div>


                                                <div className="refugio-card-footer">

                                                    {
                                                        albergue.latitud &&
                                                        albergue.longitud && (

                                                            <a
                                                                href={
                                                                    obtenerGoogleMaps(
                                                                        albergue.latitud,
                                                                        albergue.longitud
                                                                    )
                                                                }
                                                                target="_blank"
                                                                rel="noreferrer"
                                                            >
                                                                Ver ubicación
                                                                <span>
                                                                    →
                                                                </span>
                                                            </a>

                                                        )
                                                    }

                                                    <span className="refugio-status">
                                                        Verificado
                                                    </span>

                                                    {/* Acción administrativa en el mismo lugar donde
                                                        se encuentra el registro: abre su ficha
                                                        completa sin volver a buscarlo. */}
                                                    {esAdmin && (
                                                        <Link
                                                            to={"/gestion-albergues?id=" + albergue.id}
                                                            className="refugio-gestionar"
                                                        >
                                                            Gestionar
                                                        </Link>
                                                    )}

                                                </div>

                                                <div className="refugio-reporte">

                                                    <BotonDenunciar
                                                        tipoContenido="Albergue"
                                                        contenidoReferenciaId={
                                                            albergue.id
                                                        }
                                                        contenidoUserId={
                                                            albergue.userId
                                                        }
                                                        contenidoTitulo={
                                                            "Refugio: " +
                                                            albergue.nombreRefugio
                                                        }
                                                    />

                                                </div>

                                            </div>

                                        </article>

                                    )
                                )
                            }

                        </div>

                    )
                }

            </section>


            <section className="refugios-bottom">

                <div>

                    <span>
                        RED HUella
                    </span>

                    <h2>
                        Una red de refugios
                        <strong>
                            más cerca de ti.
                        </strong>
                    </h2>

                    <p>
                        Red Huella centraliza información de
                        instituciones verificadas para facilitar
                        el acceso a refugios según la ubicación.
                    </p>

                </div>

                <Link
                    to="/"
                    className="refugios-bottom-button"
                >
                    Volver al inicio
                </Link>

            </section>

        </main>
    );
}

export default Refugios;