import {
    doc,
    getDoc,
    updateDoc,
    onSnapshot,
    serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

export async function obtenerPerfil(uid) {
    const referenciaUsuario = doc(db, "users", uid);

    const documento = await getDoc(referenciaUsuario);

    if (!documento.exists()) {
        throw new Error("No se encontró el perfil del usuario.");
    }

    return documento.data();
}

// Escucha el perfil en tiempo real. AuthContext lo usa para cerrar una
// sesión que ya estaba abierta cuando la administración suspende la
// cuenta: sin esto, la persona suspendida seguía navegando hasta que
// cerrara el navegador. Devuelve la función que detiene la escucha.
export function escucharPerfil(uid, alCambiar, alFallar) {

    return onSnapshot(
        doc(db, "users", uid),
        (documento) => {
            alCambiar(documento.exists() ? documento.data() : null);
        },
        alFallar
    );
}

// Un documento sin el campo se considera activo, igual que en las reglas.
export function cuentaEstaActiva(perfil) {

    return (perfil?.estadoCuenta || "Activo") === "Activo";
}

export async function actualizarPerfil(
    uid,
    nombreCompleto,
    telefono,
    departamentoId,
    municipioId,
    fotoPerfilUrl
) {
    const referenciaUsuario = doc(db, "users", uid);

    // RF-04. La fotografía es opcional: si no se envía, el campo queda
    // en cadena vacía y la interfaz muestra la inicial del nombre.
    await updateDoc(referenciaUsuario, {
        nombreCompleto: nombreCompleto,
        telefono: telefono,
        departamentoId: departamentoId,
        municipioId: municipioId,
        fotoPerfilUrl: fotoPerfilUrl || ""
    });
}

// Marca el momento en que el usuario revisó el muro de alertas. Las
// alertas publicadas después cuentan como nuevas en sus notificaciones.
export async function marcarAlertasVistas(uid) {

    await updateDoc(doc(db, "users", uid), {
        ultimaAlertaVista: serverTimestamp()
    });
}
