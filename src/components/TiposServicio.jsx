import { useEffect, useState } from "react";

import {
    obtenerCategoriasServicio,
    crearCategoriaServicio,
    cambiarEstadoCategoria
} from "../services/categoriaServicioService";

import "../styles/tipos-servicio.css";

// Panel de la administración para ampliar los tipos de establecimiento
// (por ejemplo, hotel o guardería para mascotas) sin tocar el código.
function TiposServicio({ alCambiar }) {

    const [lista, setLista] = useState([]);
    const [nombre, setNombre] = useState("");
    const [abierto, setAbierto] = useState(false);
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {

        obtenerCategoriasServicio()
            .then(setLista)
            .catch((error) =>
                console.error("Error al cargar los tipos de servicio:", error)
            );

    }, []);

    async function recargar() {

        setLista(await obtenerCategoriasServicio());

        if (alCambiar) {
            alCambiar();
        }
    }

    async function agregar(evento) {

        evento.preventDefault();

        if (guardando) {
            return;
        }

        try {

            setGuardando(true);
            setError("");

            await crearCategoriaServicio(nombre);

            setNombre("");

            await recargar();

        } catch (error) {

            setError(error.message || "No se pudo agregar el tipo.");

        } finally {

            setGuardando(false);
        }
    }

    async function alternar(categoria) {

        try {

            setError("");

            await cambiarEstadoCategoria(categoria, !categoria.activo);

            await recargar();

        } catch (error) {

            console.error("Error al cambiar el tipo de servicio:", error);

            setError("No se pudo cambiar el estado del tipo.");
        }
    }

    const activos = lista.filter((categoria) => categoria.activo).length;

    return (
        <section className="tipos-servicio">

            <button
                type="button"
                className="tipos-servicio-titulo"
                onClick={() => setAbierto(!abierto)}
                aria-expanded={abierto}
            >
                <span>
                    Tipos de servicio
                    <small>{activos} activos</small>
                </span>
                <span aria-hidden="true">{abierto ? "−" : "+"}</span>
            </button>

            {abierto && (

                <div className="tipos-servicio-cuerpo">

                    <ul>
                        {lista.map((categoria) => (

                            <li key={categoria.nombre}>

                                <span
                                    className={
                                        categoria.activo
                                            ? "tipos-servicio-nombre"
                                            : "tipos-servicio-nombre tipos-servicio-inactivo"
                                    }
                                >
                                    {categoria.nombre}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => alternar(categoria)}
                                >
                                    {categoria.activo ? "Desactivar" : "Activar"}
                                </button>

                            </li>
                        ))}
                    </ul>

                    <form onSubmit={agregar}>

                        <label htmlFor="nuevo-tipo">
                            Nuevo tipo
                        </label>

                        <input
                            id="nuevo-tipo"
                            value={nombre}
                            maxLength={40}
                            placeholder="Por ejemplo: Hotel para mascotas"
                            onChange={(evento) => setNombre(evento.target.value)}
                        />

                        <button type="submit" disabled={guardando}>
                            Agregar
                        </button>

                    </form>

                    {error && <p className="tipos-servicio-error">{error}</p>}

                    <p className="tipos-servicio-nota">
                        Desactivar un tipo no afecta a los establecimientos que
                        ya lo usan; solo deja de ofrecerse en los registros nuevos.
                    </p>

                </div>
            )}

        </section>
    );
}

export default TiposServicio;
