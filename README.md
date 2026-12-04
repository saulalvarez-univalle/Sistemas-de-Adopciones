# Red Huella — Sistema de adopción de mascotas

Sistema web que reúne la adopción responsable de mascotas en los nueve
departamentos de Bolivia: catálogo de mascotas de refugios verificados,
solicitudes de adopción con seguimiento, directorio de refugios y
establecimientos con mapa, y alertas comunitarias de mascotas perdidas y
encontradas.

Proyecto de Sistemas I · Universidad Privada del Valle
Equipo: Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico
Docente: Ing. Christian Max Montaño Salvatierra

- Sistema publicado: https://sistema-de-adopciones-e8cf4.web.app
- Documento técnico: [docs/Documento_tecnico.md](docs/Documento_tecnico.md)
- Base de datos: [docs/Base_de_datos.md](docs/Base_de_datos.md)
- Manual de usuario (video): https://drive.google.com/file/d/1RBrogFRtvCSCB8cl051OBwr66nkiD1aP/view?usp=sharing

## Ejecutar

Requiere Node.js 20.19+ (rama 20), 22.13+ (rama 22) o 24 en adelante.

```bash
git clone https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones.git
cd Sistemas-de-Adopciones
npm install
npm run dev
```

El sistema queda en `http://localhost:5173`, conectado al proyecto de
Firebase del sistema publicado. No hace falta un archivo `.env`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila en `dist/` |
| `npm run lint` | Análisis estático |
| `npm run emuladores` | Emuladores de Firebase para probar sin datos reales (requiere Java 21) |
| `npm run sembrar` | Datos ficticios en los emuladores |
| `npm run probar:reglas` | Pruebas de las reglas de seguridad |
| `npm run dev:emuladores` | El sistema conectado a los emuladores |

Publicación, configuración de un proyecto de Firebase propio y el resto de
los comandos: ver el [documento técnico](docs/Documento_tecnico.md).

## Tecnologías

| Parte | Tecnología |
|---|---|
| Interfaz | React 19 + Vite, React Router 7 |
| Cuentas | Firebase Authentication |
| Datos | Cloud Firestore |
| Publicación | Firebase Hosting |
| Mapas | Leaflet + OpenStreetMap |
| Fotografías | Cloudinary |
| Móvil | Web instalable (PWA) y app Android para adoptantes (`android/`) |

## Estructura

```
src/pages/       Pantallas
src/components/  Piezas reutilizables
src/services/    Acceso a Firebase y lógica de negocio
src/context/     Sesión del usuario
src/utils/       Funciones sin estado
src/styles/      Estilos por pantalla
android/         App Android (Kotlin)
pruebas/         Pruebas de reglas y datos ficticios
docs/            Documentación
```
