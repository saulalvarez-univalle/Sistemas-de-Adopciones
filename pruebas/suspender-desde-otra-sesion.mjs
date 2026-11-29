// Prueba manual de "sesión abierta que queda suspendida".
//
// Con la aplicación abierta en el navegador como refugio3@redhuella.test,
// este script entra como admin@redhuella.test en OTRA sesión y aplica la
// misma suspensión que moderacionService (cuenta + registros públicos en
// un solo lote). El navegador del refugio debe cerrar la sesión solo.
//
// Uso: node pruebas/suspender-desde-otra-sesion.mjs [reactivar]

import { initializeApp, setLogLevel } from "firebase/app";
import { getAuth, connectAuthEmulator, signInWithEmailAndPassword } from "firebase/auth";
import {
    getFirestore, connectFirestoreEmulator, collection, doc, getDocs,
    query, where, writeBatch, serverTimestamp
} from "firebase/firestore";

setLogLevel("silent");

const app = initializeApp({ apiKey: "demo", projectId: "demo-redhuella" });
const auth = getAuth(app);
connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
const db = getFirestore(app);
connectFirestoreEmulator(db, "127.0.0.1", 8085);

await signInWithEmailAndPassword(auth, "admin@redhuella.test", "Prueba123!");

const objetivo = await getDocs(query(collection(db, "users"), where("email", "==", "refugio3@redhuella.test")));
const uid = objetivo.docs[0].id;
const reactivar = process.argv[2] === "reactivar";

const lote = writeBatch(db);
lote.update(doc(db, "users", uid), reactivar
    ? { estadoCuenta: "Activo", fechaReactivacion: serverTimestamp() }
    : { estadoCuenta: "Suspendido", motivoSuspension: "Prueba de sesión abierta", fechaSuspension: serverTimestamp() });

for (const coleccion of ["albergues", "servicios", "alertas_perdidas"]) {
    const registros = await getDocs(query(collection(db, coleccion), where("userId", "==", uid)));
    registros.forEach((registro) => lote.update(registro.ref, { activo: reactivar }));
}

await lote.commit();
console.log(reactivar ? "refugio3 reactivado" : "refugio3 suspendido");
process.exit(0);
