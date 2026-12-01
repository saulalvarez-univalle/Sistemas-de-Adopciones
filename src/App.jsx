import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import RecuperarPassword from "./pages/RecuperarPassword";
import Panel from "./pages/Panel";

import DashboardAdmin from "./pages/admin/DashboardAdmin";
import SolicitudesAdopcionAdmin from "./pages/admin/SolicitudesAdopcionAdmin";

import ProtectedRoute from "./components/ProtectedRoute";

import AdminRoute from "./components/AdminRoute";

import Perfil from "./pages/Perfil";

import Albergue from "./pages/Albergue";

import GestionAlbergues from "./pages/GestionAlbergues";

import GestionEspecies from "./pages/admin/GestionEspecies";

import CargarDatos from "./pages/admin/CargarDatos";

import Navbar from "./components/Navbar";

import AvisoAlertas from "./components/AvisoAlertas";

import Refugios from "./pages/Refugios";

import Mascotas from "./pages/Mascotas";

import DetalleMascota from "./pages/DetalleMascota";

import MisMascotas from "./pages/MisMascotas";

import Favoritos from "./pages/Favoritos";

import SolicitudAdopcion from "./pages/SolicitudAdopcion";

import MisSolicitudes from "./pages/MisSolicitudes";

import MisAdopciones from "./pages/MisAdopciones";

import Servicios from "./pages/Servicios";

import Alertas from "./pages/Alertas";

import MiServicio from "./pages/MiServicio";

import GestionServicios from "./pages/admin/GestionServicios";

import SolicitudesAlbergue from "./pages/SolicitudesAlbergue";

import Notificaciones from "./pages/Notificaciones";

import Moderacion from "./pages/admin/Moderacion";

import Reportes from "./pages/admin/Reportes";

import GestionMascotas from "./pages/admin/GestionMascotas";

import VerificacionesPendientes from "./pages/admin/VerificacionesPendientes";

import NoEncontrada from "./pages/NoEncontrada";

function App() {
    return (
        <BrowserRouter>
        <Navbar />
        <AvisoAlertas />
            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/admin/verificaciones"
                    element={
                        <AdminRoute>
                            <VerificacionesPendientes />
                        </AdminRoute>
                    }
                />

                <Route path="/registro" element={<Registro />} />

                <Route path="/login" element={<Login />} />

                <Route path="/recuperar-password" element={<RecuperarPassword />} />

                <Route path="/panel" element={
                        <ProtectedRoute>
                            <Panel />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <DashboardAdmin />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/solicitudes"
                    element={
                        <AdminRoute>
                            <SolicitudesAdopcionAdmin />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/perfil"
                    element={
                        <ProtectedRoute>
                          <Perfil />
                        </ProtectedRoute>
                    }
                />

                <Route
                  path="/albergue"
                  element={
                      <ProtectedRoute>
                        <Albergue />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/gestion-albergues"
                  element={
                      <AdminRoute>
                        <GestionAlbergues />
                      </AdminRoute>
                  }
                />

                <Route
                  path="/gestion-especies"
                  element={
                      <AdminRoute>
                        <GestionEspecies />
                      </AdminRoute>
                  }
                />

                <Route path="/refugios" element={<Refugios />} />

                <Route
                  path="/cargar-datos"
                  element={
                      <AdminRoute>
                        <CargarDatos />
                      </AdminRoute>
                  }
                />

                <Route path="/servicios" element={<Servicios />} />

                <Route path="/alertas" element={<Alertas />} />

                <Route
                  path="/mi-servicio"
                  element={
                      <ProtectedRoute>
                        <MiServicio />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/gestion-servicios"
                  element={
                      <AdminRoute>
                        <GestionServicios />
                      </AdminRoute>
                  }
                />

                <Route path="/mascotas" element={<Mascotas />} />

                <Route path="/mascotas/:id" element={<DetalleMascota />} />

                <Route
                  path="/mis-mascotas"
                  element={
                      <ProtectedRoute>
                        <MisMascotas />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/favoritos"
                  element={
                      <ProtectedRoute>
                        <Favoritos />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/solicitar/:mascotaId"
                  element={
                      <ProtectedRoute>
                        <SolicitudAdopcion />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/mis-solicitudes"
                  element={
                      <ProtectedRoute>
                        <MisSolicitudes />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/mis-adopciones"
                  element={
                      <ProtectedRoute>
                        <MisAdopciones />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/solicitudes-albergue"
                  element={
                      <ProtectedRoute>
                        <SolicitudesAlbergue />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/notificaciones"
                  element={
                      <ProtectedRoute>
                        <Notificaciones />
                      </ProtectedRoute>
                  }
                />

                <Route
                  path="/moderacion"
                  element={
                      <AdminRoute>
                        <Moderacion />
                      </AdminRoute>
                  }
                />

                <Route
                  path="/reportes"
                  element={
                      <AdminRoute>
                        <Reportes />
                      </AdminRoute>
                  }
                />

                <Route
                  path="/gestion-mascotas"
                  element={
                      <AdminRoute>
                        <GestionMascotas />
                      </AdminRoute>
                  }
                />

                <Route path="*" element={<NoEncontrada />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;