import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline,
    useMap
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

import icono from "leaflet/dist/images/marker-icon.png";
import iconoSombra from "leaflet/dist/images/marker-shadow.png";

import "../styles/ver-ubicacion.css";

const iconoLugar = new L.Icon({
    iconUrl: icono,
    shadowUrl: iconoSombra,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});

// La posición de quien mira se dibuja distinta para no confundirla con el
// establecimiento.
const iconoPersona = L.divIcon({
    className: "ubicacion-persona",
    iconSize: [18, 18]
});

// Distancia en línea recta (fórmula del haversine). Es una referencia de
// cercanía, no la distancia por calles.
function distanciaKm(a, b) {

    const radio = 6371;
    const rad = (grados) => (grados * Math.PI) / 180;

    const dLat = rad(b[0] - a[0]);
    const dLng = rad(b[1] - a[1]);

    const h =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;

    return 2 * radio * Math.asin(Math.sqrt(h));
}

function Encuadre({ lugar, persona }) {

    const mapa = useMap();

    useEffect(() => {

        if (persona) {
            mapa.fitBounds([lugar, persona], { padding: [40, 40] });
        } else {
            mapa.setView(lugar, 16);
        }

    }, [mapa, lugar, persona]);

    return null;
}

// Observación de la defensa: el usuario no debe leer coordenadas ni salir
// a otra página para ver dónde queda un lugar. Este botón abre el mapa
// dentro del sistema, en una ventana emergente.
function VerUbicacion({
    latitud,
    longitud,
    titulo,
    direccion,
    textoBoton = "Ver ubicación",
    className = ""
}) {

    const [abierto, setAbierto] = useState(false);
    const [persona, setPersona] = useState(null);
    const [aviso, setAviso] = useState("");

    const lat = Number(latitud);
    const lng = Number(longitud);

    const valida = !isNaN(lat) && !isNaN(lng) && (lat !== 0 || lng !== 0);

    useEffect(() => {

        if (!abierto) {
            return;
        }

        function cerrarConEscape(evento) {
            if (evento.key === "Escape") {
                setAbierto(false);
            }
        }

        window.addEventListener("keydown", cerrarConEscape);

        return () => window.removeEventListener("keydown", cerrarConEscape);

    }, [abierto]);

    if (!valida) {
        return null;
    }

    const lugar = [lat, lng];

    function cerrar() {
        setAbierto(false);
        setPersona(null);
        setAviso("");
    }

    function mostrarDondeEstoy() {

        if (!navigator.geolocation) {
            setAviso("Este navegador no permite conocer tu ubicación.");
            return;
        }

        setAviso("Buscando tu ubicación...");

        navigator.geolocation.getCurrentPosition(
            (posicion) => {
                setPersona([
                    posicion.coords.latitude,
                    posicion.coords.longitude
                ]);
                setAviso("");
            },
            () => {
                setAviso(
                    "No se pudo obtener tu ubicación. Revisa el permiso del navegador."
                );
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }

    return (
        <>
            <button
                type="button"
                className={"ubicacion-boton " + className}
                onClick={(evento) => {
                    evento.stopPropagation();
                    setAbierto(true);
                }}
            >
                {textoBoton}
            </button>

            {/* Se monta en el body para que ninguna tarjeta con
                transformaciones o recortes la encierre. */}
            {abierto && createPortal(

                <div
                    className="ubicacion-fondo"
                    onClick={cerrar}
                >

                    <div
                        className="ubicacion-ventana"
                        role="dialog"
                        aria-modal="true"
                        aria-label={"Ubicación de " + (titulo || "este lugar")}
                        onClick={(evento) => evento.stopPropagation()}
                    >

                        <header className="ubicacion-cabecera">

                            <div>
                                <h2>{titulo || "Ubicación"}</h2>
                                {direccion && <p>{direccion}</p>}
                            </div>

                            <button
                                type="button"
                                className="ubicacion-cerrar"
                                onClick={cerrar}
                                aria-label="Cerrar mapa"
                            >
                                ×
                            </button>

                        </header>

                        <MapContainer
                            center={lugar}
                            zoom={16}
                            className="ubicacion-mapa"
                        >

                            <TileLayer
                                attribution="&copy; OpenStreetMap contributors"
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            <Marker position={lugar} icon={iconoLugar}>
                                <Popup>{titulo}</Popup>
                            </Marker>

                            {persona && (
                                <>
                                    <Marker position={persona} icon={iconoPersona}>
                                        <Popup>Tú estás aquí</Popup>
                                    </Marker>
                                    <Polyline
                                        positions={[persona, lugar]}
                                        pathOptions={{ dashArray: "6 8" }}
                                    />
                                </>
                            )}

                            <Encuadre lugar={lugar} persona={persona} />

                        </MapContainer>

                        <footer className="ubicacion-pie">

                            <button
                                type="button"
                                className="ubicacion-yo"
                                onClick={mostrarDondeEstoy}
                            >
                                Mostrar dónde estoy
                            </button>

                            {persona && (
                                <span>
                                    Estás a unos{" "}
                                    <strong>
                                        {distanciaKm(persona, lugar).toFixed(1)} km
                                    </strong>{" "}
                                    en línea recta.
                                </span>
                            )}

                            {aviso && <span>{aviso}</span>}

                        </footer>

                    </div>

                </div>,
                document.body
            )}
        </>
    );
}

export default VerUbicacion;
