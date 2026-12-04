import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
    escucharAlertasActivas,
    recordarAlertasVencidas
} from "../services/alertaService";

import { cuentaEstaActiva } from "../services/userService";

import "../styles/aviso-alertas.css";

// Observación de la defensa: cuando alguien publica una mascota perdida o
// encontrada, todos los usuarios con sesión abierta se enteran en ese
// momento, como en una alerta comunitaria. El aviso aparece dentro de la
// página y, si el usuario dio permiso, también como notificación del
// sistema operativo (funciona con la web instalada como aplicación).
function AvisoAlertas() {

    const navigate = useNavigate();

    const { usuarioFirebase, perfil } = useAuth();

    const [aviso, setAviso] = useState(null);

    const conocidas = useRef(null);

    const uid = usuarioFirebase?.uid || null;
    const activa = perfil ? cuentaEstaActiva(perfil) : false;

    // Seguimiento mensual de las alertas propias.
    useEffect(() => {

        if (!uid || !activa) {
            return;
        }

        recordarAlertasVencidas(uid).catch((error) =>
            console.error("Error al revisar el plazo de las alertas:", error)
        );

    }, [uid, activa]);

    useEffect(() => {

        if (!uid) {
            return;
        }

        conocidas.current = null;

        function mostrar(alerta) {

            const titulo =
                alerta.tipoAlerta === "Perdida"
                    ? "Se perdió " + (alerta.nombreMascota || "una mascota")
                    : "Encontraron a " + (alerta.nombreMascota || "una mascota");

            const detalle = "Zona: " + (alerta.zonaExtravio || "sin indicar");

            setAviso({ id: alerta.id, titulo, detalle });

            if (
                !("Notification" in window) ||
                Notification.permission !== "granted"
            ) {
                return;
            }

            const opciones = {
                body: detalle,
                icon: alerta.fotoUrl || "/iconos/icono-192.png",
                tag: "alerta-" + alerta.id,
                data: { url: "/alertas?alerta=" + alerta.id }
            };

            // En Android el navegador solo permite avisos desde el service
            // worker; en escritorio también funciona directo.
            if ("serviceWorker" in navigator) {

                navigator.serviceWorker.ready
                    .then((registro) =>
                        registro.showNotification("Red Huella · " + titulo, opciones)
                    )
                    .catch((error) =>
                        console.warn("No se pudo mostrar el aviso:", error)
                    );

                return;
            }

            try {

                const notificacion = new Notification(
                    "Red Huella · " + titulo,
                    opciones
                );

                notificacion.onclick = () => {
                    window.focus();
                    navigate("/alertas?alerta=" + alerta.id);
                };

            } catch (error) {

                console.warn("No se pudo mostrar el aviso:", error);
            }
        }

        const cortar = escucharAlertasActivas((alertas) => {

            // La primera lectura solo registra lo que ya existía.
            if (conocidas.current === null) {
                conocidas.current = new Set(alertas.map((a) => a.id));
                return;
            }

            for (const alerta of alertas) {

                if (conocidas.current.has(alerta.id)) {
                    continue;
                }

                conocidas.current.add(alerta.id);

                if (alerta.userId === uid) {
                    continue;
                }

                mostrar(alerta);
            }
        });

        return cortar;

    }, [uid, navigate]);

    if (!aviso) {
        return null;
    }

    return (
        <div className="aviso-alerta" role="status">

            <span className="aviso-alerta-icono">!</span>

            <div className="aviso-alerta-texto">
                <strong>{aviso.titulo}</strong>
                <span>{aviso.detalle}</span>
            </div>

            <button
                type="button"
                className="aviso-alerta-ver"
                onClick={() => {
                    setAviso(null);
                    navigate("/alertas?alerta=" + aviso.id);
                }}
            >
                Ver alerta
            </button>

            <button
                type="button"
                className="aviso-alerta-cerrar"
                aria-label="Cerrar aviso"
                onClick={() => setAviso(null)}
            >
                ×
            </button>

        </div>
    );
}

export default AvisoAlertas;
