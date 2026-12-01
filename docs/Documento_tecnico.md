# Red Huella — Documento técnico

**Sistema web de adopción de mascotas para Bolivia**

- Proyecto de Sistemas I, Universidad Privada del Valle.
- Equipo: Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico.
- Docente: Ing. Christian Max Montaño Salvatierra.
- Fecha: diciembre de 2026.

| Recurso | Enlace |
|---|---|
| Repositorio (rama `main`) | https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones |
| Sistema publicado | https://sistema-de-adopciones-e8cf4.web.app |
| Proyecto de Firebase | `sistema-de-adopciones-e8cf4` |

---

## 1. Qué hace el sistema

Red Huella reúne en un solo sitio la adopción responsable de mascotas en
los nueve departamentos de Bolivia:

- **Catálogo de mascotas** publicado por refugios verificados, con filtros
  por ubicación, especie, edad, tamaño y sexo.
- **Solicitudes de adopción** con ficha de evaluación, que el refugio
  aprueba, rechaza o concreta, y que el adoptante sigue en línea.
- **Directorio de refugios y de establecimientos** (veterinarias, tiendas,
  peluquerías y los tipos que agregue la administración), con mapa.
- **Alertas comunitarias** de mascotas perdidas y encontradas, con aviso a
  todos los usuarios cuando se publica una.
- **Administración**: verificación de refugios y establecimientos,
  catálogos, denuncias, suspensión de cuentas y reportes.

| Rol | Cómo se obtiene | Qué hace |
|---|---|---|
| Visitante | Sin cuenta | Ve el catálogo, los refugios, los servicios y las alertas |
| Adoptante | Registro | Solicita adopciones, guarda favoritos, publica alertas |
| Albergue/Refugio | Registro y verificación de la administración | Publica mascotas y evalúa solicitudes |
| Servicio | Registro y verificación de la administración | Publica la ficha de su establecimiento |
| Admin | Lo asigna el Superusuario | Verifica, modera y administra catálogos |
| Superusuario | Se asigna en la consola de Firebase | Todo lo anterior y cambio de roles |

---

## 2. Qué se entrega

| Archivo o carpeta | Contenido |
|---|---|
| `Documento tecnico - Red Huella.pdf` | Este documento |
| `Documento de base de datos - Red Huella.pdf` | Colecciones, campos, relaciones y diagrama |
| Manual de usuario (video) | Recorrido completo del sistema por rol, como en la defensa |
| `Presentacion - Red Huella.pptx` / `.pdf` | Diapositivas de la defensa |
| `Red Huella - codigo fuente.zip` | Copia del repositorio en la versión entregada |
| Repositorio en GitHub | La misma versión, con su historial |

### Estructura del código fuente

```
Sistemas-de-Adopciones/
├── src/
│   ├── pages/          Pantallas (una por ruta) y pages/admin/ para la administración
│   ├── components/     Piezas reutilizables: barra, filtros, mapa, avisos
│   ├── services/       Única capa que accede a Firebase (una por colección)
│   ├── context/        Sesión del usuario (AuthContext)
│   ├── utils/          Funciones sin estado (fechas, estados, validaciones)
│   └── styles/         Una hoja de estilo por pantalla
├── public/             Iconos, imágenes, manifest y service worker (PWA)
├── android/            App Android nativa para adoptantes (Kotlin)
├── datos-semilla/      Departamentos, municipios y especies de Bolivia
├── pruebas/            Pruebas de reglas y datos ficticios para emuladores
├── docs/               Documento técnico, base de datos y diagrama
├── firestore.rules     Reglas de seguridad de la base de datos
├── firestore.indexes.json
├── firebase.json       Hosting, reglas y cabeceras de caché
└── package.json        Dependencias y comandos
```

Las pantallas nunca importan Firebase directamente: todo pasa por
`src/services/`. La carpeta `dist/` no se entrega; se genera con
`npm run build`.

---

## 3. Requisitos

| Programa | Versión | Para qué |
|---|---|---|
| Node.js | 20.19 o superior (probado con 25.8) | Instalar, ejecutar y compilar |
| npm | El que trae Node | Dependencias |
| Navegador | Chrome, Edge, Firefox o Safari actuales | Usar el sistema |
| Firebase CLI | 15.x (se usa con `npx firebase-tools`) | Publicar y usar emuladores |
| Java | 21 (sirve el que trae Android Studio) | Solo para los emuladores |
| Android Studio | Con Android SDK 36 | Solo para la app Android |

Dependencias principales: React 19, React Router 7, Firebase 12 (SDK web),
Leaflet 1.9 con react-leaflet 5, Vite 8 y ESLint 10.

