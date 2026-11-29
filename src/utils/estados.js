// Cuatro conceptos distintos que la administración tiene que poder leer
// por separado, porque se confunden con facilidad:
//
//   - Estado de la cuenta (users.estadoCuenta): si la persona puede entrar.
//   - Verificación (estadoVerificacion): si la administración aprobó el
//     registro del refugio o del establecimiento.
//   - Visibilidad pública: el resultado de las dos anteriores. Se ve en
//     público solo si está verificado y la cuenta no está suspendida
//     (campo "activo", copia del estado de la cuenta).
//   - Estado de una publicación (mascotas.estadoAdopcion): Disponible, En
//     proceso, Adoptada o No disponible.

export const NOMBRES_VERIFICACION = {
    Pendiente_Verificacion: "Pendiente de revisión",
    Verificado: "Verificado",
    Rechazado: "Rechazado"
};

export function nombreVerificacion(estado) {
    return NOMBRES_VERIFICACION[estado] || "Pendiente de revisión";
}

// Devuelve si el registro se ve en público y, si no, por qué.
export function visibilidadPublica(registro) {

    if (!registro) {
        return { visible: false, motivo: "Registro inexistente" };
    }

    if (registro.activo === false) {
        return { visible: false, motivo: "Oculto: cuenta suspendida" };
    }

    if (registro.estadoVerificacion !== "Verificado") {
        return { visible: false, motivo: "Oculto: sin verificar" };
    }

    return { visible: true, motivo: "Visible en público" };
}

// Valores del filtro "Visibilidad" de las pantallas de administración.
export const OPCIONES_VISIBILIDAD = [
    { valor: "", texto: "Toda visibilidad" },
    { valor: "visible", texto: "Visibles en público" },
    { valor: "oculto", texto: "Ocultos" },
    { valor: "suspendido", texto: "Cuenta suspendida" }
];

export function cumpleFiltroVisibilidad(registro, filtro) {

    if (filtro === "") {
        return true;
    }

    if (filtro === "suspendido") {
        return registro.activo === false;
    }

    const { visible } = visibilidadPublica(registro);

    return filtro === "visible" ? visible : !visible;
}


// Nombres visibles. Los valores guardados ("Albergue/Refugio", "Servicio",
// "Albergue") se conservan para no romper datos ni reglas; en pantalla se
// usa siempre "Refugio" y "Establecimiento".
const NOMBRES_ROL = {
    "Albergue/Refugio": "Refugio",
    Servicio: "Establecimiento"
};

export function nombreRol(rol) {
    return NOMBRES_ROL[rol] || rol || "";
}

const NOMBRES_CONTENIDO = {
    Albergue: "Refugio",
    Servicio: "Establecimiento"
};

export function nombreTipoContenido(tipo) {
    return NOMBRES_CONTENIDO[tipo] || tipo || "";
}
