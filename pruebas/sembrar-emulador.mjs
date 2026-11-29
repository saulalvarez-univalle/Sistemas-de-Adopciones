// Carga datos FICTICIOS en los emuladores locales de Firebase.
//
// Solo funciona contra los emuladores (127.0.0.1) y el proyecto
// "demo-redhuella", que no existe en la nube: no puede tocar datos reales.
// Las cuentas usan el dominio reservado .test y nombres inventados.
//
// Uso:
//   1. npm run emuladores        (en otra terminal)
//   2. npm run sembrar
//   3. npm run dev:emuladores
//
// Contraseña de todas las cuentas de prueba: la constante CLAVE_PRUEBA.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PROYECTO = "demo-redhuella";
const AUTH = "http://127.0.0.1:9099";
const FIRESTORE = "http://127.0.0.1:8085";

export const CLAVE_PRUEBA = "Prueba123!";

// "Bearer owner" es la credencial especial del emulador que se salta las
// reglas: sirve para preparar el escenario, nunca para las pruebas.
const CABECERAS_DUENO = {
    "Content-Type": "application/json",
    Authorization: "Bearer owner"
};

function leerJson(nombre) {
    const ruta = new URL("../datos-semilla/" + nombre, import.meta.url);
    return JSON.parse(readFileSync(ruta, "utf8"));
}

// Convierte un valor de JavaScript al formato de la API REST de Firestore.
function aValor(valor) {

    if (valor === null) {
        return { nullValue: null };
    }

    if (valor instanceof Date) {
        return { timestampValue: valor.toISOString() };
    }

    if (Array.isArray(valor)) {
        return { arrayValue: { values: valor.map(aValor) } };
    }

    if (typeof valor === "boolean") {
        return { booleanValue: valor };
    }

    if (typeof valor === "number") {
        return Number.isInteger(valor)
            ? { integerValue: String(valor) }
            : { doubleValue: valor };
    }

    if (typeof valor === "object") {
        return { mapValue: { fields: aCampos(valor) } };
    }

    return { stringValue: String(valor) };
}

function aCampos(objeto) {

    const campos = {};

    for (const [clave, valor] of Object.entries(objeto)) {
        campos[clave] = aValor(valor);
    }

    return campos;
}

async function escribir(coleccion, id, datos) {

    const url =
        FIRESTORE + "/v1/projects/" + PROYECTO +
        "/databases/(default)/documents/" + coleccion + "/" + id;

    const respuesta = await fetch(url, {
        method: "PATCH",
        headers: CABECERAS_DUENO,
        body: JSON.stringify({ fields: aCampos(datos) })
    });

    if (!respuesta.ok) {
        throw new Error(
            "No se pudo escribir " + coleccion + "/" + id + ": " +
            await respuesta.text()
        );
    }
}

async function crearCuenta(email) {

    const respuesta = await fetch(
        AUTH + "/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                password: CLAVE_PRUEBA,
                returnSecureToken: true
            })
        }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error("No se pudo crear " + email + ": " + JSON.stringify(datos));
    }

    return datos.localId;
}

async function vaciarEmuladores() {

    await fetch(
        FIRESTORE + "/emulator/v1/projects/" + PROYECTO +
        "/databases/(default)/documents",
        { method: "DELETE" }
    );

    await fetch(
        AUTH + "/emulator/v1/projects/" + PROYECTO + "/accounts",
        { method: "DELETE" }
    );
}