---

## 4. Cómo ponerlo en funcionamiento

### 4.1 Ejecutarlo en una computadora

```bash
git clone https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones.git
cd Sistemas-de-Adopciones
npm install
npm run dev
```

Si se parte del ZIP, se descomprime y se ejecutan las dos últimas líneas
dentro de la carpeta.

El sistema queda en `http://localhost:5173`, conectado al mismo proyecto de
Firebase que la versión publicada. No hace falta crear un archivo `.env`:
la configuración por defecto está en `src/services/firebase.js`.

> `npm run dev` trabaja sobre la **base de datos real**. Para probar sin
> tocarla se usan los emuladores (sección 5).

### 4.2 Compilar y publicar

Requiere una cuenta con permiso sobre el proyecto de Firebase.

```bash
npx firebase-tools login
npm run build
npx firebase-tools deploy
```

`deploy` publica juntos el sitio (`dist/`), las reglas de Firestore y los
índices. No se usa `--only hosting`, porque la versión nueva del sitio
depende de las reglas nuevas.

### 4.3 Montarlo en un proyecto de Firebase propio

1. Crear un proyecto en https://console.firebase.google.com (plan Spark,
   gratuito).
2. En **Authentication**, habilitar el acceso con correo y contraseña.
3. En **Firestore Database**, crear la base de datos.
4. Registrar una app web y copiar sus datos de configuración a un archivo
   `.env` (plantilla en `.env.example`).
5. Elegir el proyecto: `npx firebase-tools use --add`, y publicar con los
   comandos de la sección 4.2.
6. Crear una cuenta desde la página de registro. En la consola de Firestore,
   abrir su documento en `users` y cambiar el campo `rol` a `Superusuario`.
7. Con esa cuenta, entrar al panel de administración → **Catálogos base**
   (`/cargar-datos`) y pulsar **Cargar catálogos**
   para crear departamentos, municipios y especies.

### 4.4 Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila la versión de producción en `dist/` |
| `npm run preview` | Sirve `dist/` en local |
| `npm run lint` | Análisis estático con ESLint |
| `npm run emuladores` | Emuladores de Authentication (puerto 9099) y Firestore (8085) |
| `npm run sembrar` | Carga datos ficticios en los emuladores |
| `npm run probar:reglas` | Pruebas automáticas de las reglas de seguridad |
| `npm run dev:emuladores` | El sistema conectado a los emuladores |
| `npm run publicar:demo` | Publica las mascotas de demostración de `pruebas/mascotas-demo.json` |
| `npm run corregir:demo` | Corrige fotos y razas de las mascotas de demostración |
| `npm run preparar:defensa` | Revisa y deja listos los datos que usa el recorrido de la demostración |

Los tres últimos escriben en el proyecto real y piden la contraseña de la
cuenta de demostración; con `-- --probar` solo informan sin escribir.

---

## 5. Pruebas sin tocar datos reales

Con los emuladores de Firebase todo corre en la computadora, sobre el
proyecto ficticio `demo-redhuella`, que no existe en la nube.

1. Levantar los emuladores (dejar esta terminal abierta):

   ```bash
   export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
   npm run emuladores
   ```

2. En otra terminal, cargar los datos y correr las pruebas de reglas:

   ```bash
   npm run sembrar
   npm run probar:reglas
   ```

   Resultado esperado: `66 de 66 casos con el resultado esperado`.

3. Ver el sistema con esos datos:

   ```bash
   npm run dev:emuladores
   ```

Las cuentas ficticias usan el dominio reservado `.test` (por ejemplo,
`admin@redhuella.test`); su contraseña está en
`pruebas/sembrar-emulador.mjs`.

Las pruebas cubren, entre otros casos: que un visitante no lea perfiles ni
solicitudes, que un adoptante no se asigne el rol de administrador, el ciclo
de una solicitud (solo el refugio la evalúa), que una cuenta suspendida no
pueda escribir, que solo el autor cierre o extienda su alerta y que solo la
administración agregue tipos de servicio.

---

## 6. Servicios externos y configuración

### Firebase

- **Authentication**: cuentas con correo y contraseña y recuperación de
  contraseña. Las contraseñas no se guardan en Firestore.
- **Cloud Firestore**: la base de datos (ver el documento de base de datos).
- **Hosting**: publica `dist/`. Todas las rutas se redirigen a
  `index.html`. `sw.js`, `index.html` y `manifest.webmanifest` se sirven sin
  caché para que una versión nueva se vea apenas se publica; los `.js` y
  `.css`, cuyo nombre cambia en cada compilación, con un año de caché.

