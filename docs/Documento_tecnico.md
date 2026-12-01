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
- **Alertas comunitarias** de mascotas perdidas y encontradas. Los usuarios
  con sesión iniciada reciben un aviso cuando otra persona publica una.
- **Administración**: verificación de refugios y establecimientos,
  catálogos, denuncias, suspensión de cuentas y reportes.

| Rol | Cómo se obtiene | Qué hace |
|---|---|---|
| Visitante | Sin cuenta | Ve el catálogo, los refugios, los servicios y las alertas |
| Adoptante | Registro | Solicita adopciones, guarda favoritos y publica alertas |
| Albergue/Refugio | Registro | Registra su refugio; publica mascotas y evalúa solicitudes cuando la administración lo verifica |
| Servicio | Registro | Registra su establecimiento, que aparece en el directorio cuando la administración lo verifica |
| Admin | Lo asigna el Superusuario | Verifica, modera y administra catálogos |
| Superusuario | Se asigna en la consola de Firebase | Todo lo anterior. Es el único que puede cambiar roles; no hay pantalla para hacerlo, se cambia el campo `rol` en la consola |

---

## 2. Qué se entrega

| Archivo | Contenido |
|---|---|
| `01 Documento técnico - Red Huella.pdf` | Este documento |
| `02 Documento de base de datos - Red Huella.pdf` | Colecciones, campos, relaciones y diagrama |
| `03 Manual de usuario` | Video de uso del sistema por rol |
| `04 Presentación - Red Huella.pptx` y `.pdf` | Diapositivas de la defensa |
| `05 Red Huella - código fuente.zip` | Copia del repositorio en la versión entregada |
| `06 Red Huella - app Android.apk` | App Android para instalar en un teléfono |
| Repositorio en GitHub | La misma versión del código, con su historial |

En el repositorio, la documentación está en `docs/` (`Documento_tecnico.md`,
`Base_de_datos.md` y `diagrama-base-de-datos.svg`).

### Estructura del código fuente

```
Sistemas-de-Adopciones/
├── src/
│   ├── pages/          Pantallas (una por ruta); pages/admin/ para la administración
│   ├── components/     Piezas reutilizables: barra, filtros, mapa, avisos
│   ├── services/       Acceso a Firebase y lógica de negocio
│   ├── context/        Sesión del usuario (AuthContext)
│   ├── utils/          Funciones sin estado (fechas, estados, validaciones)
│   └── styles/         Una hoja de estilo por pantalla
├── public/             Iconos, imágenes, manifest y service worker (PWA)
├── android/            App Android nativa para adoptantes (Kotlin)
├── datos-semilla/      Departamentos, municipios y catálogo inicial de especies
├── pruebas/            Pruebas de reglas y datos ficticios para emuladores
├── docs/               Documento técnico, base de datos y diagrama
├── firestore.rules     Reglas de seguridad de la base de datos
├── firestore.indexes.json
├── firebase.json       Hosting, reglas y cabeceras de caché
└── package.json        Dependencias y comandos
```

Las pantallas no importan Firebase directamente: todo pasa por
`src/services/`. La carpeta `dist/` no se entrega; se genera con
`npm run build`.

---

## 3. Requisitos

| Programa | Versión | Para qué |
|---|---|---|
| Node.js | 20.19 o posterior en la rama 20, 22.13 o posterior en la rama 22, o 24 en adelante | Instalar, ejecutar y compilar |
| npm | El que trae Node | Dependencias |
| Navegador | Chrome, Edge, Firefox o Safari actuales | Usar el sistema |
| Firebase CLI | Se ejecuta con `npx firebase-tools` (probado con la 15) | Publicar y usar emuladores |
| Java | 21 | Solo para los emuladores |
| Android Studio | Con Android SDK 36 y JDK 17 | Solo para la app Android |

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

Si se parte del ZIP, se descomprime y se ejecutan `npm install` y
`npm run dev` dentro de la carpeta.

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
índices en el proyecto indicado en `.firebaserc`. No se usa
`--only hosting`, porque la versión nueva del sitio depende de las reglas
nuevas.

### 4.3 Montarlo en un proyecto de Firebase propio

1. Crear un proyecto en https://console.firebase.google.com (plan Spark,
   gratuito).
2. En **Authentication**, habilitar el acceso con correo y contraseña.
3. En **Firestore Database**, crear la base de datos.
4. Registrar una app web y copiar sus datos de configuración a un archivo
   `.env` en la raíz del proyecto (plantilla en `.env.example`).
5. Publicar en ese proyecto:

   ```bash
   npm install
   npx firebase-tools login
   npm run build
   npx firebase-tools deploy --project ID_DEL_PROYECTO
   ```

6. Crear una cuenta desde la página de registro. En la consola de Firestore,
   abrir su documento en `users` y cambiar el campo `rol` a `Superusuario`.
7. Con esa cuenta, entrar al panel de administración → **Catálogos base**
   (`/cargar-datos`) y pulsar **Cargar catálogos** para crear
   departamentos, municipios y especies.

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
| `npm run preparar:defensa` | Revisa y deja listos los datos del recorrido de demostración |

Los tres últimos se conectan por defecto al proyecto real y piden la
contraseña de la cuenta de demostración. Con `-- --probar` solo informan,
sin escribir; `publicar:demo` y `preparar:defensa` aceptan
`-- --emuladores` para trabajar con los emuladores.

---

## 5. Pruebas sin tocar datos reales

Con los emuladores de Firebase todo corre en la computadora, sobre el
proyecto ficticio `demo-redhuella`, que no existe en la nube.

1. Indicar el JDK 21 en `JAVA_HOME` (en macOS sirve el que trae Android
   Studio) y levantar los emuladores; dejar esta terminal abierta:

   ```bash
   export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
   npm run emuladores
   ```

