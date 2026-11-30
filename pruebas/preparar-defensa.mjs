// Comprueba y deja listo el sistema HOSTEADO para el guion de defensa,
// según pruebas/defensa-plan.json.
//
// Por qué existe: los ensayos sobre el sistema publicado gastan datos (una
// adopción concretada no se deshace desde la interfaz, a propósito). Antes
// de cada ensayo y antes de la defensa este script revisa que todo lo que
// el guion usa esté como debe, y arregla lo que se puede arreglar con las
// mismas operaciones que la interfaz y bajo las mismas reglas de Firestore:
//
// - la mascota principal (Sol) Disponible; si quedó "En proceso" por un
//   ensayo, el refugio la devuelve con "La adopción no se concretó";
// - Ana sin solicitudes activas por Sol, Pimienta ni Nieve (cancela las
//   pendientes; las aprobadas las cierra el refugio);
// - Bruno con una solicitud pendiente por Sol (la crea si falta);
// - nada creado en un ensayo que el guion crea en vivo (Tofi se retira del
//   catálogo y la especie Hurón se deshabilita; el refugio y la
//   veterinaria de prueba se informan para rechazarlos a mano);
// - el refugio pendiente sigue pendiente y el que se suspende, activo.
//
// Uso (desde la carpeta del proyecto):
//   npm run preparar:defensa -- --probar   solo informa
//   npm run preparar:defensa               informa y arregla
//   ... -- --emuladores --plan=pruebas/defensa-plan-emuladores.json
//
// Pide la contraseña de las cuentas de demostración (archivo privado de
// accesos). No se guarda en ningún lado.

import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

import { initializeApp, deleteApp } from "firebase/app";
import {
    getAuth,
    connectAuthEmulator,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import {
    getFirestore,
    connectFirestoreEmulator,
    collection,
    query,
    where,
    getDocs,
    getDoc,
    doc,
    addDoc,
    updateDoc,
    runTransaction,
    serverTimestamp
} from "firebase/firestore";

const SOLO_PROBAR = process.argv.includes("--probar");
const EN_EMULADORES = process.argv.includes("--emuladores");

const ARCHIVO_PLAN = process.argv
    .find((argumento) => argumento.startsWith("--plan="))
    ?.slice("--plan=".length);

const plan = JSON.parse(readFileSync(
    ARCHIVO_PLAN || new URL("./defensa-plan.json", import.meta.url),
    "utf8"
));

function leerValor(clave) {
    const texto = readFileSync(new URL("../src/services/firebase.js", import.meta.url), "utf8");
    const encontrado = texto.match(new RegExp(clave + "[\\s\\S]*?\"([^\"]+)\""));
    if (!encontrado) {
        throw new Error("No se encontró " + clave + " en firebase.js");
    }
    return encontrado[1];
}

const configuracion = {
    apiKey: leerValor("apiKey:"),
    authDomain: leerValor("authDomain:"),
    projectId: EN_EMULADORES ? "demo-redhuella" : leerValor("projectId:"),
    appId: leerValor("appId:")
};

// Misma comparación por nombre que el resto de los scripts de demostración.
function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .trim()
        .toLowerCase();
}

function pedirClave(texto) {
    return new Promise((resolver) => {
        const lector = createInterface({ input: process.stdin, output: process.stdout });
        // Oculta lo que se escribe.
        lector._writeToOutput = (salida) => {
            if (salida.includes("Contraseña")) {
                process.stdout.write(salida);
            }
        };
        lector.question(texto, (clave) => {
            lector.close();
            process.stdout.write("\n");
            resolver(clave);
        });
    });
}

const informe = { bien: [], arreglado: [], aMano: [] };
const bien = (texto) => informe.bien.push(texto);
const arreglado = (texto) => informe.arreglado.push((SOLO_PROBAR ? "(se arreglaría) " : "") + texto);
const aMano = (texto) => informe.aMano.push(texto);

let contador = 0;

// Una app de Firebase por cuenta: así cada sesión queda separada.
async function conSesion(correo, clave, trabajo) {
    const app = initializeApp(configuracion, "sesion-" + (++contador));
    const auth = getAuth(app);
    const db = getFirestore(app);

    if (EN_EMULADORES) {
        connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
        connectFirestoreEmulator(db, "127.0.0.1", 8085);
    }

    try {
        const sesion = await signInWithEmailAndPassword(auth, correo, clave);
        return await trabajo(db, sesion.user.uid);
    } catch (error) {
        if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password" || error.code === "auth/user-not-found") {
            throw new Error("no se pudo entrar con " + correo + " (correo o contraseña incorrectos)");
        }
        throw error;
    } finally {
        await signOut(auth).catch(() => {});
        await deleteApp(app);
    }
}

