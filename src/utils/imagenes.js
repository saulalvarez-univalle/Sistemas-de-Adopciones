// Validaciones de imágenes, compartidas por los formularios.

const TIPOS_PERMITIDOS = [
    "image/jpeg",
    "image/jpg",
    "image/png"
];

const TAMANO_MAXIMO = 3 * 1024 * 1024;

export const MAXIMO_FOTOS_POR_MASCOTA = 5;

// Las fotografías se suben a Cloudinary (imagenService) o se registran
// por enlace a una imagen ya publicada. El plan Spark de Firebase no
// incluye Cloud Storage.
export function validarUrlImagen(url) {

    const direccion = (url || "").trim();

    if (direccion === "") {
        return "Ingresa el enlace de la imagen.";
    }

    if (direccion.length > 600) {
        return "El enlace es demasiado largo.";
    }

    if (
        !direccion.startsWith("https://") &&
        !direccion.startsWith("http://")
    ) {
        return "El enlace debe empezar con https://";
    }

    try {
        new URL(direccion);
    } catch {
        return "El enlace no tiene un formato válido.";
    }

    return "";
}

export function validarImagen(archivo) {

    if (!archivo) {
        return "No se seleccionó ninguna imagen.";
    }

    if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
        return "Solo se permiten imágenes en formato JPG o PNG.";
    }

    if (archivo.size > TAMANO_MAXIMO) {
        return "Cada imagen debe pesar menos de 3 MB.";
    }

    return "";
}
