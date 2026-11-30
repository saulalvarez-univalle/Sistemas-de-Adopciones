# Red Huella — Documento técnico

**Sistema web de adopción de mascotas para Bolivia**

- Proyecto de Sistemas I, Universidad Privada del Valle.
- Equipo: Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico.
- Docente: Ing. Christian Max Montaño Salvatierra.
- Versión del documento: 28 de noviembre de 2026.

---

## 1. Qué se entrega

| Elemento | Ubicación |
|---|---|
| Código fuente del sistema web | Repositorio GitHub (ver la sección 9) y carpeta `proyecto-mari/` |
| Reglas de seguridad de Firestore | `firestore.rules` |
| Índices de Firestore | `firestore.indexes.json` |
| Configuración de hosting y caché | `firebase.json` |
| Catálogos base (departamentos, municipios, especies) | `datos-semilla/*.json` |
| PWA (instalación en el celular) | `public/manifest.webmanifest`, `public/sw.js`, `public/iconos/` |
| App Android para adoptantes | `android/` (ver la sección 8) |
| Pruebas de reglas y datos ficticios | `pruebas/` |
| Documentación | Carpeta `Entrega final - Red Huella/` |

La carpeta `dist/` no se entrega: se genera con `npm run build`.

---

## 2. Requisitos

| Requisito | Versión | Para qué |
|---|---|---|
| Node.js | 20.19+ o 22.12+ (exigido por Vite 8; probado con 25.8) | Instalar, ejecutar y compilar |
| npm | El que trae Node | Dependencias |
| Navegador moderno | Chrome, Edge, Firefox o Safari actuales | Usar el sistema |
| Firebase CLI (`npx firebase-tools`) | 15.x | Desplegar y usar los emuladores |
| Java 21 | Por ejemplo, el que incluye Android Studio | Solo para los emuladores de prueba |
| Android Studio | Con SDK 36 | Solo para la app Android |

Dependencias del sistema web (`package.json`):

- `react` y `react-dom` 19
- `react-router-dom` 7
- `firebase` 12
- `leaflet` 1.9 y `react-leaflet` 5

En desarrollo se usan `vite` 8 y `eslint` 10.

---

## 3. Instalación desde una copia limpia

```bash
git clone https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones.git
cd Sistemas-de-Adopciones
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`, conectada al proyecto de
Firebase del sistema.

> El servidor de desarrollo usa la **base de datos real**. Para probar sin
> tocar datos reales, usar el modo de emuladores (sección 5).

---

## 4. Variables de entorno

El proyecto funciona sin un archivo `.env`, porque los valores por defecto
están en `src/services/firebase.js` y `src/services/imagenService.js`. Si se
quiere apuntar a otro proyecto, se copia `.env.example` como `.env` y se
completan sus valores. **El archivo `.env` no se sube al repositorio**
(`.gitignore` lo excluye).