async function todos(db, coleccion) {
    return (await getDocs(collection(db, coleccion))).docs
        .map((documento) => ({ id: documento.id, ...documento.data() }));
}

const ACTIVAS = ["Pendiente", "Aprobada"];

async function principal() {

    console.log(EN_EMULADORES ? "Emuladores: demo-redhuella" : "Proyecto real: " + configuracion.projectId);
    if (SOLO_PROBAR) {
        console.log("Modo prueba: solo se informa, no se cambia nada.");
    }

    const clave = await pedirClave("Contraseña de las cuentas de demostración: ");

    // 1. Revisión completa con la cuenta de administración.
    const estado = await conSesion(plan.cuentas.admin, clave, async (db) => {
        const [mascotas, albergues, servicios, especies, users] = await Promise.all([
            todos(db, "mascotas"),
            todos(db, "albergues"),
            todos(db, "servicios"),
            todos(db, "especies"),
            todos(db, "users")
        ]);
        const usuario = (correo) => users.find((u) => normalizar(u.email) === normalizar(correo));
        const refugio = albergues.find((a) => normalizar(a.nombreRefugio) === normalizar(plan.refugio));

        if (!refugio) {
            throw new Error("no existe el refugio " + plan.refugio);
        }

        const solicitudes = (await getDocs(query(
            collection(db, "solicitudes_adopcion"),
            where("albergueId", "==", refugio.id)
        ))).docs.map((d) => ({ id: d.id, ...d.data() }));

        return { mascotas, albergues, servicios, especies, refugio, solicitudes, ana: usuario(plan.cuentas.ana), bruno: usuario(plan.cuentas.bruno) };
    });

    const { mascotas, albergues, servicios, especies, refugio, solicitudes, ana, bruno } = estado;
    const delRefugio = (nombre) => mascotas.find((m) => m.albergueId === refugio.id && normalizar(m.nombre) === normalizar(nombre));

    if (!ana || !bruno) {
        throw new Error("no se encontraron las cuentas de Ana o de Bruno en users");
    }

    // 2. Mascota principal.
    const principalMascota = delRefugio(plan.mascotaPrincipal);

    if (!principalMascota) {
        aMano(plan.mascotaPrincipal + " no existe en " + plan.refugio + ".");
    } else if (principalMascota.estadoAdopcion === "Adoptada") {
        aMano(plan.mascotaPrincipal + " está Adoptada: no se deshace desde la interfaz. Elegir otra mascota en defensa-plan.json y en el guion.");
    } else if (principalMascota.activo === false) {
        aMano(plan.mascotaPrincipal + " está retirada del catálogo: reactivarla en Admin → Mascotas.");
    } else if (principalMascota.estadoAdopcion === "En proceso") {
        arreglado(plan.mascotaPrincipal + " estaba En proceso por un ensayo: el refugio la devuelve con \"La adopción no se concretó\".");
        if (!SOLO_PROBAR) {
            await conSesion(plan.cuentas.refugio, clave, (db) =>
                desistir(db, principalMascota.solicitudAprobadaId, "Ensayo de la defensa: la mascota vuelve a estar disponible."));
        }
    } else {
        bien(plan.mascotaPrincipal + " está Disponible en " + plan.refugio + " (" + (principalMascota.fotosUrls || []).length + " fotos).");
    }

    // 3. Ana sin solicitudes activas por las mascotas del guion.
    const mascotasDeAna = [plan.mascotaPrincipal, ...plan.otrasMascotasDeAna];
    const aCancelar = [];

    for (const nombre of mascotasDeAna) {
        const mascota = delRefugio(nombre);
        if (!mascota) {
            aMano(nombre + " no existe en " + plan.refugio + ".");
            continue;
        }
        if (nombre !== plan.mascotaPrincipal) {
            if (mascota.estadoAdopcion === "Disponible" && mascota.activo !== false) {
                bien(nombre + " está Disponible.");
            } else if (mascota.estadoAdopcion !== "En proceso") {
                aMano(nombre + " está " + (mascota.activo === false ? "retirada" : mascota.estadoAdopcion) + ".");
            }
        }
        const activas = solicitudes.filter((s) => s.mascotaId === mascota.id && s.adoptanteUserId === ana.id && ACTIVAS.includes(s.estado));
        if (activas.length === 0) {
            bien("Ana no tiene solicitudes activas por " + nombre + ".");
        }
        for (const solicitud of activas) {
            if (solicitud.estado === "Pendiente") {
                arreglado("Ana tenía una solicitud pendiente por " + nombre + ": se cancela.");
                aCancelar.push(solicitud.id);
            } else if (nombre !== plan.mascotaPrincipal) {
                arreglado("Ana tenía una solicitud aprobada por " + nombre + ": el refugio la cierra.");
                if (!SOLO_PROBAR) {
                    await conSesion(plan.cuentas.refugio, clave, (db) =>
                        desistir(db, solicitud.id, "Ensayo de la defensa: la mascota vuelve a estar disponible."));
                }
            }
        }
    }

    if (aCancelar.length > 0 && !SOLO_PROBAR) {
        await conSesion(plan.cuentas.ana, clave, async (db) => {
            for (const id of aCancelar) {
                await updateDoc(doc(db, "solicitudes_adopcion", id), { estado: "Cancelada" });
            }
        });
    }

    // 4. Bruno con una solicitud pendiente por la mascota principal.
    if (principalMascota && principalMascota.estadoAdopcion !== "Adoptada") {
        const deBruno = solicitudes.filter((s) => s.mascotaId === principalMascota.id && s.adoptanteUserId === bruno.id && s.estado === "Pendiente");
        if (deBruno.length > 0) {
            bien("Bruno tiene una solicitud pendiente por " + plan.mascotaPrincipal + ".");
        } else {
            arreglado("Bruno no tenía solicitud pendiente por " + plan.mascotaPrincipal + ": se crea.");
            if (!SOLO_PROBAR) {
                await conSesion(plan.cuentas.bruno, clave, (db, uid) => solicitarComoBruno(db, uid, principalMascota));
            }
        }
    }

    // 5. Lo que el guion crea en vivo no debe existir de un ensayo.
    for (const nombre of plan.noDebenExistir.mascotas) {
        const restos = mascotas.filter((m) => normalizar(m.nombre) === normalizar(nombre) && m.activo !== false);
        if (restos.length === 0) {
            bien("No hay una mascota " + nombre + " publicada.");
        }
        for (const resto of restos) {
            if (["En proceso", "Adoptada"].includes(resto.estadoAdopcion)) {
                aMano(nombre + " (de un ensayo) está " + resto.estadoAdopcion + ": cerrar su solicitud y darla de baja.");
                continue;
            }
            arreglado(nombre + " quedó publicado de un ensayo: se retira del catálogo.");
            if (!SOLO_PROBAR) {
                await conSesion(plan.cuentas.admin, clave, (db) => updateDoc(doc(db, "mascotas", resto.id), { activo: false }));
            }
        }
    }

    for (const nombre of plan.noDebenExistir.especies) {
        const especie = especies.find((e) => normalizar(e.nombre) === normalizar(nombre));
        if (!especie) {
            bien("La especie " + nombre + " no existe.");
        } else if (especie.activo === false) {
            bien("La especie " + nombre + " existe deshabilitada (de un ensayo): en el tramo 35 se muestra en lugar de agregarla.");
        } else {
            arreglado("La especie " + nombre + " quedó activa de un ensayo: se deshabilita.");
            if (!SOLO_PROBAR) {
                await conSesion(plan.cuentas.admin, clave, (db) => updateDoc(doc(db, "especies", especie.id), { activo: false }));
            }
        }
    }

    for (const nombre of plan.noDebenExistir.servicios) {
        const hay = servicios.filter((s) => normalizar(s.nombreComercio) === normalizar(nombre) && s.estadoVerificacion !== "Rechazado");
        if (hay.length === 0) {
            bien("No existe el establecimiento " + nombre + ".");
        } else {
            aMano(nombre + " ya existe (" + hay.map((s) => s.estadoVerificacion).join(", ") + "): rechazarlo en Admin → Establecimientos y usar otro correo en la defensa.");
        }
    }

    for (const nombre of plan.noDebenExistir.refugios) {
        const hay = albergues.filter((a) => normalizar(a.nombreRefugio) === normalizar(nombre) && a.estadoVerificacion !== "Rechazado");
        if (hay.length === 0) {
            bien("No existe el refugio " + nombre + ".");
        } else {
            aMano(nombre + " ya existe (" + hay.map((a) => a.estadoVerificacion).join(", ") + "): rechazarlo en Admin → Refugios y usar otro correo en la defensa.");
        }
    }

    // 6. Catálogo, refugio pendiente y refugio que se suspende.
    for (const nombre of plan.enCatalogo) {
        const mascota = mascotas.find((m) => normalizar(m.nombre) === normalizar(nombre));
        const suRefugio = mascota && albergues.find((a) => a.id === mascota.albergueId);
        if (mascota && mascota.activo !== false && mascota.estadoAdopcion === "Disponible" &&
            suRefugio?.estadoVerificacion === "Verificado" && suRefugio?.activo !== false) {
            bien(nombre + " se ve en el catálogo.");
        } else {
            aMano(nombre + " no se ve en el catálogo.");
        }
    }

    const pendiente = albergues.find((a) => normalizar(a.nombreRefugio) === normalizar(plan.refugioPendiente));
    if (pendiente?.estadoVerificacion === "Pendiente_Verificacion") {
        bien(plan.refugioPendiente + " está Pendiente de verificar.");
    } else {
        aMano(plan.refugioPendiente + " está " + (pendiente?.estadoVerificacion || "ausente") + ": en el tramo 30 solo se verifica la veterinaria.");
    }

    const suspendible = albergues.find((a) => normalizar(a.nombreRefugio) === normalizar(plan.refugioQueSeSuspende));
    if (suspendible?.estadoVerificacion === "Verificado" && suspendible?.activo !== false) {
        bien(plan.refugioQueSeSuspende + " está verificado y activo.");
    } else {
        aMano(plan.refugioQueSeSuspende + " no está activo: reactivarlo en Admin → Refugios (filtro \"Cuenta suspendida\").");
    }

    console.log("\nYa está bien:");
    informe.bien.forEach((linea) => console.log("  ✓ " + linea));
    console.log("\n" + (SOLO_PROBAR ? "Se arreglaría:" : "Arreglado:"));
    (informe.arreglado.length ? informe.arreglado : ["nada"]).forEach((linea) => console.log("  • " + linea));
    console.log("\nHay que hacerlo a mano:");
    (informe.aMano.length ? informe.aMano : ["nada"]).forEach((linea) => console.log("  ! " + linea));

    if (informe.aMano.length > 0) {
        process.exitCode = 1;
    }
    process.exit();
}