2. En otra terminal, ejecutar las pruebas de reglas:

   ```bash
   npm run probar:reglas
   ```

   Resultado esperado: `66 de 66 casos con el resultado esperado`.

3. Volver a cargar los datos de prueba (las pruebas los modifican) y abrir
   el sistema con ellos:

   ```bash
   npm run sembrar
   npm run dev:emuladores
   ```

Las cuentas ficticias usan el dominio reservado `.test` (por ejemplo,
`admin@redhuella.test`); su contraseña está en
`pruebas/sembrar-emulador.mjs`.

Las pruebas cubren, entre otros casos: que un visitante no lea perfiles ni
solicitudes, que un adoptante no se asigne el rol de administrador, el ciclo
de una solicitud (solo el refugio la evalúa), que una cuenta suspendida no
pueda escribir, que otro usuario no pueda cerrar una alerta ajena ni
extender su plazo, y que solo la administración agregue tipos de servicio.

---

## 6. Servicios externos y configuración

### Firebase

- **Authentication**: cuentas con correo y contraseña y recuperación de
  contraseña. Las contraseñas no se guardan en Firestore.
- **Cloud Firestore**: la base de datos (ver el documento de base de datos).
- **Hosting**: sirve `dist/` y reescribe a `/index.html` las rutas de la
  aplicación. `index.html`, `sw.js` y `manifest.webmanifest` se sirven con
  `no-cache` (el navegador comprueba si hay una versión nueva); los `.js` y
  `.css` generados, cuyo nombre cambia en cada compilación, con un año de
  caché.

El proyecto usa el **plan Spark**, sin Cloud Functions ni Cloud Storage. Por
eso las fotografías van a Cloudinary y las notificaciones las crea el
navegador de quien realiza la acción (por ejemplo, el refugio que aprueba
una solicitud escribe el aviso para el adoptante).

### Cloudinary (fotografías)

La subida es directa desde el navegador, sin firma (*unsigned*), en
`src/services/imagenService.js`. La aplicación trae un nombre de nube y un
*upload preset* por defecto, que las variables de entorno pueden
reemplazar. Los formularios también permiten pegar el enlace de una imagen
ya publicada.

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
  denuncias) solo se consultan filtradas por su dueño; la administración
  puede ver las solicitudes, notificaciones y denuncias de todos.
- **Rol, estado de la cuenta y verificación** solo los cambia la
  administración. Un Admin no puede modificar a otro Admin ni al
  Superusuario, y nadie se registra como Admin. El dueño de un refugio o
  establecimiento rechazado puede corregirlo y devolverlo a revisión.
- **Solicitudes**: Pendiente → Aprobada, Rechazada o Cancelada; Aprobada →
  Concretada o Rechazada. Solo el refugio destinatario las evalúa. Aprobar,
  concretar o desistir de una aprobada cambia la solicitud y la mascota en
  una misma transacción.
- **Alertas**: el autor la cierra o confirma que sigue vigente; la
  administración también puede modificarla.
- **Borrado lógico**: no se borran usuarios, mascotas, solicitudes,
  alertas, notificaciones ni denuncias; se desactivan o cambian de estado.

---

## 8. Versión móvil

1. **Aplicación web instalable (PWA).** En Chrome para Android o Safari
   para iPhone se elige "Instalar aplicación" o "Agregar a inicio". Es el
   mismo sistema, con todos los roles, y abre sin barra de direcciones. Si
   el usuario activa los avisos en Notificaciones, recibe una notificación
   del sistema cuando otra persona publica una alerta mientras la
   aplicación está abierta.
2. **App Android nativa para adoptantes** (Kotlin y Jetpack Compose), en
   la carpeta `android/`. Usa el mismo Firestore: catálogo, refugios con su
   ubicación en un mapa interno, registro, solicitudes y su seguimiento, y
   la sección de mascotas perdidas. Cuando se publica una alerta nueva, el
   teléfono muestra una notificación: al momento si la app está abierta y,
   en segundo plano, en revisiones que WorkManager programa cada 15
   minutos, sujetas a la red y a la programación de Android. No incluye
   funciones de refugio ni de administración.

   Para ejecutarla: abrir la carpeta `android/` en Android Studio (JDK 17 o
   el incluido, Android SDK 36) y pulsar Run con un emulador o un teléfono
   con Android 6.0 o superior. Para generar el APK desde la terminal, con
   el SDK indicado en `ANDROID_HOME` o en `android/local.properties`
   (`sdk.dir=...`):

   ```bash
   cd android
   ./gradlew assembleDebug
   ```

   En Windows: `gradlew.bat assembleDebug`. El APK queda en
   `android/app/build/outputs/apk/debug/app-debug.apk`.

---

## 9. Limitaciones conocidas

1. **Sin Cloud Functions (plan Spark).** No hay correos automáticos y las
   notificaciones se crean desde el navegador. El aviso inmediato de una
   alerta nueva llega a quien tiene el sistema abierto; los demás la ven en
   Notificaciones cuando vuelven a entrar. El seguimiento mensual de una
   alerta se revisa cuando su autor inicia sesión.
2. **Lectura pública de colecciones.** Refugios, servicios, mascotas y
   alertas se pueden leer por la API aunque estén ocultos en la interfaz;
   los datos sensibles (usuarios, solicitudes) sí están protegidos.
3. **Conteos en el navegador.** El panel y los reportes leen las
   colecciones y cuentan en memoria. Con mucho volumen convendría usar las
   consultas de agregación de Firestore (`count()`).
4. **Un usuario por refugio.** No hay voluntarios ni varios responsables.
5. **Sin integración institucional** con SEDES Zoonosis u otras entidades.
