// Publica en el sistema HOSTEADO las mascotas ficticias de
// pruebas/mascotas-demo.json, con sus fotos subidas a Cloudinary.
//
// A diferencia de sembrar-emulador.mjs, este script sí escribe en el
// proyecto real. Por eso no se salta nada: inicia sesión con la cuenta de
// cada refugio de demostración y crea la mascota igual que la pantalla
// "Mis mascotas", de modo que las reglas de Firestore deciden como con
// cualquier usuario (el refugio debe ser suyo, estar verificado y activo).
//
// Uso (desde la carpeta del proyecto):
//   npm run publicar:demo -- --probar   solo comprueba accesos y fotos
//   npm run publicar:demo               publica
//
// Pide la contraseña de las cuentas de demostración (la del archivo
// privado de accesos). No se guarda en ningún lado.
// Si una mascota con el mismo nombre ya existe en ese refugio, la salta:
// se puede volver a ejecutar sin duplicar nada.

import { readFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline";

import { initializeApp } from "firebase/app";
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
    addDoc,
    serverTimestamp
} from "firebase/firestore";

const SOLO_PROBAR = process.argv.includes("--probar");

// Con --emuladores el script apunta a los emuladores locales y al proyecto
// "demo-redhuella" (npm run emuladores + npm run sembrar). Sirve para
// probarlo sin tocar el proyecto real; las fotos no se suben a Cloudinary.
const EN_EMULADORES = process.argv.includes("--emuladores");

const ARCHIVO_PLAN = process.argv
    .find((argumento) => argumento.startsWith("--plan="))
    ?.slice("--plan=".length);

// Misma regla que calcularCategoriaEdad (mascotaService.js). No se importa
// porque ese archivo carga la configuración de Vite, que Node no tiene.
function calcularCategoriaEdad(edadAproximada) {

    const edad = Number(edadAproximada);

    if (edad < 1) {
        return "Cachorro";
    }

    if (edad < 3) {
        return "Joven";
    }

    if (edad < 8) {
        return "Adulto";
    }

    return "Senior";
}

const CARPETA_FOTOS = new URL("./fotos-demo/catalogo/", import.meta.url);

// La configuración web de Firebase y de Cloudinary es pública por diseño
// (la seguridad la dan las reglas). Se lee de los mismos archivos que usa
// la aplicación para no tener dos copias que se desincronicen.
function leerValor(archivo, clave) {

    const texto = readFileSync(
        new URL("../src/services/" + archivo, import.meta.url),
        "utf8"
    );

    const encontrado = texto.match(
        new RegExp(clave + "[\\s\\S]*?\"([^\"]+)\"")
    );

    if (!encontrado) {
        throw new Error("No se encontró " + clave + " en " + archivo);
    }

    return encontrado[1];
}

const configuracion = {
    apiKey: leerValor("firebase.js", "apiKey:"),
    authDomain: leerValor("firebase.js", "authDomain:"),
    projectId: leerValor("firebase.js", "projectId:"),
    appId: leerValor("firebase.js", "appId:")
};

const CLOUD_NAME = leerValor("imagenService.js", "export const CLOUD_NAME =");
const UPLOAD_PRESET = leerValor("imagenService.js", "export const UPLOAD_PRESET =");

// Misma comparación por nombre que cargarCatalogo: los IDs de especies del
// proyecto real son aleatorios, y hay una "Hamster" duplicada inactiva.
function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .trim()
        .toLowerCase();
}

function pedirClave() {

    return new Promise((resolver) => {

        const lector = createInterface({
            input: process.stdin,
            output: process.stdout
        });

        // Oculta lo que se escribe.
        lector._writeToOutput = (texto) => {
            if (texto.includes("Contraseña")) {
                process.stdout.write(texto);
            }
        };

        lector.question(
            "Contraseña de las cuentas de demostración: ",
            (clave) => {
                lector.close();
                process.stdout.write("\n");
                resolver(clave);
            }
        );
    });
}

async function subirFoto(nombreArchivo) {

    if (EN_EMULADORES) {
        return "/imagenes/especies/perro-1.jpg";
    }

    const ruta = new URL(nombreArchivo, CARPETA_FOTOS);

    const formulario = new FormData();

    formulario.append(
        "file",
        new Blob([readFileSync(ruta)], { type: "image/jpeg" }),
        nombreArchivo
    );
    formulario.append("upload_preset", UPLOAD_PRESET);

    const respuesta = await fetch(
        "https://api.cloudinary.com/v1_1/" + CLOUD_NAME + "/image/upload",
        { method: "POST", body: formulario }
    );

    const cuerpo = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            "Cloudinary rechazó " + nombreArchivo + ": " +
            (cuerpo?.error?.message || respuesta.status)
        );
    }

    return cuerpo.secure_url;
}

