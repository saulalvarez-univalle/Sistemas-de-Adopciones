import {
    collection,
    addDoc,
    getDoc,
    getDocs,
    query,
    where,
    updateDoc,
    doc,
    onSnapshot,
    serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

import { crearNotificacion } from "./notificacionService";

// HU-18 y HU-19 son el mismo flujo con distinta intención: alguien perdió
// a su mascota, o alguien encontró una que no es suya. Por eso comparten
// colección y se distinguen por el campo tipoAlerta.
export const TIPOS_ALERTA = [
    "Perdida",
    "Encontrada"
];

export const ESTADOS_ALERTA = [
    "Activa",
    "Resuelta"
];

export async function publicarAlerta(datos) {

    if (!TIPOS_ALERTA.includes(datos.tipoAlerta)) {
        throw new Error("El tipo de alerta no es válido.");
    }

    const referencia = collection(db, "alertas_perdidas");

    const resultado = await addDoc(referencia, {
        userId: datos.userId,
        tipoAlerta: datos.tipoAlerta,
        nombreMascota: datos.nombreMascota,
        especieId: datos.especieId,
        descripcion: datos.descripcion,
        departamentoId: datos.departamentoId,
        municipioId: datos.municipioId,
        zonaExtravio: datos.zonaExtravio,
        fechaSuceso: datos.fechaSuceso,
        telefonoContacto: datos.telefonoContacto,
        fotoUrl: datos.fotoUrl,
        estadoAlerta: "Activa",
        fechaPublicacion: serverTimestamp()
    });

    return resultado.id;
}

export async function obtenerAlertasActivas() {

    const consulta = query(
        collection(db, "alertas_perdidas"),
        where("estadoAlerta", "==", "Activa")
    );

    const resultado = await getDocs(consulta);

    const alertas = [];

    resultado.forEach((documento) => {

        const datos = documento.data();

        // Las alertas de una cuenta suspendida salen del muro público
        // (moderacionService las marca activo: false). Se filtra en
        // memoria para no exigir un índice compuesto.
        if (datos.activo === false) {
            return;
        }

        alertas.push({
            id: documento.id,
            ...datos
        });
    });

    // Las más recientes primero. El orden se resuelve en memoria para no
    // depender de un índice compuesto, igual que en el catálogo.
    alertas.sort((a, b) => {

        const fechaA = a.fechaPublicacion?.seconds || 0;
        const fechaB = b.fechaPublicacion?.seconds || 0;

        return fechaB - fechaA;
    });

    return alertas;
}

export async function obtenerAlertasPorUsuario(userId) {

    const consulta = query(
        collection(db, "alertas_perdidas"),
        where("userId", "==", userId)
    );

    const resultado = await getDocs(consulta);

    const alertas = [];

    resultado.forEach((documento) => {

        alertas.push({
            id: documento.id,
            ...documento.data()
        });
    });

    return alertas;
}

// El reencuentro es el final feliz de esta historia: quien publicó la
// alerta la cierra, y deja de ocupar espacio en el muro de los demás.
export async function marcarComoResuelta(id) {

    const referencia = doc(db, "alertas_perdidas", id);

    const documento = await getDoc(referencia);

    if (!documento.exists()) {
        throw new Error("No se encontró la alerta.");
    }

    await updateDoc(referencia, {
        estadoAlerta: "Resuelta",
        fechaResolucion: serverTimestamp()
    });
}

// Plazo de seguimiento: pasado un mes desde la publicación (o desde la
// última vez que el autor confirmó que sigue buscando), el sistema le
// pregunta si la mascota ya apareció. Si no responde, la alerta sigue
// publicada; nunca se cierra sola.
export const DIAS_PARA_CONFIRMAR = 30;

function segundos(valor) {
    return valor?.seconds || 0;
}

export function necesitaConfirmacion(alerta, ahora = Date.now()) {

    if (alerta.estadoAlerta !== "Activa") {
        return false;
    }

    const referencia =
        segundos(alerta.fechaConfirmacion) ||
        segundos(alerta.fechaPublicacion);

    if (!referencia) {
        return false;
    }

    const dias = (ahora / 1000 - referencia) / 86400;

    return dias >= DIAS_PARA_CONFIRMAR;
}

// El autor responde "todavía la busco": el plazo vuelve a empezar.
export async function confirmarQueSigueActiva(id) {

    await updateDoc(doc(db, "alertas_perdidas", id), {
        fechaConfirmacion: serverTimestamp()
    });
}

// Envía al autor, una sola vez por plazo, la pregunta de seguimiento.
// Se ejecuta en el navegador del propio autor al iniciar sesión, porque
// el plan Spark no tiene tareas programadas en el servidor.
export async function recordarAlertasVencidas(userId) {

    const propias = await obtenerAlertasPorUsuario(userId);

    let enviados = 0;

    for (const alerta of propias) {

        if (!necesitaConfirmacion(alerta)) {
            continue;
        }

        const plazo =
            segundos(alerta.fechaConfirmacion) ||
            segundos(alerta.fechaPublicacion);

        // Ya se le preguntó dentro de este plazo.
        if (segundos(alerta.fechaRecordatorio) > plazo) {
            continue;
        }

        const nombre = alerta.nombreMascota || "la mascota";

        await crearNotificacion({
            userId: userId,
            tipo: "Alerta",
            titulo:
                alerta.tipoAlerta === "Perdida"
                    ? "¿Ya encontraste a " + nombre + "?"
                    : "¿Ya apareció la familia de " + nombre + "?",
            mensaje:
                "Tu alerta lleva más de un mes publicada. Si ya se resolvió, " +
                "ciérrala en Mascotas perdidas. Si todavía buscas, confirma " +
                "que sigue activa y la mantendremos publicada.",
            enlace: "/alertas?mias=1"
        });

        await updateDoc(doc(db, "alertas_perdidas", alerta.id), {
            fechaRecordatorio: serverTimestamp()
        });

        enviados = enviados + 1;
    }

    return enviados;
}

// Alertas publicadas por otras personas después de la última visita al
// muro. Así cada usuario registrado se entera de las alertas nuevas
// aunque no haya entrado a la sección.
export function alertasNuevasPara(alertas, userId, desde) {

    const limite = segundos(desde);

    return alertas.filter(
        (alerta) =>
            alerta.userId !== userId &&
            segundos(alerta.fechaPublicacion) > limite
    );
}

// Escucha el muro en tiempo real para avisar en el momento en que
// alguien publica. Devuelve la función que corta la escucha.
export function escucharAlertasActivas(alCambiar) {

    const consulta = query(
        collection(db, "alertas_perdidas"),
        where("estadoAlerta", "==", "Activa")
    );

    return onSnapshot(
        consulta,
        (resultado) => {

            const alertas = [];

            resultado.forEach((documento) => {

                const datos = documento.data();

                if (datos.activo !== false) {
                    alertas.push({ id: documento.id, ...datos });
                }
            });

            alCambiar(alertas);
        },
        (error) => console.error("Error al escuchar las alertas:", error)
    );
}

// Quien vio a la mascota, o cree que es la suya, avisa al autor de la
// alerta sin salir del sistema. El aviso llega a sus notificaciones con
// el nombre y el teléfono de quien escribe.
export async function avisarAlAutor(alerta, remitente, motivo, mensaje) {

    const nombre = alerta.nombreMascota || "la mascota";

    const partes = [motivo + "."];

    if (mensaje) {
        partes.push("«" + mensaje + "»");
    }

    partes.push(
        "Te escribe " + (remitente.nombreCompleto || "un usuario") +
        (remitente.telefono ? ", teléfono " + remitente.telefono : "") +
        "."
    );

    await crearNotificacion({
        userId: alerta.userId,
        tipo: "Alerta",
        titulo: "Novedades sobre " + nombre,
        mensaje: partes.join(" "),
        enlace: "/alertas?mias=1"
    });
}

export function filtrarAlertas(alertas, filtros) {

    const resultado = [];

    const texto = (filtros.texto || "")
        .trim()
        .toLowerCase();

    for (const alerta of alertas) {

        if (
            texto &&
            !(alerta.nombreMascota || "")
                .toLowerCase()
                .includes(texto) &&
            !(alerta.zonaExtravio || "")
                .toLowerCase()
                .includes(texto)
        ) {
            continue;
        }

        if (
            filtros.tipoAlerta &&
            alerta.tipoAlerta !== filtros.tipoAlerta
        ) {
            continue;
        }

        if (
            filtros.especieId &&
            alerta.especieId !== filtros.especieId
        ) {
            continue;
        }

        if (
            filtros.departamentoId &&
            alerta.departamentoId !== filtros.departamentoId
        ) {
            continue;
        }

        if (
            filtros.municipioId &&
            alerta.municipioId !== filtros.municipioId
        ) {
            continue;
        }

        resultado.push(alerta);
    }

    return resultado;
}
