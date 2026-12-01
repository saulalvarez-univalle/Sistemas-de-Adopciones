// Pruebas de las reglas de Firestore contra los emuladores locales.
//
// Cada caso inicia sesión con una cuenta ficticia distinta e intenta una
// operación real con el mismo SDK que usa la aplicación. Se compara el
// resultado (permitido o denegado) con lo que exige el diseño.
//
// Uso: con los emuladores encendidos (npm run emuladores),
//   npm run probar:reglas
//
// El script vuelve a sembrar los datos ficticios antes de empezar.

import { initializeApp, setLogLevel } from "firebase/app";

import {
    getAuth,
    connectAuthEmulator,
    signInWithEmailAndPassword
} from "firebase/auth";

import {
    getFirestore,
    connectFirestoreEmulator,
    collection,
    doc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    query,
    where,
    serverTimestamp,
    writeBatch
} from "firebase/firestore";

import { sembrar, CUENTAS, CLAVE_PRUEBA } from "./sembrar-emulador.mjs";

const CONFIG = {
    apiKey: "demo",
    projectId: "demo-redhuella",
    authDomain: "demo-redhuella.firebaseapp.com"
};

async function conectar(alias) {

    const app = initializeApp(CONFIG, alias + "-" + Math.random());

    const auth = getAuth(app);
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });

    const db = getFirestore(app);
    connectFirestoreEmulator(db, "127.0.0.1", 8085);

    if (alias !== "visitante") {
        await signInWithEmailAndPassword(auth, CUENTAS[alias].email, CLAVE_PRUEBA);
    }

    return { db, uid: auth.currentUser?.uid };
}

// Los rechazos esperados no tienen que ensuciar la salida.
setLogLevel("silent");

const resultados = [];

async function caso(descripcion, esperado, operacion) {

    let obtenido;

    try {
        await operacion();
        obtenido = "permitido";
    } catch (error) {
        obtenido = error.code === "permission-denied"
            ? "denegado"
            : "error: " + error.message;
    }

    const correcto = obtenido === esperado;

    resultados.push({ descripcion, esperado, obtenido, correcto });

    console.log(
        (correcto ? "  OK   " : "  FALLA") + "  " + descripcion +
        "  (esperado: " + esperado + ", obtenido: " + obtenido + ")"
    );
}

