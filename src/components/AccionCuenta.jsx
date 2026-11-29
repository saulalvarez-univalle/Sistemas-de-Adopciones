import { useState } from "react";

import { formatearFecha } from "../utils/fechas";

import {
    nombreVerificacion,
    visibilidadPublica
} from "../utils/estados";

import "../styles/accion-cuenta.css";

// Estado y moderación de la cuenta responsable de un contenido. Lo usan
// Gestión de refugios, Gestión de establecimientos y la bandeja de
// denuncias, para que suspender funcione y se explique igual en todas.
// "registro" es opcional: si se pasa (un refugio o un establecimiento),
// también se muestran su verificación y su visibilidad pública.
//
// Suspender es la acción más delicada de la administración: deja a una
// persona sin acceso y saca su registro del público. Por eso no se hace
// con un solo clic: primero se explica el efecto y se pide el motivo, que
// queda guardado y se le envía a la persona.
function AccionCuenta({
    idCampo,
    registro,
    estadoCuenta,
    motivoSuspension,
    fechaSuspension,
    sustantivo,
    efectoSuspension,
    alSuspender,
    alReactivar
}) {

    const [abierto, setAbierto] = useState(false);
    const [motivo, setMotivo] = useState("");
    const [procesando, setProcesando] = useState(false);
    const [error, setError] = useState("");

    const activa = estadoCuenta === "Activo";

    const visibilidad = registro ? visibilidadPublica(registro) : null;

    async function confirmarSuspension() {

        setError("");

        if (motivo.trim().length < 10) {
            setError("Escribe el motivo (al menos 10 caracteres).");
            return;
        }

        setProcesando(true);

        try {
            await alSuspender(motivo.trim());
            setMotivo("");
            setAbierto(false);
        } catch (errorSuspension) {
            setError(
                errorSuspension.message ||
                "No se pudo suspender la cuenta."
            );
        } finally {
            setProcesando(false);
        }
    }

    async function confirmarReactivacion() {

        const aceptado = window.confirm(
            "¿Reactivar la cuenta? La persona podrá volver a iniciar " +
            "sesión y, si su " + sustantivo + " está verificado, " +
            "volverá a verse en público."
        );

        if (!aceptado) {
            return;
        }

        setError("");
        setProcesando(true);

        try {
            await alReactivar();
        } catch (errorReactivacion) {
            setError(
                errorReactivacion.message ||
                "No se pudo reactivar la cuenta."
            );
        } finally {
            setProcesando(false);
        }
    }

    return (
        <div className="accion-cuenta">

            <ul className="accion-cuenta-estados" aria-label="Estado del registro">

                <li>
                    <span>Cuenta</span>
                    <strong
                        className={
                            activa
                                ? "accion-cuenta-ok"
                                : "accion-cuenta-alerta"
                        }
                    >
                        {activa ? "Activa" : "Suspendida"}
                    </strong>
                </li>

                {registro && (
                    <li>
                        <span>Verificación</span>
                        <strong>
                            {nombreVerificacion(registro.estadoVerificacion)}
                        </strong>
                    </li>
                )}

                {registro && (
                    <li>
                        <span>Visibilidad</span>
                        <strong
                            className={
                                visibilidad.visible
                                    ? "accion-cuenta-ok"
                                    : "accion-cuenta-neutro"
                            }
                        >
                            {visibilidad.motivo}
                        </strong>
                    </li>
                )}

            </ul>

            {!activa && motivoSuspension && (
                <p className="accion-cuenta-motivo">
                    Suspendida
                    {fechaSuspension
                        ? " el " + formatearFecha(fechaSuspension)
                        : ""}
                    . Motivo: {motivoSuspension}
                </p>
            )}

            {activa && !abierto && (
                <button
                    type="button"
                    className="accion-cuenta-suspender"
                    onClick={() => setAbierto(true)}
                >
                    Suspender cuenta…
                </button>
            )}

            {activa && abierto && (

                <div className="accion-cuenta-panel">

                    <strong>Antes de suspender</strong>

                    <p>{efectoSuspension}</p>

                    <p>
                        No se borra nada: el historial se conserva y la
                        cuenta se puede reactivar después.
                    </p>

                    <label htmlFor={"motivo-suspension-" + idCampo}>
                        Motivo de la suspensión (se le envía a la persona)
                    </label>

                    <textarea
                        id={"motivo-suspension-" + idCampo}
                        value={motivo}
                        onChange={(evento) => {
                            setMotivo(evento.target.value);
                            setError("");
                        }}
                        maxLength="300"
                        rows="3"
                        disabled={procesando}
                    />

                    <div className="accion-cuenta-botones">

                        <button
                            type="button"
                            className="accion-cuenta-cancelar"
                            onClick={() => {
                                setAbierto(false);
                                setError("");
                            }}
                            disabled={procesando}
                        >
                            Cancelar
                        </button>

                        <button
                            type="button"
                            className="accion-cuenta-confirmar"
                            onClick={confirmarSuspension}
                            disabled={procesando}
                        >
                            {procesando
                                ? "Suspendiendo…"
                                : "Confirmar suspensión"}
                        </button>

                    </div>

                </div>
            )}

            {!activa && (
                <button
                    type="button"
                    className="accion-cuenta-reactivar"
                    onClick={confirmarReactivacion}
                    disabled={procesando}
                >
                    {procesando ? "Reactivando…" : "Reactivar cuenta"}
                </button>
            )}

            {error !== "" && (
                <p className="accion-cuenta-error" role="alert">
                    {error}
                </p>
            )}

        </div>
    );
}

export default AccionCuenta;
