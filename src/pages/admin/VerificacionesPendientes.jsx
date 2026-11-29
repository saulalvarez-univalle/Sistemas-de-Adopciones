import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerTodosLosAlbergues } from "../../services/albergueService";
import { obtenerTodosLosServicios } from "../../services/servicioService";
import "../../styles/admin.css";

export default function VerificacionesPendientes() {
    const [registros, setRegistros] = useState(null);
    const [error, setError] = useState("");
    useEffect(() => {
        let activo = true;
        Promise.all([obtenerTodosLosAlbergues(), obtenerTodosLosServicios()])
            .then(([refugios, servicios]) => {
                if (!activo) return;
                setRegistros([
                    ...refugios.map(r => ({ ...r, tipo: "Refugio", nombre: r.nombreRefugio, ruta: "/gestion-albergues" })),
                    ...servicios.map(r => ({ ...r, tipo: "Servicio", nombre: r.nombreComercio, ruta: "/gestion-servicios" }))
                ].filter(r => r.estadoVerificacion === "Pendiente_Verificacion"));
            })
            .catch(() => { if (activo) setError("No se pudieron cargar los pendientes. Vuelve a intentarlo."); });
        return () => { activo = false; };
    }, []);
    return <main className="admin-page"><section className="admin-container">
        <Link to="/admin">← Panel administrativo</Link>
        <header className="admin-header"><div className="admin-header-main">
            <h1>Pendientes de verificar</h1>
            <p>Revisa cada registro para verificarlo o rechazarlo indicando el motivo.</p>
        </div></header>
        {error && <p role="alert">{error}</p>}
        {!registros && !error && <p role="status">Cargando registros pendientes…</p>}
        {registros?.length === 0 && <p>No hay registros pendientes de verificación.</p>}
        <div className="admin-cards">{registros?.map(r => <article className="admin-card" key={r.tipo + r.id}>
            <span>{r.tipo}</span><h2>{r.nombre}</h2><p>{r.direccion}</p>
            <Link className="admin-card-button" to={`${r.ruta}?id=${encodeURIComponent(r.id)}`}>Revisar {r.tipo.toLowerCase()} →</Link>
        </article>)}</div>
    </section></main>;
}
