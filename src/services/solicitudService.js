import {
    collection,
    addDoc,
    getDoc,
    getDocs,
    query,
    where,
    updateDoc,
    doc,
    serverTimestamp,
    runTransaction
} from "firebase/firestore";

import { db } from "./firebase";

import { obtenerMascota } from "./mascotaService";

export const ESTADOS_SOLICITUD = [
    "Pendiente",
    "Aprobada",
    "Rechazada",
    "Cancelada",
    "Concretada"
];

const ESTADOS_ACTIVOS = [
    "Pendiente",
    "Aprobada"
];

export async function existeSolicitudActiva(adoptanteUserId, mascotaId) {

    const referencia = collection(db, "solicitudes_adopcion");

    const consulta = query(
        referencia,
        where("adoptanteUserId", "==", adoptanteUserId),
        where("mascotaId", "==", mascotaId)
    );

    const resultado = await getDocs(consulta);

    let existe = false;

    resultado.forEach((documento) => {

        const datos = documento.data();

        if (ESTADOS_ACTIVOS.includes(datos.estado)) {
            existe = true;
        }
    });

    return existe;
}

export async function emitirSolicitud(datos) {

    // RN-02: un adoptante no puede mantener más de una solicitud activa
    // sobre la misma mascota.
    const yaExiste = await existeSolicitudActiva(
        datos.adoptanteUserId,
        datos.mascotaId
    );

    if (yaExiste) {
        throw new Error(
            "Ya tienes una solicitud activa para esta mascota."
        );
    }

    // RN-03. Las reglas de Firestore rechazan igual una solicitud sobre una
    // mascota que ya no está disponible; esta comprobación existe para dar
    // un mensaje claro en lugar de un error de permisos.
    const mascota = await obtenerMascota(datos.mascotaId);

    if (
        !mascota ||
        mascota.activo === false ||
        mascota.estadoAdopcion !== "Disponible"
    ) {
        throw new Error(
            "Esta mascota ya no está disponible para nuevas solicitudes."
        );
    }

    const referencia = collection(db, "solicitudes_adopcion");

    const resultado = await addDoc(referencia, {
        adoptanteUserId: datos.adoptanteUserId,
        mascotaId: datos.mascotaId,
        albergueId: datos.albergueId,
        datosSolicitante: datos.datosSolicitante,
        estado: "Pendiente",
        observacionesAlbergue: "",
        fechaSolicitud: serverTimestamp()
    });

    return resultado.id;
}

export async function obtenerSolicitudesPorAdoptante(adoptanteUserId) {

    const referencia = collection(db, "solicitudes_adopcion");

    const consulta = query(
        referencia,
        where("adoptanteUserId", "==", adoptanteUserId)
    );

    const resultado = await getDocs(consulta);

    const solicitudes = [];

    resultado.forEach((documento) => {

        solicitudes.push({
            id: documento.id,
            ...documento.data()
        });
    });

    return solicitudes;
}

export async function obtenerSolicitudesPorAlbergue(albergueId) {

    const referencia = collection(db, "solicitudes_adopcion");

    const consulta = query(
        referencia,
        where("albergueId", "==", albergueId)
    );

    const resultado = await getDocs(consulta);

    const solicitudes = [];

    resultado.forEach((documento) => {

        solicitudes.push({
            id: documento.id,
            ...documento.data()
        });
    });

    return solicitudes;
}

export async function cancelarSolicitud(id) {

    const referencia = doc(db, "solicitudes_adopcion", id);

    const documento = await getDoc(referencia);

    if (!documento.exists()) {
        throw new Error("No se encontró la solicitud.");
    }

    if (documento.data().estado !== "Pendiente") {
        throw new Error(
            "Solo se pueden cancelar las solicitudes en estado Pendiente."
        );
    }

    await updateDoc(referencia, {
        estado: "Cancelada"
    });
}