async function principal() {

    const plan = JSON.parse(
        readFileSync(
            ARCHIVO_PLAN || new URL("./mascotas-demo.json", import.meta.url),
            "utf8"
        )
    );

    // Antes de tocar nada, comprobar que están todas las fotos.
    const faltantes = plan.refugios
        .flatMap((refugio) => refugio.mascotas)
        .flatMap((mascota) => mascota.fotos)
        .filter((archivo) => !existsSync(new URL(archivo, CARPETA_FOTOS)));

    if (faltantes.length > 0) {
        console.error("Faltan fotos en pruebas/fotos-demo/catalogo/:", faltantes.join(", "));
        process.exit(1);
    }

    const app = initializeApp(
        EN_EMULADORES
            ? { ...configuracion, projectId: "demo-redhuella" }
            : configuracion
    );
    const auth = getAuth(app);
    const db = getFirestore(app);

    if (EN_EMULADORES) {
        connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
        connectFirestoreEmulator(db, "127.0.0.1", 8085);
    } else {
        console.log("Proyecto real: " + configuracion.projectId);
    }

    const clave = await pedirClave();

    const especies = (await getDocs(collection(db, "especies"))).docs
        .map((documento) => ({ id: documento.id, ...documento.data() }))
        .filter((especie) => especie.activo !== false);

    const resumen = { creadas: [], saltadas: [], errores: [] };

    for (const refugio of plan.refugios) {

        console.log("\n· " + refugio.correo);

        try {

            const sesion = await signInWithEmailAndPassword(
                auth,
                refugio.correo,
                clave
            );

            // El refugio de la cuenta debe ser el del plan. Si no, se
            // corrige el correo en mascotas-demo.json antes de seguir.
            const propios = await getDocs(query(
                collection(db, "albergues"),
                where("userId", "==", sesion.user.uid)
            ));

            const albergue = propios.docs.find(
                (documento) => documento.id === refugio.albergueId
            );

            if (!albergue) {
                throw new Error(
                    "esta cuenta no es la responsable de " + refugio.albergueId
                );
            }

            const datosAlbergue = albergue.data();

            const existentes = await getDocs(query(
                collection(db, "mascotas"),
                where("albergueId", "==", refugio.albergueId)
            ));

            const nombresExistentes = existentes.docs.map(
                (documento) => normalizar(documento.data().nombre)
            );

            for (const mascota of refugio.mascotas) {

                if (nombresExistentes.includes(normalizar(mascota.nombre))) {
                    console.log("  " + mascota.nombre + ": ya existe, se salta");
                    resumen.saltadas.push(mascota.nombre);
                    continue;
                }

                const especie = especies.find(
                    (opcion) => normalizar(opcion.nombre) === normalizar(mascota.especie)
                );

                if (!especie) {
                    throw new Error("no existe la especie " + mascota.especie);
                }

                if (SOLO_PROBAR) {
                    console.log("  " + mascota.nombre + ": lista para publicar (" + especie.nombre + ")");
                    continue;
                }

                const fotosUrls = [];

                for (const archivo of mascota.fotos) {
                    fotosUrls.push(await subirFoto(archivo));
                }

                // Mismos campos que registrarMascota (mascotaService.js),
                // más las dos marcas que llevan los demás datos de demo.
                await addDoc(collection(db, "mascotas"), {
                    albergueId: refugio.albergueId,
                    nombre: mascota.nombre,
                    descripcion: mascota.descripcion,
                    especieId: especie.id,
                    raza: mascota.raza,
                    edadAproximada: mascota.edadAproximada,
                    edadCategoria: calcularCategoriaEdad(mascota.edadAproximada),
                    tamano: mascota.tamano,
                    sexo: mascota.sexo,
                    fotosUrls: fotosUrls,
                    departamentoId: datosAlbergue.departamentoId,
                    municipioId: datosAlbergue.municipioId,
                    estadoAdopcion: "Disponible",
                    solicitudAprobadaId: "",
                    activo: true,
                    esDemostracion: true,
                    loteDemo: plan.lote,
                    fechaRegistro: serverTimestamp()
                });

                console.log("  " + mascota.nombre + ": publicada");
                resumen.creadas.push(mascota.nombre);
            }

        } catch (error) {

            const motivo = error.code === "auth/invalid-credential"
                ? "correo o contraseña incorrectos (revisa el archivo privado de accesos)"
                : error.message;

            console.error("  Error: " + motivo);
            resumen.errores.push(refugio.correo + ": " + motivo);

        } finally {

            await signOut(auth);
        }
    }

    console.log("\nResumen");
    console.log("  Publicadas: " + (resumen.creadas.join(", ") || "ninguna"));
    console.log("  Ya existían: " + (resumen.saltadas.join(", ") || "ninguna"));

    if (resumen.errores.length > 0) {
        console.log("  Con error:");
        resumen.errores.forEach((linea) => console.log("    " + linea));
        process.exitCode = 1;
    }

    process.exit();
}

principal();
