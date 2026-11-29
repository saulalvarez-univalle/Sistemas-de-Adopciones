import { createContext, useContext, useEffect, useState } from "react";

import { observarSesion, cerrarSesion } from "../services/authService";

import { escucharPerfil, cuentaEstaActiva } from "../services/userService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [usuarioFirebase, setUsuarioFirebase] = useState(null);
    const [perfil, setPerfil] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Mensaje para explicar por qué se cerró la sesión. Lo muestran el
    // inicio de sesión y la barra superior.
    const [avisoSesion, setAvisoSesion] = useState("");

    useEffect(() => {

        let detenerPerfil = null;

        function dejarDeEscuchar() {

            if (detenerPerfil) {
                detenerPerfil();
                detenerPerfil = null;
            }
        }

        const detenerSesion = observarSesion((usuario) => {

            dejarDeEscuchar();

            if (!usuario) {
                setUsuarioFirebase(null);
                setPerfil(null);
                setCargando(false);
                return;
            }

            // Mientras llega el perfil, las rutas protegidas muestran la
            // pantalla de carga en vez de decidir con datos incompletos.
            setCargando(true);
            setUsuarioFirebase(usuario);

            // El perfil se escucha en tiempo real: si la administración
            // suspende la cuenta mientras la persona está conectada, la
            // sesión se cierra en ese momento y no recién al volver a
            // entrar. Las reglas de Firestore ya bloquean sus escrituras;
            // esto evita que siga viendo pantallas que no puede usar.
            detenerPerfil = escucharPerfil(
                usuario.uid,
                (datos) => {

                    if (datos && !cuentaEstaActiva(datos)) {

                        dejarDeEscuchar();

                        setAvisoSesion(
                            "Tu sesión se cerró porque la cuenta fue " +
                            "suspendida. Comunícate con la administración."
                        );

                        cerrarSesion();
                        return;
                    }

                    setPerfil(datos);
                    setCargando(false);
                },
                (error) => {

                    console.error("Error al obtener el perfil:", error);

                    setPerfil(null);
                    setCargando(false);
                }
            );
        });

        return () => {
            dejarDeEscuchar();
            detenerSesion();
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{
                usuarioFirebase,
                perfil,
                cargando,
                avisoSesion,
                limpiarAvisoSesion: () => setAvisoSesion("")
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
