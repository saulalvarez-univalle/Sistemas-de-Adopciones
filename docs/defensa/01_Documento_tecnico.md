# Red Huella - Documento técnico

Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico. Proyecto de Sistemas I, Universidad del Valle.

## Estado de esta entrega

La web publicada y GitHub main tienen como base el commit 33e231a. El conjunto nuevo de demostración ya está en Firebase. Las mejoras de código de esta entrega están preparadas en la rama local revision-integrada-demo, pendientes de autorización para publicar. Este documento distingue ambos estados para evitar entregar una versión que no coincida con el código.

Sistema: https://sistema-de-adopciones-e8cf4.web.app

Repositorio: https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones

## Archivos y función

| Carpeta o archivo | Función |
|---|---|
| src/pages y src/components | Pantallas y componentes React |
| src/services | Consultas, escrituras y reglas de negocio del cliente |
| src/context/AuthContext.jsx | Sesión y perfil del usuario |
| src/styles y src/index.css | Estilos y adaptación de la interfaz |
| public | Imágenes de la interfaz, iconos, manifiesto y service worker |
| datos-semilla | Departamentos, municipios y especies recomendadas |
| firestore.rules | Autorización en el servidor |
| firestore.indexes.json y firebase.json | Índices y configuración de publicación |
| android | Aplicación Kotlin y Compose para adoptantes |
| pruebas | Pruebas con emuladores y casos de verificación |
| docs/defensa | Documentación actualizada |

No se entregan node_modules, dist, cachés, respaldos de cuentas ni contraseñas en el repositorio. Las fotografías de demostración están en Cloudinary. Las contraseñas las administra Firebase Authentication, no Firestore.

## Herramientas utilizadas

React 19 y Vite 8 para la web; React Router para la navegación; Firebase Authentication para acceso; Cloud Firestore para datos; Firebase Hosting para publicación; Cloudinary para fotografías; Leaflet y OpenStreetMap para mapas. La PWA es la web instalable. La aplicación Android es un cliente diferente, hecho con Kotlin y Jetpack Compose.

## Instalación y ejecución desde una copia limpia

Se necesita Node compatible con Vite 8, npm y un navegador moderno. La compilación web se verificó con Node 25.8.1. Firebase CLI es necesaria para publicar. Java 21 y Android Studio son necesarios para las herramientas móviles y los emuladores.

```bash
git clone https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones.git
cd Sistemas-de-Adopciones
npm ci
npm run dev
```

Abrir la dirección que muestre Vite. La configuración pública de Firebase y Cloudinary tiene valores por defecto en src/services/firebase.js e imagenService.js. Un archivo .env.local puede sobrescribirlos. Nunca introducir claves privadas de servicio ni el secreto de Cloudinary en variables VITE_, porque se incluyen en el navegador.

Variables de configuración: VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_STORAGE_BUCKET, VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID, VITE_CLOUDINARY_CLOUD_NAME y VITE_CLOUDINARY_UPLOAD_PRESET.

La configuración candidata .env.production contiene VITE_MODO_DEMO=true para mostrar que el sitio es académico. No es una credencial. .env.emuladores conecta únicamente los emuladores locales.

## Compilar y verificar

```bash
npm run build
npm run lint
```

La compilación web es correcta. Lint mantiene 27 errores y 1 advertencia existentes. No se presenta ese resultado como una ejecución de lint exitosa. El paquete JavaScript supera 500 kB, una advertencia de tamaño que no impide compilar.

Pruebas locales disponibles:

```bash
npm run emuladores
npm run probar:reglas
npm run dev:emuladores
```

El proyecto de emuladores es demo-redhuella. Su semilla y contraseñas de prueba no corresponden a las 32 cuentas del sitio publicado. La suite local se actualizó a 58 casos; no se volvió a ejecutar en esta revisión porque el entorno restringió el servidor local. Como comprobaciones adicionales se ejecutaron 43 casos de las reglas candidatas en el simulador oficial y 8 comprobaciones del servicio real sobre datos ficticios. Los resultados se entregan por separado.

## Qué cambia en la versión candidata

Una transacción guarda la decisión del refugio, el estado de la mascota y los avisos. La mascota conserva solicitudAprobadaId. Al concretar, las demás solicitudes pendientes sobre el mismo animal se cierran en esa transacción. Las reglas candidatas comprueban con getAfter que ambos lados coincidan.

También se prepararon nombres legibles en los filtros de refugios, accesos directos del inicio al catálogo, filtros por especie desde esas tarjetas, ajuste del encuadre del mapa al filtrar, respeto de movimiento reducido, protección de cambios manuales sobre animales con adopciones y normalización de nombres de especies.

## Publicación, cuando se autorice

Integrar mediante Pull Request, actualizar main y publicar juntos el cliente y sus reglas:

```bash
npm run build
firebase deploy --project sistema-de-adopciones-e8cf4
```

Comprobar después acceso, catálogo, solicitudes, suspensión, reactivación y actualización de la PWA. La autorización de publicación de esta nueva revisión sigue pendiente. Los datos de demostración ya son visibles en la web existente.

## Móvil y límites comprobados

La PWA utiliza la misma web. Para Android, abrir la carpeta android en Android Studio. La copia candidata incorpora las versiones de dependencias de la rama que ya se había preparado para compilar y corrige el filtrado de refugios suspendidos y los nombres de especies. No se obtuvo un APK nuevo en esta revisión: Gradle no pudo iniciar su proceso local dentro del entorno restringido. No se afirma una prueba en dispositivo.

Las notificaciones ordinarias todavía las crea el cliente. Las colecciones públicas siguen siendo legibles mediante API aunque la interfaz oculte registros suspendidos. Eso es control de visibilidad, no confidencialidad. Los conteos se realizan en memoria. La prevención de solicitudes duplicadas depende de la comprobación del servicio y no es una garantía de unicidad frente a clientes modificados. No hay integración con SEDES ni verificación institucional real en estos datos.