// Cuentas ficticias. La clave del objeto se usa como alias en las pruebas.
export const CUENTAS = {
    superusuario: { email: "superusuario@redhuella.test", nombre: "Superusuario de Prueba", rol: "Superusuario" },
    admin: { email: "admin@redhuella.test", nombre: "Administración de Prueba", rol: "Admin" },
    adoptante: { email: "adoptante@redhuella.test", nombre: "Ana Prueba Adoptante", rol: "Adoptante" },
    adoptante2: { email: "adoptante2@redhuella.test", nombre: "Bruno Prueba Adoptante", rol: "Adoptante" },
    refugio: { email: "refugio@redhuella.test", nombre: "Carla Prueba Refugio", rol: "Albergue/Refugio" },
    refugio2: { email: "refugio2@redhuella.test", nombre: "Diego Prueba Refugio", rol: "Albergue/Refugio" },
    refugio3: { email: "refugio3@redhuella.test", nombre: "Elena Prueba Refugio", rol: "Albergue/Refugio" },
    servicio: { email: "servicio@redhuella.test", nombre: "Fabio Prueba Servicio", rol: "Servicio" },
    servicio2: { email: "servicio2@redhuella.test", nombre: "Gabriela Prueba Servicio", rol: "Servicio" }
};

export async function sembrar() {

    await vaciarEmuladores();

    const ahora = new Date();

    // Catálogos base, los mismos de la carga inicial real.
    for (const nombre of ["departamentos", "municipios", "especies"]) {

        const datos = leerJson(nombre + ".json");

        for (const [id, documento] of Object.entries(datos)) {
            await escribir(nombre, id, documento);
        }
    }

    const uid = {};

    for (const [alias, cuenta] of Object.entries(CUENTAS)) {

        uid[alias] = await crearCuenta(cuenta.email);

        await escribir("users", uid[alias], {
            uid: uid[alias],
            nombreCompleto: cuenta.nombre,
            email: cuenta.email,
            telefono: "70000000",
            rol: cuenta.rol,
            departamentoId: "cochabamba",
            municipioId: "cochabamba",
            fotoPerfilUrl: "",
            fechaRegistro: ahora,
            estadoCuenta: "Activo"
        });
    }

    const baseRefugio = {
        descripcion: "Refugio ficticio creado para pruebas locales.",
        departamentoId: "cochabamba",
        municipioId: "cochabamba",
        direccion: "Av. de Prueba 123",
        telefonoContacto: "70000001",
        horariosAtencion: "Lunes a viernes, 9:00 a 17:00",
        logoUrl: "",
        activo: true,
        fechaSolicitud: ahora,
        motivoRechazo: ""
    };

    await escribir("albergues", "alb-patitas", {
        ...baseRefugio,
        userId: uid.refugio,
        nombreRefugio: "Refugio Patitas (prueba)",
        latitud: -17.3895,
        longitud: -66.1568,
        estadoVerificacion: "Verificado"
    });

    await escribir("albergues", "alb-pendiente", {
        ...baseRefugio,
        userId: uid.refugio2,
        nombreRefugio: "Hogar Pendiente (prueba)",
        latitud: -17.40,
        longitud: -66.16,
        estadoVerificacion: "Pendiente_Verificacion"
    });

    await escribir("albergues", "alb-colitas", {
        ...baseRefugio,
        userId: uid.refugio3,
        nombreRefugio: "Refugio Colitas (prueba)",
        latitud: -17.38,
        longitud: -66.15,
        estadoVerificacion: "Verificado"
    });

    const baseMascota = {
        descripcion: "Mascota ficticia para pruebas.",
        raza: "Mestizo",
        tamano: "Mediano",
        fotosUrls: ["/imagenes/perro-adopcion.jpg"],
        departamentoId: "cochabamba",
        municipioId: "cochabamba",
        estadoAdopcion: "Disponible",
        activo: true,
        fechaRegistro: ahora
    };

    const mascotas = [
        ["mas-luna", "alb-patitas", "Luna", "perro", 2, "Joven", "Hembra"],
        ["mas-toby", "alb-patitas", "Toby", "perro", 5, "Adulto", "Macho"],
        ["mas-michi", "alb-patitas", "Michi", "gato", 1, "Joven", "Macho"],
        ["mas-nube", "alb-colitas", "Nube", "gato", 0.5, "Cachorro", "Hembra"],
        ["mas-rocco", "alb-colitas", "Rocco", "perro", 9, "Senior", "Macho"]
    ];

    for (const [id, albergueId, nombre, especieId, edad, categoria, sexo] of mascotas) {

        await escribir("mascotas", id, {
            ...baseMascota,
            albergueId: albergueId,
            nombre: nombre,
            especieId: especieId,
            edadAproximada: edad,
            edadCategoria: categoria,
            sexo: sexo,
            fotosUrls: [
                especieId === "gato"
                    ? "/imagenes/gato-adopcion.jpg"
                    : "/imagenes/perro-adopcion.jpg"
            ]
        });
    }

    const datosSolicitante = {
        nombreCompleto: CUENTAS.adoptante2.nombre,
        telefono: "70000000",
        email: CUENTAS.adoptante2.email,
        departamentoId: "cochabamba",
        municipioId: "cochabamba",
        tipoVivienda: "Casa",
        tieneEspacioExterior: "Sí",
        otrasMascotas: "No",
        personasEnCasa: 3,
        experiencia: "Sí",
        motivacion: "Solicitud ficticia para probar el flujo."
    };

    await escribir("solicitudes_adopcion", "sol-bruno-toby", {
        adoptanteUserId: uid.adoptante2,
        mascotaId: "mas-toby",
        albergueId: "alb-patitas",
        datosSolicitante: datosSolicitante,
        estado: "Pendiente",
        observacionesAlbergue: "",
        fechaSolicitud: ahora
    });

    const baseServicio = {
        descripcion: "Establecimiento ficticio para pruebas.",
        serviciosOfrecidos: ["Consulta general", "Vacunas"],
        horarioAtencion: "Lunes a sábado, 8:00 a 20:00",
        telefono: "70000002",
        telefonoEmergencias: "",
        departamentoId: "cochabamba",
        municipioId: "cochabamba",
        direccion: "Calle Ficticia 45",
        fotoUrl: "",
        activo: true,
        motivoRechazo: "",
        fechaSolicitud: ahora
    };

    await escribir("servicios", "srv-vet", {
        ...baseServicio,
        userId: uid.servicio,
        categoria: "Veterinaria",
        nombreComercio: "Veterinaria Huellitas (prueba)",
        latitud: -17.392,
        longitud: -66.158,
        estadoVerificacion: "Verificado"
    });

    await escribir("servicios", "srv-pendiente", {
        ...baseServicio,
        userId: uid.servicio2,
        categoria: "Tienda de mascotas",
        nombreComercio: "Tienda Pendiente (prueba)",
        latitud: -17.395,
        longitud: -66.16,
        estadoVerificacion: "Pendiente_Verificacion"
    });

    await escribir("alertas_perdidas", "ale-perdida", {
        userId: uid.adoptante,
        tipoAlerta: "Perdida",
        nombreMascota: "Firulais (prueba)",
        especieId: "perro",
        descripcion: "Alerta ficticia para pruebas.",
        departamentoId: "cochabamba",
        municipioId: "cochabamba",
        zonaExtravio: "Zona de prueba",
        fechaSuceso: "2026-11-20",
        telefonoContacto: "70000003",
        fotoUrl: "",
        estadoAlerta: "Activa",
        fechaPublicacion: ahora
    });

    await escribir("denuncias", "den-colitas", {
        denuncianteUserId: uid.adoptante2,
        tipoContenido: "Albergue",
        contenidoReferenciaId: "alb-colitas",
        contenidoUserId: uid.refugio3,
        contenidoTitulo: "Refugio: Refugio Colitas (prueba)",
        motivo: "Información falsa o engañosa",
        observaciones: "Denuncia ficticia para probar la moderación.",
        estadoDenuncia: "Pendiente",
        resolucion: "",
        fechaDenuncia: ahora
    });

    return uid;
}

// Ejecución directa: node pruebas/sembrar-emulador.mjs
if (import.meta.url === pathToFileURL(process.argv[1]).href) {

    sembrar()
        .then(() => {
            console.log("Emuladores cargados con datos ficticios.");
            console.log("Cuentas: " + Object.values(CUENTAS).map((c) => c.email).join(", "));
        })
        .catch((error) => {
            console.error(error.message);
            process.exit(1);
        });
}