| Variable | Uso | ¿Es secreta? |
|---|---|---|
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` | Identifican el proyecto de Firebase | No. Son públicas por diseño: identifican el proyecto y no dan permisos. La seguridad la dan las reglas de Firestore |
| `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` | Subida de fotografías | No. Las dos aparecen en las URL públicas de las imágenes |
| `VITE_USAR_EMULADORES` | Conecta a los emuladores locales | No. Solo la define `.env.emuladores` |

**El API Secret de Cloudinary nunca va en el código.** La subida *unsigned*
no lo necesita.

---

## 5. Ejecutar, compilar y verificar

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo contra el proyecto real |
| `npm run build` | Compila la versión de producción en `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run lint` | Análisis estático (línea base: 28 problemas, casi todos del patrón `useEffect`) |
| `npm run emuladores` | Emuladores de Auth (9099) y Firestore (8085) con el proyecto `demo-redhuella` |
| `npm run sembrar` | Carga datos ficticios en los emuladores |
| `npm run probar:reglas` | 58 pruebas de las reglas de seguridad |
| `npm run dev:emuladores` | La web conectada a los emuladores |
| `npm run publicar:demo` | Publica en el sistema real las mascotas ficticias de `pruebas/mascotas-demo.json` (pide la contraseña de demostración; `-- --probar` solo comprueba) |
| `npm run corregir:demo` | Corrige fotos y raza de las mascotas de demostración publicadas según `pruebas/correcciones-demo.json` (entra con la cuenta de administración; `-- --probar` solo muestra los cambios) |
| `npm run preparar:defensa` | Revisa y deja listos en el sistema publicado los datos que usa el guion de defensa según `pruebas/defensa-plan.json`: mascota principal Disponible, solicitud pendiente de Bruno, Ana sin solicitudes activas, restos de ensayos retirados (`-- --probar` solo informa) |

**Pruebas locales sin datos reales**, en tres terminales:

1. Exportar Java 21 y levantar los emuladores:

   ```bash
   export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
   npm run emuladores
   ```

2. Cargar los datos ficticios y correr las pruebas de reglas:

   ```bash
   npm run sembrar
   npm run probar:reglas
   ```

3. Levantar la web contra los emuladores:

   ```bash
   npm run dev:emuladores
   ```

Las cuentas de prueba usan el dominio reservado `.test` (por ejemplo,
`admin@redhuella.test`). La contraseña está definida en
`pruebas/sembrar-emulador.mjs`. El proyecto `demo-redhuella` no existe en la
nube, así que no hay forma de que estas pruebas escriban en producción.

---

## 6. Firebase

### Servicios usados

- **Authentication:** cuentas con correo y contraseña, y recuperación de
  contraseña. Las contraseñas no se guardan en Firestore.
- **Cloud Firestore:** base de datos (ver el documento de base de datos).
- **Hosting:** publica `dist/`. Todas las rutas se reescriben a
  `index.html` (aplicación de una sola página).

El proyecto está en el **plan Spark** (gratuito), que no incluye Cloud
Storage ni Cloud Functions. Por eso:

- las fotografías van a Cloudinary;
- las notificaciones las crea el navegador de quien realiza la acción
  (deuda técnica documentada en `firestore.rules`).

### Reglas de seguridad (`firestore.rules`)

- Una **cuenta suspendida no escribe nada**, aunque tenga una sesión
  abierta (`cuentaActiva()`).
- Las **listas privadas** (solicitudes, notificaciones, favoritos,
  denuncias) solo se consultan filtrando por el dueño. El refugio ve solo
  las solicitudes de su albergue.
- Los **campos administrativos** los cambia la administración, nunca el
  dueño:
  - rol, estado de cuenta, verificación y `activo`;
  - un Admin no toca a otro Admin ni al Superusuario.
- **Ciclo de una solicitud:**
  - Pendiente → Aprobada, Rechazada o Cancelada;
  - Aprobada → Concretada o Rechazada.
  - Solo se solicita una mascota Disponible de un refugio visible.
  - Aprobar, concretar o desistir se hace en una **transacción**: la
    solicitud, la mascota (que guarda `solicitudAprobadaId`) y las demás
    solicitudes pendientes cambian juntas o no cambian. Las reglas
    comprueban con `getAfter` que la mascota y la solicitud coincidan.
- **Borrado lógico:** `delete` está prohibido en mascotas, solicitudes,
  usuarios, alertas, notificaciones y denuncias.

### Caché (`firebase.json`)

- Los `.js` y `.css` llevan un año de caché. Sus nombres cambian en cada
  build.
- `index.html`, `sw.js` y `manifest.webmanifest` van con `no-cache`, para
  que una versión nueva se vea apenas se publica.

---

## 7. Cloudinary (fotografías)

La subida es *unsigned* y directa desde el navegador
(`src/services/imagenService.js`).

- Usa el `cloud_name` y un `upload_preset` configurado como *Unsigned* en
  la cuenta de Cloudinary del proyecto.
- El nombre del preset (`vitrina_unsigned`) viene de esa cuenta y no afecta
  al funcionamiento.
- Si Cloudinary no está configurado, el formulario ofrece pegar el enlace
  de una imagen ya publicada.

### Fotos ilustrativas por especie

Si una mascota no tiene fotos propias, la tarjeta y la ficha muestran fotos
de su especie (`public/imagenes/especies/`, 3 por especie: perro, gato,
conejo, cobayo, hámster, ave y reptil). Son de Wikimedia Commons con
licencias CC0, dominio público, CC BY o CC BY-SA. El autor y la licencia de
cada una están en `public/imagenes/especies/CREDITOS.md`, que la ficha
enlaza junto al aviso "Fotos ilustrativas de la especie".

---

## 8. Publicación web y parte móvil

### Publicar la web

Requiere haber iniciado sesión en Firebase CLI con la cuenta propietaria
del proyecto.

```bash
npm run build
npx firebase-tools deploy --project sistema-de-adopciones-e8cf4
```

**No usar `--only hosting`:** las reglas nuevas también tienen que
desplegarse junto con el cliente, porque el cliente nuevo depende de ellas
(transacciones con `solicitudAprobadaId`).

### Parte móvil: qué es realmente

1. **PWA (la misma web instalada):** desde Chrome en Android o desde Safari
   en iPhone, con la opción "Instalar aplicación" o "Agregar a inicio". Se
   abre sin barra de direcciones y tiene todas las funciones y roles. No es
   una aplicación distinta.
2. **App Android nativa para adoptantes** (Kotlin y Jetpack Compose):
   - Consulta el mismo Firestore: catálogo, refugios, registro de
     adoptante, solicitudes y seguimiento.
   - No incluye funciones de refugio ni de administración.
   - Se abre la carpeta `android/` en Android Studio y se pulsa Run.
   - **Estado:** la versión de `main` compila (`./gradlew assembleDebug`,
     verificado el 29-11-2026) y ya filtra los refugios no visibles. No
     se ejecutó en un dispositivo.
   - La ficha de refugio con llamada, WhatsApp y mapa que preparó Yubidsa
     está todavía solo en la rama `codex/apk-build-redhuella`. Para
     mostrarla hay que integrar esa rama por Pull Request.

---

## 9. Enlaces y versión

| Recurso | Enlace | Comprobado |
|---|---|---|
| Sistema hosteado | https://sistema-de-adopciones-e8cf4.web.app | Responde (HTTP 200) el 28-11-2026 |
| Repositorio | https://github.com/saulalvarez-univalle/Sistemas-de-Adopciones | Responde (HTTP 200) el 28-11-2026 |

**Estado de las versiones (29-11-2026):**

- **GitHub `main`:** `b5e36c8`, que integra por Pull Request la rama
  `coherencia-visual` (armonización visual, enlace "volver", panel
  administrativo reorganizado, fotos por especie y corrección del filtro
  de Refugios) sobre la primera revisión (reglas, suspensión y
  transacciones de solicitudes).
- **Hosting:** publica esa versión (archivo `index-D7sqWTBH.js`, comprobado
  el 29-11-2026).
- **Rama `guiones-completos`:** guion de defensa por rol, datos para los
  formularios y script para publicar mascotas de todas las especies.
  Pendiente de Pull Request.

### Datos de demostración en producción

El proyecto publicado tiene un conjunto **ficticio**: 32 cuentas, 12
refugios, 30 mascotas, 12 establecimientos, 8 solicitudes, 6 alertas y 1
denuncia, en los nueve departamentos. Las 30 mascotas son perros, gatos y
conejos; varias mezclaban fotos de animales distintos y todas tenían raza
"Sin especificar". `npm run corregir:demo` deja en cada una solo las
fotos del mismo animal y una raza simple (la raza si se ve clara, si no
Mestizo o Mestiza). `npm run publicar:demo` agrega 10 más de las especies que
faltaban (aves, cobayos, hámsters y reptiles), con fotos de Wikimedia
Commons (créditos en `pruebas/fotos-demo/CREDITOS.md`). Los teléfonos son aleatorios y no
deben contactarse; los correos usan el dominio reservado `.test`. Las
contraseñas están en un archivo privado, fuera del repositorio. Las
fotografías provienen de Pexels y Unsplash (detalle en
`docs/defensa/06_Datos_de_demostracion.md`).

---

## 10. Limitaciones concretas

1. **Plan Spark.** Sin Cloud Functions:
   - las notificaciones se crean desde el cliente;
   - no hay correos automáticos;
   - no se puede deshabilitar un usuario de Firebase Auth desde el sistema.

   La suspensión se aplica con las reglas y con el cierre de sesión en la
   interfaz.
2. **Lectura pública de colecciones.** Refugios, servicios y mascotas se
   leen sin filtro en las reglas. Ocultar un refugio lo saca de toda la
   interfaz, pero su documento sigue siendo legible por API.
3. **Conteos en memoria.** El panel y los reportes leen las colecciones
   completas y cuentan en el navegador. Firestore ofrece consultas de
   agregación (`count()`), pero no se usaron porque el volumen actual es
   pequeño. Con más datos convendría usar `getCountFromServer`.
4. **Un usuario por refugio.** No hay miembros ni voluntarios dentro de un
   refugio.
5. **App Android solo para adoptantes**, y pendiente de integrar a `main`.
6. **Sin integración institucional.** SEDES Zoonosis es el cliente
   previsto. No hay conexión con sus sistemas ni datos oficiales.