async function main() {

    const uid = await sembrar();

    const visitante = await conectar("visitante");
    const adoptante = await conectar("adoptante");
    const adoptante2 = await conectar("adoptante2");
    const refugio = await conectar("refugio");
    const refugio2 = await conectar("refugio2");
    const refugio3 = await conectar("refugio3");
    const servicio = await conectar("servicio");
    const admin = await conectar("admin");
    const superusuario = await conectar("superusuario");

    const solicitudes = (db) => collection(db, "solicitudes_adopcion");

    // Se retira a Michi para comprobar que no recibe solicitudes.
    await updateDoc(doc(refugio.db, "mascotas", "mas-michi"), {
        estadoAdopcion: "No disponible"
    });

    async function decidirConMascota(db, solicitudId, mascotaId, estado) {
        const lote = writeBatch(db);
        lote.update(doc(db, "solicitudes_adopcion", solicitudId), { estado: estado, observacionesAlbergue: "Prueba de consistencia" });
        lote.update(doc(db, "mascotas", mascotaId), {
            estadoAdopcion: estado === "Concretada" ? "Adoptada" : "En proceso",
            solicitudAprobadaId: solicitudId
        });
        await lote.commit();
    }

    function nuevaSolicitud(cuenta, mascotaId, albergueId, cambios = {}) {
        return addDoc(solicitudes(cuenta.db), {
            adoptanteUserId: cuenta.uid,
            mascotaId: mascotaId,
            albergueId: albergueId,
            datosSolicitante: { nombreCompleto: "Prueba" },
            estado: "Pendiente",
            observacionesAlbergue: "",
            fechaSolicitud: serverTimestamp(),
            ...cambios
        });
    }

    console.log("\nVisitante (sin sesión)");

    await caso("lee el listado de refugios", "permitido", () =>
        getDocs(collection(visitante.db, "albergues")));

    await caso("lee el catálogo de mascotas", "permitido", () =>
        getDocs(collection(visitante.db, "mascotas")));

    await caso("lee el perfil de un usuario", "denegado", () =>
        getDoc(doc(visitante.db, "users", uid.adoptante)));

    await caso("lista solicitudes de un refugio", "denegado", () =>
        getDocs(query(solicitudes(visitante.db), where("albergueId", "==", "alb-patitas"))));

    await caso("crea una solicitud", "denegado", () =>
        addDoc(solicitudes(visitante.db), { estado: "Pendiente" }));

    console.log("\nAdoptante: privacidad");

    await caso("lista TODAS las solicitudes del sistema", "denegado", () =>
        getDocs(solicitudes(adoptante.db)));

    await caso("lista sus propias solicitudes", "permitido", () =>
        getDocs(query(solicitudes(adoptante.db), where("adoptanteUserId", "==", adoptante.uid))));

    await caso("lista las solicitudes de otro adoptante", "denegado", () =>
        getDocs(query(solicitudes(adoptante.db), where("adoptanteUserId", "==", uid.adoptante2))));

    await caso("lista TODAS las notificaciones", "denegado", () =>
        getDocs(collection(adoptante.db, "notificaciones")));

    await caso("lista sus notificaciones", "permitido", () =>
        getDocs(query(collection(adoptante.db, "notificaciones"), where("userId", "==", adoptante.uid))));

    await caso("lista TODAS las denuncias", "denegado", () =>
        getDocs(collection(adoptante.db, "denuncias")));

    await caso("lista TODOS los favoritos", "denegado", () =>
        getDocs(collection(adoptante.db, "favoritos")));

    await caso("lee el perfil de otro usuario", "denegado", () =>
        getDoc(doc(adoptante.db, "users", uid.refugio)));

    console.log("\nAdoptante: su cuenta");

    await caso("edita su nombre y teléfono", "permitido", () =>
        updateDoc(doc(adoptante.db, "users", adoptante.uid), { nombreCompleto: "Ana Editada", telefono: "71111111" }));

    await caso("se asigna el rol Admin", "denegado", () =>
        updateDoc(doc(adoptante.db, "users", adoptante.uid), { rol: "Admin" }));

    await caso("cambia su propio estadoCuenta", "denegado", () =>
        updateDoc(doc(adoptante.db, "users", adoptante.uid), { estadoCuenta: "Suspendido" }));

    console.log("\nAdoptante: solicitudes");

    let solicitudAna;

    await caso("solicita una mascota disponible", "permitido", async () => {
        solicitudAna = await nuevaSolicitud(adoptante, "mas-luna", "alb-patitas");
    });

    let solicitudBruno;

    await caso("un segundo adoptante solicita la misma mascota", "permitido", async () => {
        solicitudBruno = await nuevaSolicitud(adoptante2, "mas-luna", "alb-patitas");
    });

    await caso("crea una solicitud ya Aprobada", "denegado", () =>
        nuevaSolicitud(adoptante, "mas-nube", "alb-colitas", { estado: "Aprobada" }));

    await caso("solicita una mascota no disponible", "denegado", () =>
        nuevaSolicitud(adoptante, "mas-michi", "alb-patitas"));

    await caso("solicita indicando un refugio que no es el de la mascota", "denegado", () =>
        nuevaSolicitud(adoptante, "mas-nube", "alb-patitas"));

    await caso("modifica la solicitud de otro adoptante", "denegado", () =>
        updateDoc(doc(adoptante.db, "solicitudes_adopcion", "sol-bruno-toby"), { estado: "Cancelada" }));

    await caso("un establecimiento solicita adoptar", "denegado", () =>
        nuevaSolicitud(servicio, "mas-luna", "alb-patitas"));

    console.log("\nRefugio: solo lo suyo");

    await caso("lista las solicitudes de su refugio", "permitido", () =>
        getDocs(query(solicitudes(refugio.db), where("albergueId", "==", "alb-patitas"))));

    await caso("lista las solicitudes de otro refugio", "denegado", () =>
        getDocs(query(solicitudes(refugio.db), where("albergueId", "==", "alb-colitas"))));

    await caso("cambia el adoptante de una solicitud recibida", "denegado", () =>
        updateDoc(doc(refugio.db, "solicitudes_adopcion", "sol-bruno-toby"), { adoptanteUserId: refugio.uid }));

    await caso("concreta una solicitud que sigue Pendiente", "denegado", () =>
        updateDoc(doc(refugio.db, "solicitudes_adopcion", "sol-bruno-toby"), { estado: "Concretada" }));

    await caso("aprueba una solicitud Pendiente", "permitido", () =>
        decidirConMascota(refugio.db, "sol-bruno-toby", "mas-toby", "Aprobada"));

    await caso("concreta una solicitud Aprobada", "permitido", () =>
        decidirConMascota(refugio.db, "sol-bruno-toby", "mas-toby", "Concretada"));

    await caso("no aprueba una solicitud sin reservar la mascota en el mismo lote", "denegado", () =>
        updateDoc(doc(refugio.db, "solicitudes_adopcion", solicitudAna.id), { estado: "Aprobada" }));

    await caso("no marca Adoptada a mano sin una solicitud concretada", "denegado", () =>
        updateDoc(doc(refugio.db, "mascotas", "mas-luna"), { estadoAdopcion: "Adoptada" }));

    await caso("aprueba a Ana para Luna", "permitido", async () => {
        await decidirConMascota(refugio.db, solicitudAna.id, "mas-luna", "Aprobada");
    });

    await caso("aprueba también a Bruno para Luna (ya En proceso)", "denegado", () =>
        updateDoc(doc(refugio.db, "solicitudes_adopcion", solicitudBruno.id), { estado: "Aprobada", observacionesAlbergue: "" }));

    await caso("rechaza a Bruno con motivo", "permitido", () =>
        updateDoc(doc(refugio.db, "solicitudes_adopcion", solicitudBruno.id), { estado: "Rechazada", observacionesAlbergue: "Otra persona fue aprobada." }));

    await caso("el adoptante cancela una solicitud ya aprobada", "denegado", () =>
        updateDoc(doc(adoptante.db, "solicitudes_adopcion", solicitudAna.id), { estado: "Cancelada" }));

    await caso("el administrador aprueba en nombre del refugio", "denegado", () =>
        updateDoc(doc(admin.db, "solicitudes_adopcion", solicitudAna.id), { estado: "Concretada" }));

    await caso("edita una mascota de otro refugio", "denegado", () =>
        updateDoc(doc(refugio.db, "mascotas", "mas-nube"), { nombre: "Robada" }));

    await caso("se vuelve visible cambiando activo", "denegado", () =>
        updateDoc(doc(refugio.db, "albergues", "alb-patitas"), { activo: false }));

    await caso("refugio pendiente se autoverifica", "denegado", () =>
        updateDoc(doc(refugio2.db, "albergues", "alb-pendiente"), { estadoVerificacion: "Verificado" }));

    await caso("refugio pendiente publica una mascota", "denegado", () =>
        addDoc(collection(refugio2.db, "mascotas"), {
            albergueId: "alb-pendiente", nombre: "X", estadoAdopcion: "Disponible", activo: true
        }));

    await caso("refugio verificado publica una mascota", "permitido", () =>
        addDoc(collection(refugio.db, "mascotas"), {
            albergueId: "alb-patitas", nombre: "Nueva", estadoAdopcion: "Disponible", activo: true
        }));

    console.log("\nAlertas y notificaciones");

    await caso("el dueño confirma que todavía busca (seguimiento mensual)", "permitido", () =>
        updateDoc(doc(adoptante.db, "alertas_perdidas", "ale-perdida"), { fechaConfirmacion: serverTimestamp() }));

    await caso("otra persona extiende el plazo de una alerta ajena", "denegado", () =>
        updateDoc(doc(adoptante2.db, "alertas_perdidas", "ale-perdida"), { fechaConfirmacion: serverTimestamp() }));

    await caso("el dueño cambia la zona de su alerta con el seguimiento", "denegado", () =>
        updateDoc(doc(adoptante.db, "alertas_perdidas", "ale-perdida"), { fechaConfirmacion: serverTimestamp(), zonaExtravio: "Otra" }));

    await caso("avisa al autor de una alerta con una notificación", "permitido", () =>
        addDoc(collection(adoptante2.db, "notificaciones"), {
            userId: uid.adoptante, tipo: "Alerta", titulo: "Novedades", mensaje: "La vi", enlace: "/alertas?mias=1", leido: false
        }));

    await caso("registra cuándo vio el muro de alertas", "permitido", () =>
        updateDoc(doc(adoptante.db, "users", uid.adoptante), { ultimaAlertaVista: serverTimestamp() }));

    await caso("el dueño cierra su alerta", "permitido", () =>
        updateDoc(doc(adoptante.db, "alertas_perdidas", "ale-perdida"), { estadoAlerta: "Resuelta" }));

    await caso("otra persona cierra una alerta ajena", "denegado", () =>
        updateDoc(doc(adoptante2.db, "alertas_perdidas", "ale-perdida"), { estadoAlerta: "Resuelta" }));

    console.log("\nTipos de servicio");

    await caso("el administrador agrega un tipo de servicio", "permitido", () =>
        addDoc(collection(admin.db, "categorias_servicio"), { nombre: "Hotel para mascotas", activo: true }));

    await caso("un establecimiento agrega un tipo de servicio", "denegado", () =>
        addDoc(collection(servicio.db, "categorias_servicio"), { nombre: "Spa", activo: true }));

    await caso("un visitante lee los tipos de servicio", "permitido", () =>
        getDocs(collection(visitante.db, "categorias_servicio")));

    console.log("\nAdministrador: límites");

    await caso("suspende a un adoptante", "permitido", () =>
        updateDoc(doc(admin.db, "users", uid.adoptante2), { estadoCuenta: "Suspendido", motivoSuspension: "Prueba" }));

    await caso("reactiva a un adoptante", "permitido", () =>
        updateDoc(doc(admin.db, "users", uid.adoptante2), { estadoCuenta: "Activo" }));

    await caso("suspende al Superusuario", "denegado", () =>
        updateDoc(doc(admin.db, "users", uid.superusuario), { estadoCuenta: "Suspendido" }));

    await caso("convierte a un adoptante en Admin", "denegado", () =>
        updateDoc(doc(admin.db, "users", uid.adoptante), { rol: "Admin" }));

    await caso("se asciende a Superusuario", "denegado", () =>
        updateDoc(doc(admin.db, "users", admin.uid), { rol: "Superusuario" }));

    await caso("lee todas las solicitudes (supervisión)", "permitido", () =>
        getDocs(solicitudes(admin.db)));

    await caso("lee todas las denuncias", "permitido", () =>
        getDocs(collection(admin.db, "denuncias")));

    console.log("\nSuperusuario");

    await caso("cambia el rol de una cuenta", "permitido", () =>
        updateDoc(doc(superusuario.db, "users", uid.servicio2), { rol: "Adoptante" }));

    console.log("\nSesión abierta que luego queda suspendida (refugio3)");

    await updateDoc(doc(admin.db, "users", uid.refugio3), {
        estadoCuenta: "Suspendido",
        motivoSuspension: "Prueba de suspensión"
    });

    await updateDoc(doc(admin.db, "albergues", "alb-colitas"), { activo: false });

    await caso("sigue leyendo su propio perfil (para saber que está suspendido)", "permitido", () =>
        getDoc(doc(refugio3.db, "users", refugio3.uid)));

    await caso("publica una mascota con la sesión vieja", "denegado", () =>
        addDoc(collection(refugio3.db, "mascotas"), {
            albergueId: "alb-colitas", nombre: "Y", estadoAdopcion: "Disponible", activo: true
        }));

    await caso("edita una de sus mascotas", "denegado", () =>
        updateDoc(doc(refugio3.db, "mascotas", "mas-rocco"), { nombre: "Cambio" }));

    await caso("edita los datos de su refugio", "denegado", () =>
        updateDoc(doc(refugio3.db, "albergues", "alb-colitas"), { descripcion: "Cambio" }));

    await caso("se reactiva a sí mismo", "denegado", () =>
        updateDoc(doc(refugio3.db, "users", refugio3.uid), { estadoCuenta: "Activo" }));

    await caso("un adoptante solicita una mascota del refugio suspendido", "denegado", () =>
        nuevaSolicitud(adoptante, "mas-nube", "alb-colitas"));

    await caso("el historial de mascotas del refugio suspendido se conserva (admin lo lee)", "permitido", async () => {
        const documento = await getDoc(doc(admin.db, "mascotas", "mas-rocco"));
        if (!documento.exists()) throw new Error("la mascota desapareció");
    });

    const fallas = resultados.filter((r) => !r.correcto);

    console.log(
        "\n" + (resultados.length - fallas.length) + " de " + resultados.length +
        " casos con el resultado esperado."
    );

    process.exit(fallas.length === 0 ? 0 : 1);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
