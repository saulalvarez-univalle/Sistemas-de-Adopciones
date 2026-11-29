// Corrige las fotos y la raza de las mascotas de demostración publicadas,
// según pruebas/correcciones-demo.json.
//
// Por qué existe: muchas mascotas del primer lote mezclaban fotos de
// animales distintos (o compartían fotos con otras mascotas) y tenían raza
// "Sin especificar". El plan deja en cada una solo las fotos del mismo
// animal y una raza simple: el nombre de la raza si se ve claramente, o
// Mestizo / Mestiza.
//
// Escribe en el sistema HOSTEADO sin saltarse las reglas: inicia sesión con
// la cuenta de administración, que según firestore.rules puede editar
// cualquier mascota (también las del refugio suspendido de Montero).
//
// Uso (desde la carpeta del proyecto):
//   npm run corregir:demo -- --probar   solo muestra qué cambiaría
//   npm run corregir:demo               aplica los cambios
//
// Solo toca raza, fotosUrls y (si el plan lo indica) sexo, y solo si
// difieren del plan: se puede repetir sin efecto.

import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";

const SOLO_PROBAR = process.argv.includes("--probar");

const CORREO_ADMIN = process.argv
    .find((argumento) => argumento.startsWith("--correo="))
    ?.slice("--correo=".length) || "admin@redhuella.test";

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

function mismasFotos(a = [], b = []) {
    return a.length === b.length && a.every((url, i) => url === b[i]);
}

async function principal() {

    const { mascotas } = JSON.parse(
        readFileSync(new URL("./correcciones-demo.json", import.meta.url), "utf8")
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

    const resumen = { cambiadas: 0, sinCambios: 0, errores: [] };

    for (const [id, plan] of Object.entries(mascotas)) {

        try {

            const referencia = doc(db, "mascotas", id);
            const actual = await getDoc(referencia);

            if (!actual.exists()) {
                throw new Error("no existe");
            }

            const datos = actual.data();
            const cambios = {};
            const detalle = [];

            if (datos.raza !== plan.raza) {
                cambios.raza = plan.raza;
                detalle.push("raza \"" + (datos.raza || "") + "\" → \"" + plan.raza + "\"");
            }

            // Solo Pipa: el pelaje tricolor es casi siempre de hembra.
            if (plan.sexo && datos.sexo !== plan.sexo) {
                cambios.sexo = plan.sexo;
                detalle.push("sexo " + datos.sexo + " → " + plan.sexo);
            }

            if (!mismasFotos(datos.fotosUrls, plan.fotosUrls)) {
                cambios.fotosUrls = plan.fotosUrls;
                detalle.push(
                    "fotos " + (datos.fotosUrls || []).length +
                    " → " + plan.fotosUrls.length
                );
            }

            if (detalle.length === 0) {
                resumen.sinCambios++;
                continue;
            }

            console.log("  " + plan.nombre + ": " + detalle.join(", "));

            if (!SOLO_PROBAR) {
                await updateDoc(referencia, cambios);
                resumen.cambiadas++;
            }

        } catch (error) {

            console.error("  " + plan.nombre + " (" + id + "): " + error.message);
            resumen.errores.push(plan.nombre);
        }
    }

    await signOut(auth);

    console.log("\nResumen" + (SOLO_PROBAR ? " (solo prueba, no se cambió nada)" : ""));
    console.log("  Cambiadas: " + resumen.cambiadas);
    console.log("  Ya estaban bien: " + resumen.sinCambios);

    if (resumen.errores.length > 0) {
        console.log("  Con error: " + resumen.errores.join(", "));
        process.exitCode = 1;
    }

    process.exit();
}

principal();
