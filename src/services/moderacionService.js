import {
    collection,
    doc,
    getDocs,
    query,
    where,
    writeBatch,
    serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

import { crearNotificacion } from "./notificacionService";

// HU-25. Suspender o reactivar la cuenta responsable de un contenido.
//
// Una sola función para todos los lugares desde donde se modera (Gestión
// de refugios, Gestión de establecimientos y la bandeja de denuncias), para
// que la medida tenga siempre el mismo efecto:
//
//   1. users.estadoCuenta pasa a "Suspendido", con motivo y fecha. Con eso
//      las reglas de Firestore bloquean cualquier escritura de la cuenta,
//      aunque tenga una sesión abierta, y AuthContext cierra esa sesión.
//   2. Lo que esa cuenta tiene publicado deja de verse en público: su
//      refugio, su establecimiento y sus alertas pasan a activo: false. El
//      visitante no puede leer "users", así que esta copia es la única
//      forma de que una consulta pública sepa que el responsable está
//      suspendido.
//
// Todo va en un mismo lote (writeBatch): o se aplica completo o no se
// aplica nada. Nada se borra (RNF-08): al reactivar, "activo" vuelve a true
// y el motivo de la última suspensión queda como historial.

export function validarMotivoSuspension(motivo) {

    const texto = (motivo || "").trim();

    if (texto.length < 10) {
        throw new Error(
            "Escribe el motivo de la suspensión (al menos 10 caracteres)."
        );
    }

    return texto;
}

// Los registros públicos de la cuenta. Cada consulta usa un solo where()
// por userId, que no requiere índice compuesto.
async function registrosPublicosDe(userId) {

    const referencias = [];

    for (const coleccion of ["albergues", "servicios", "alertas_perdidas"]) {

        const resultado = await getDocs(
            query(
                collection(db, coleccion),
                where("userId", "==", userId)
            )
        );

        resultado.forEach((documento) => {
            referencias.push(documento.ref);
        });
    }

    return referencias;
}

export async function suspenderResponsable(userId, motivo) {

    const motivoLimpio = validarMotivoSuspension(motivo);

    const registros = await registrosPublicosDe(userId);

    const lote = writeBatch(db);

    lote.update(doc(db, "users", userId), {
        estadoCuenta: "Suspendido",
        motivoSuspension: motivoLimpio,
        fechaSuspension: serverTimestamp()
    });

    for (const referencia of registros) {

        lote.update(referencia, {
            activo: false,
            motivoSuspension: motivoLimpio,
            fechaSuspension: serverTimestamp()
        });
    }

    await lote.commit();

    await crearNotificacion({
        userId: userId,
        titulo: "Tu cuenta fue suspendida",
        mensaje:
            "Un administrador suspendió tu cuenta y lo que publicaste " +
            "dejó de verse en Red Huella. Motivo: " + motivoLimpio +
            ". Comunícate con la administración para resolverlo.",
        tipo: "Moderacion"
    });
}

export async function reactivarResponsable(userId) {

    const registros = await registrosPublicosDe(userId);

    const lote = writeBatch(db);

    lote.update(doc(db, "users", userId), {
        estadoCuenta: "Activo",
        fechaReactivacion: serverTimestamp()
    });

    for (const referencia of registros) {
        lote.update(referencia, { activo: true });
    }

    await lote.commit();

    await crearNotificacion({
        userId: userId,
        titulo: "Tu cuenta fue reactivada",
        mensaje:
            "Ya puedes iniciar sesión otra vez. Si tu refugio o " +
            "establecimiento está verificado, volvió a verse en público.",
        tipo: "Moderacion"
    });
}
