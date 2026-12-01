import {
    collection,
    addDoc,
    getDocs,
    updateDoc,
    doc
} from "firebase/firestore";

import { db } from "./firebase";

// RNF-10: los tipos de establecimiento los administra la administración,
// igual que las especies. Estas tres existen desde el inicio y no
// necesitan documento; un documento con el mismo nombre y activo: false
// las oculta. Los tipos nuevos (por ejemplo, un hotel para mascotas) se
// guardan en la colección categorias_servicio.
export const CATEGORIAS_BASE = [
    "Veterinaria",
    "Tienda de mascotas",
    "Peluquería canina y felina"
];

function normalizar(nombre) {
    return (nombre || "")
        .trim()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase();
}

// Lista completa para la administración: base y agregadas, con su estado.
export async function obtenerCategoriasServicio() {

    const resultado = await getDocs(collection(db, "categorias_servicio"));

    const guardadas = resultado.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    }));

    const lista = CATEGORIAS_BASE.map((nombre) => {

        const registro = guardadas.find(
            (categoria) => normalizar(categoria.nombre) === normalizar(nombre)
        );

        return {
            id: registro?.id || null,
            nombre: nombre,
            activo: registro ? registro.activo !== false : true,
            base: true
        };
    });

    for (const categoria of guardadas) {

        const esBase = CATEGORIAS_BASE.some(
            (nombre) => normalizar(nombre) === normalizar(categoria.nombre)
        );

        if (!esBase) {
            lista.push({
                id: categoria.id,
                nombre: categoria.nombre,
                activo: categoria.activo !== false,
                base: false
            });
        }
    }

    return lista;
}

// Nombres que se ofrecen en los formularios y filtros.
export async function obtenerCategoriasActivas() {

    const lista = await obtenerCategoriasServicio();

    return lista
        .filter((categoria) => categoria.activo)
        .map((categoria) => categoria.nombre);
}

export async function crearCategoriaServicio(nombre) {

    const limpio = (nombre || "").trim();

    if (limpio.length < 3) {
        throw new Error("El nombre del tipo debe tener al menos 3 caracteres.");
    }

    const lista = await obtenerCategoriasServicio();

    if (lista.some((categoria) => normalizar(categoria.nombre) === normalizar(limpio))) {
        throw new Error("Ya existe un tipo de servicio con ese nombre.");
    }

    const resultado = await addDoc(collection(db, "categorias_servicio"), {
        nombre: limpio,
        activo: true
    });

    return resultado.id;
}

// Desactivar no borra nada (RNF-08): los establecimientos que ya usan el
// tipo lo conservan; solo deja de ofrecerse a los nuevos registros.
export async function cambiarEstadoCategoria(categoria, activo) {

    if (categoria.id) {

        await updateDoc(doc(db, "categorias_servicio", categoria.id), {
            activo: activo
        });

        return;
    }

    await addDoc(collection(db, "categorias_servicio"), {
        nombre: categoria.nombre,
        activo: activo
    });
}