// La solicitud, la mascota y el aviso se guardan juntos. Firestore vuelve
// a leer y reintenta si otra sesión cambia la mascota mientras se decide.
// Así dos pestañas no pueden aprobar dos hogares para el mismo animal.
async function cambiarSolicitudConMascota(id, estado, observaciones, otrasSolicitudes = []) {

    const referencia = doc(db, "solicitudes_adopcion", id);
    const aviso = doc(collection(db, "notificaciones"));

    return runTransaction(db, async (transaccion) => {

        const documento = await transaccion.get(referencia);

        if (!documento.exists()) {
            throw new Error("No se encontró la solicitud.");
        }

        const solicitud = documento.data();
        const referenciaMascota = doc(db, "mascotas", solicitud.mascotaId);
        const documentoMascota = await transaccion.get(referenciaMascota);

        if (!documentoMascota.exists()) {
            throw new Error("No se encontró la mascota.");
        }

        const mascota = documentoMascota.data();
        const cambiaMascota = estado !== "Rechazada" || solicitud.estado === "Aprobada";

        if (solicitud.estado === "Aprobada" && mascota.solicitudAprobadaId !== id) {
            throw new Error("Esta solicitud no coincide con la adopción en proceso. Actualiza la pantalla.");
        }

        if (estado === "Aprobada") {
            if (solicitud.estado !== "Pendiente" || mascota.estadoAdopcion !== "Disponible" || mascota.activo === false) {
                throw new Error("La mascota ya tiene una adopción en proceso o la solicitud ya fue evaluada. Actualiza la pantalla.");
            }
        } else if (estado === "Concretada") {
            if (solicitud.estado !== "Aprobada" || mascota.solicitudAprobadaId !== id) {
                throw new Error("Solo se puede concretar la solicitud aprobada de esta mascota.");
            }
        } else if (!["Pendiente", "Aprobada"].includes(solicitud.estado)) {
            throw new Error("La solicitud ya fue resuelta. Actualiza la pantalla.");
        }

        const pendientes = [];

        // Todas las lecturas ocurren antes de escribir. Si alguien evalúa
        // otra solicitud durante el cierre, la transacción vuelve a leerla.
        for (const otra of otrasSolicitudes) {
            const actual = await transaccion.get(otra.referencia);

            if (actual.exists() && actual.data().estado === "Pendiente") {
                pendientes.push({ ...otra, datos: actual.data() });
            }
        }

        const cambios = {
            estado: estado,
            observacionesAlbergue: observaciones,
            fechaRespuesta: serverTimestamp()
        };

        if (estado === "Concretada") {
            cambios.fechaAdopcion = serverTimestamp();
        }

        transaccion.update(referencia, cambios);

        if (cambiaMascota) {
            let estadoMascota = "Disponible";
            let solicitudAprobadaId = "";

            if (estado === "Aprobada") {
                estadoMascota = "En proceso";
                solicitudAprobadaId = id;
            }

            if (estado === "Concretada") {
                estadoMascota = "Adoptada";
                solicitudAprobadaId = id;
            }

            transaccion.update(referenciaMascota, {
                estadoAdopcion: estadoMascota,
                solicitudAprobadaId: solicitudAprobadaId
            });
        }

        transaccion.set(aviso, {
            userId: solicitud.adoptanteUserId,
            titulo: "Solicitud " + estado.toLowerCase(),
            mensaje: mascota.nombre + ": " + (observaciones || "El refugio actualizó tu solicitud."),
            tipo: estado === "Concretada" ? "Adopcion" : "Solicitud",
            leido: false,
            fechaCreacion: serverTimestamp()
        });

        for (const pendiente of pendientes) {
            transaccion.update(pendiente.referencia, {
                estado: "Rechazada",
                observacionesAlbergue: "La mascota fue adoptada por otro solicitante.",
                fechaRespuesta: serverTimestamp()
            });

            transaccion.set(pendiente.aviso, {
                userId: pendiente.datos.adoptanteUserId,
                titulo: "Tu solicitud se cerró",
                mensaje: mascota.nombre + " fue adoptada por otra persona. Puedes revisar las demás mascotas disponibles.",
                tipo: "Solicitud",
                leido: false,
                fechaCreacion: serverTimestamp()
            });
        }

        return solicitud;
    });
}

export async function evaluarSolicitud(id, estado, observacionesAlbergue) {

    if (!["Aprobada", "Rechazada"].includes(estado)) {
        throw new Error("El estado indicado no es válido.");
    }

    const observaciones = (observacionesAlbergue || "").trim();

    if (estado === "Rechazada" && observaciones === "") {
        throw new Error("Debes registrar el motivo del rechazo.");
    }

    await cambiarSolicitudConMascota(id, estado, observaciones);
}

export async function concretarAdopcion(id) {

    const documento = await getDoc(doc(db, "solicitudes_adopcion", id));

    if (!documento.exists()) {
        throw new Error("No se encontró la solicitud.");
    }

    const solicitud = documento.data();
    const resultado = await getDocs(query(
        collection(db, "solicitudes_adopcion"),
        where("albergueId", "==", solicitud.albergueId)
    ));

    const otras = resultado.docs
        .filter((otra) => otra.id !== id && otra.data().mascotaId === solicitud.mascotaId && otra.data().estado === "Pendiente")
        .map((otra) => ({ referencia: otra.ref, aviso: doc(collection(db, "notificaciones")) }));

    if (otras.length > 240) {
        throw new Error("Esta adopción requiere un cierre administrativo por el volumen de solicitudes.");
    }

    await cambiarSolicitudConMascota(id, "Concretada", "La adopción quedó registrada por el refugio.", otras);
}

// Una solicitud aprobada puede no terminar en adopción: el adoptante
// desiste o la visita no resulta. El refugio la cierra con un motivo y la
// mascota vuelve a Disponible, para que las demás solicitudes pendientes
// puedan evaluarse. Sin esto la mascota quedaba En proceso para siempre.
export async function desistirAdopcion(id, motivo) {

    if (!motivo || motivo.trim() === "") {
        throw new Error("Registra el motivo por el que la adopción no se concretó.");
    }

    const solicitud = await getDoc(doc(db, "solicitudes_adopcion", id));

    if (!solicitud.exists() || solicitud.data().estado !== "Aprobada") {
        throw new Error("Solo se puede cerrar así una solicitud aprobada.");
    }

    await cambiarSolicitudConMascota(id, "Rechazada", motivo.trim());
}

export async function obtenerAdopcionesConcretadas(adoptanteUserId) {

    const solicitudes = await obtenerSolicitudesPorAdoptante(
        adoptanteUserId
    );

    const concretadas = [];

    for (const solicitud of solicitudes) {

        if (solicitud.estado === "Concretada") {
            concretadas.push(solicitud);
        }
    }

    return concretadas;
}

// Supervisión: el administrador ve todas las solicitudes, pero no las
// evalúa. La decisión es del refugio, que es quien entrega al animal; las
// reglas de Firestore no le permiten a la administración cambiar su estado.
export async function obtenerSolicitudesAdmin() {
    const resultado = await getDocs(collection(db, "solicitudes_adopcion"));
    return resultado.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    }));
}