El proyecto usa el **plan Spark**, sin Cloud Functions ni Cloud Storage. Por
eso las fotografías van a Cloudinary y las notificaciones las crea el
navegador de quien realiza la acción (por ejemplo, el refugio que aprueba
una solicitud escribe el aviso para el adoptante).

### Cloudinary (fotografías)

La subida es directa desde el navegador, sin firma (*unsigned*), en
`src/services/imagenService.js`. Solo necesita el nombre de la nube y un
*upload preset* sin firma, que son datos públicos. Si no está configurado,
los formularios permiten pegar el enlace de una imagen ya publicada.

### Mapas

Leaflet con mapas de OpenStreetMap. Los refugios y establecimientos marcan
su ubicación en un mapa al registrarse. Para ver dónde queda uno, el botón
**Ver ubicación** abre el mapa dentro del sistema; no se muestran
coordenadas ni se sale a otra página.

### Variables de entorno

| Variable | Uso |
|---|---|
| `VITE_FIREBASE_*` (seis variables) | Identifican el proyecto de Firebase |
| `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` | Subida de fotografías |
| `VITE_USAR_EMULADORES` | Conecta con los emuladores (lo define `.env.emuladores`) |

Ninguna es secreta: las claves web de Firebase identifican el proyecto y
no dan permisos; la seguridad la imponen las reglas de Firestore. El
archivo `.env` no se sube al repositorio. El *API Secret* de Cloudinary no
se usa ni se guarda en el código.

---

## 7. Seguridad (`firestore.rules`)

- Una **cuenta suspendida no puede escribir**, aunque tenga la sesión
  abierta; además la interfaz la cierra al detectar la suspensión.
- Las **listas privadas** (solicitudes, notificaciones, favoritos,
  denuncias) solo se consultan filtradas por su dueño.
- Los **campos administrativos** (rol, estado de la cuenta, verificación,
  `activo`) solo los cambia la administración. Un Admin no puede modificar
  a otro Admin ni al Superusuario; nadie se registra como Admin.
- **Solicitudes**: Pendiente → Aprobada, Rechazada o Cancelada; Aprobada →
  Concretada o Rechazada. Solo el refugio destinatario las evalúa. Aprobar
  o concretar cambia la solicitud y la mascota en una misma transacción.
- **Alertas**: solo su autor (o la administración) la cierra; solo el autor
  confirma que sigue vigente.
- **Borrado lógico**: no se borran usuarios, mascotas, solicitudes,
  alertas, notificaciones ni denuncias; se desactivan o cambian de estado.

---

## 8. Versión móvil

1. **Aplicación web instalable (PWA).** En Chrome para Android o Safari
   para iPhone se elige "Instalar aplicación" o "Agregar a inicio". Es el
   mismo sistema, con todos los roles, y abre sin barra de direcciones.
   Con el permiso de notificaciones activado, avisa cuando se publica una
   alerta de mascota perdida o encontrada.
2. **App Android nativa para adoptantes** (Kotlin y Jetpack Compose), en
   la carpeta `android/`. Usa el mismo Firestore: catálogo, refugios con su
   ubicación en un mapa interno, registro, solicitudes y su seguimiento, y
   la sección de mascotas perdidas. Cuando se publica una alerta nueva, el
   teléfono muestra una notificación (con la app abierta, al momento; en
   segundo plano, en una revisión periódica de unos 15 minutos). No incluye
   funciones de refugio ni de administración.

   Para ejecutarla: abrir la carpeta `android/` en Android Studio (JDK 17 o
   el incluido, Android SDK 36) y pulsar Run. Para generar el APK:

   ```bash
   cd android
   ./gradlew assembleDebug
   ```

   El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

---

## 9. Limitaciones conocidas

1. **Sin Cloud Functions (plan Spark).** No hay correos automáticos, las
   notificaciones se crean desde el navegador y el aviso de alertas nuevas
   llega a quien tiene el sistema abierto o lo abre después (en ese caso
   aparece en Notificaciones). El recordatorio mensual de una alerta se
   genera cuando su autor inicia sesión.
2. **Lectura pública de colecciones.** Refugios, servicios y mascotas se
   pueden leer por la API aunque estén ocultos en la interfaz; los datos
   sensibles (usuarios, solicitudes) sí están protegidos por las reglas.
3. **Conteos en el navegador.** El panel y los reportes leen las
   colecciones y cuentan en memoria. Con mucho volumen convendría usar las
   consultas de agregación de Firestore (`count()`).
4. **Un usuario por refugio.** No hay voluntarios ni varios responsables.
5. **Sin integración institucional** con SEDES Zoonosis u otras entidades.
