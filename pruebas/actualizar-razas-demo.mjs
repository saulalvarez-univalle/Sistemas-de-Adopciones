// Completa la raza de las mascotas de demostración que se publicaron con
// "Sin especificar" (pruebas/razas-demo.json).
//
// Escribe en el sistema HOSTEADO, así que no se salta las reglas: inicia
// sesión con la cuenta de administración, que según firestore.rules puede
// editar cualquier mascota. Así alcanza también a las del refugio
// suspendido (Montero), cuya cuenta ya no puede escribir.
//
// Uso (desde la carpeta del proyecto):
//   npm run razas:demo -- --probar   solo muestra qué cambiaría
//   npm run razas:demo               aplica los cambios
//
// Solo cambia el campo raza, y solo si está vacío o dice "Sin especificar":
// no pisa una raza que alguien haya corregido a mano, y se puede repetir.

import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";

const SOLO_PROBAR = process.argv.includes("--probar");

const CORREO_ADMIN = process.argv
    .find((argumento) => argumento.startsWith("--correo="))
    ?.slice("--correo=".length) || "admin@redhuella.test";

const SIN_RAZA = ["", "sin especificar", "no especificada"];

// Misma lectura de la configuración pública que publicar-mascotas-demo.mjs.
function leerValor(clave) {

    const texto = readFileSync(
        new URL("../src/services/firebase.js", import.meta.url),
        "utf8"
    );

    const encontrado = texto.match(
        new RegExp(clave + "[\\s\\S]*?\"([^\"]+)\"")
    );

    if (!encontrado) {
        throw new Error("No se encontró " + clave + " en firebase.js");
    }

    return encontrado[1];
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
            "Contraseña de " + CORREO_ADMIN + ": ",
            (clave) => {
                lector.close();
                process.stdout.write("\n");
                resolver(clave);
            }
        );
    });
}

async function principal() {

    const { razas } = JSON.parse(
        readFileSync(new URL("./razas-demo.json", import.meta.url), "utf8")
    );

    const app = initializeApp({
        apiKey: leerValor("apiKey:"),
        authDomain: leerValor("authDomain:"),
        projectId: leerValor("projectId:"),
        appId: leerValor("appId:")
    });

    const auth = getAuth(app);
    const db = getFirestore(app);

    console.log("Proyecto real: " + app.options.projectId);

    const clave = await pedirClave();

    const resumen = { cambiadas: 0, saltadas: [], errores: [] };

    try {

        await signInWithEmailAndPassword(auth, CORREO_ADMIN, clave);

    } catch (error) {

        console.error(
            error.code === "auth/invalid-credential"
                ? "Correo o contraseña incorrectos."
                : error.message
        );
        process.exit(1);
    }

    for (const [id, raza] of Object.entries(razas)) {

        try {

            const referencia = doc(db, "mascotas", id);
            const actual = await getDoc(referencia);

            if (!actual.exists()) {
                throw new Error("no existe");
            }

            const datos = actual.data();
            const razaActual = String(datos.raza || "").trim().toLowerCase();

            if (!SIN_RAZA.includes(razaActual)) {
                console.log("  " + datos.nombre + ": ya tiene \"" + datos.raza + "\", se salta");
                resumen.saltadas.push(datos.nombre);
                continue;
            }

            if (SOLO_PROBAR) {
                console.log("  " + datos.nombre + ": \"" + datos.raza + "\" → \"" + raza + "\"");
                continue;
            }

            await updateDoc(referencia, { raza });

            console.log("  " + datos.nombre + ": " + raza);
            resumen.cambiadas++;

        } catch (error) {

            console.error("  " + id + ": " + error.message);
            resumen.errores.push(id);
        }
    }

    await signOut(auth);

    console.log("\nResumen");
    console.log("  Cambiadas: " + resumen.cambiadas);
    console.log("  Ya tenían raza: " + (resumen.saltadas.join(", ") || "ninguna"));

    if (resumen.errores.length > 0) {
        console.log("  Con error: " + resumen.errores.join(", "));
        process.exitCode = 1;
    }

    process.exit();
}

principal();