// "La adopción no se concretó": mismo cambio que desistirAdopcion
// (solicitudService.js). La solicitud aprobada pasa a Rechazada con el
// motivo, la mascota vuelve a Disponible y el adoptante recibe un aviso.
async function desistir(db, solicitudId, motivo) {
    const referencia = doc(db, "solicitudes_adopcion", solicitudId);
    const aviso = doc(collection(db, "notificaciones"));

    await runTransaction(db, async (transaccion) => {
        const solicitud = (await transaccion.get(referencia)).data();
        if (!solicitud || solicitud.estado !== "Aprobada") {
            throw new Error("la solicitud " + solicitudId + " no está aprobada");
        }
        const referenciaMascota = doc(db, "mascotas", solicitud.mascotaId);
        const mascota = (await transaccion.get(referenciaMascota)).data();

        transaccion.update(referencia, {
            estado: "Rechazada",
            observacionesAlbergue: motivo,
            fechaRespuesta: serverTimestamp()
        });
        transaccion.update(referenciaMascota, { estadoAdopcion: "Disponible", solicitudAprobadaId: "" });
        transaccion.set(aviso, {
            userId: solicitud.adoptanteUserId,
            titulo: "Solicitud rechazada",
            mensaje: mascota.nombre + ": " + motivo,
            tipo: "Solicitud",
            leido: false,
            fechaCreacion: serverTimestamp()
        });
    });
}

// Mismos campos que emitirSolicitud (solicitudService.js) y la pantalla
// de solicitud, con el perfil de Bruno.
async function solicitarComoBruno(db, uid, mascota) {
    const perfil = (await getDoc(doc(db, "users", uid))).data() || {};

    await addDoc(collection(db, "solicitudes_adopcion"), {
        adoptanteUserId: uid,
        mascotaId: mascota.id,
        albergueId: mascota.albergueId,
        datosSolicitante: {
            nombreCompleto: perfil.nombreCompleto || "",
            telefono: perfil.telefono || "",
            email: perfil.email || "",
            departamentoId: perfil.departamentoId || "",
            municipioId: perfil.municipioId || "",
            tipoVivienda: "Casa",
            tieneEspacioExterior: "Sí",
            otrasMascotas: "No",
            personasEnCasa: 4,
            experiencia: "He tenido mascotas antes",
            motivacion: plan.motivacionBruno
        },
        estado: "Pendiente",
        observacionesAlbergue: "",
        fechaSolicitud: serverTimestamp()
    });
}

principal().catch((error) => {
    console.error("\nNo se pudo completar: " + error.message);
    process.exit(1);
});
