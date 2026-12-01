import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail
} from "firebase/auth";

import {
    doc,
    setDoc,
    getDoc,
    serverTimestamp
} from "firebase/firestore";

import { auth, db } from "./firebase";


export async function registrarUsuario(
    nombreCompleto,
    email,
    telefono,
    rol,
    departamentoId,
    municipioId,
    password
) {

    const resultado = await createUserWithEmailAndPassword(
        auth,
        email,
        password
    );

    const usuario = resultado.user;

    await setDoc(doc(db, "users", usuario.uid), {

        uid: usuario.uid,

        nombreCompleto: nombreCompleto,

        email: email,

        telefono: telefono,

        rol: rol,

        departamentoId: departamentoId,

        municipioId: municipioId,

        fechaRegistro: serverTimestamp(),

        estadoCuenta: "Activo"

    });

    return usuario;
}


export async function iniciarSesion(email, password) {

    const resultado = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    const usuario = resultado.user;

    const documento = await getDoc(
        doc(db, "users", usuario.uid)
    );

    if (!documento.exists()) {
        await signOut(auth);
        throw new Error("No existe el perfil del usuario.");
    }

    const perfil = documento.data();

    // Antes la pantalla solo mostraba el error y la sesión de Firebase
    // quedaba abierta: escribiendo /panel en la barra de direcciones, la
    // cuenta suspendida entraba igual. Ahora la sesión se cierra aquí.
    if ((perfil.estadoCuenta || "Activo") !== "Activo") {

        await signOut(auth);

        const error = new Error(
            "Tu cuenta está suspendida. Comunícate con la administración."
        );

        error.code = "cuenta-suspendida";

        throw error;
    }

    return perfil;
}

export function observarSesion(alCambiar) {

    return onAuthStateChanged(auth, alCambiar);
}


export async function cerrarSesion() {

    await signOut(auth);

}


// Firebase envía el correo con el enlace para elegir una contraseña nueva.
// Por seguridad no informa si el correo existe o no.
export async function enviarRecuperacion(email) {

    await sendPasswordResetEmail(auth, email);
}
