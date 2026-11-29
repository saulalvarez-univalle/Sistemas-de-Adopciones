// Fotografía ilustrativa por especie, para las mascotas que todavía no
// tienen fotos propias. Antes todas mostraban la misma imagen genérica,
// aunque fueran un conejo o un ave. Las fotos están en
// public/imagenes/especies con su autor y licencia en CREDITOS.md.

export const FOTO_GENERICA = "/imagenes/hero-mascota.png";

export const CREDITOS_FOTOS = "/imagenes/especies/CREDITOS.md";

// Se busca por el nombre de la especie y no por su ID: en producción los
// IDs de Perro y Gato son aleatorios y no coinciden con los de la semilla.
const ARCHIVO_POR_ESPECIE = {
    "perro": "perro",
    "gato": "gato",
    "conejo": "conejo",
    "cobayo": "cobayo",
    "hamster": "hamster",
    "ave domestica": "ave",
    "ave": "ave",
    "reptiles": "reptil",
    "reptil": "reptil"
};

// "Hámster" y "Hamster", "Ave doméstica" y "ave domestica" son la misma
// especie: se comparan sin tildes, en minúsculas y sin espacios de más.
function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .trim()
        .replace(/\s+/g, " ");
}

export function fotoPorEspecie(nombreEspecie, indice = 0) {

    if (typeof nombreEspecie !== "string" || indice < 0 || indice > 2) {
        return FOTO_GENERICA;
    }

    const archivo = ARCHIVO_POR_ESPECIE[normalizar(nombreEspecie)];

    if (!archivo) {
        return FOTO_GENERICA;
    }

    return "/imagenes/especies/" + archivo + "-" + (indice + 1) + ".jpg";
}
