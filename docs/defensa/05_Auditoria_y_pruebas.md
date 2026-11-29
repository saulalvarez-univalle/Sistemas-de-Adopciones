# Red Huella — Auditoría, matriz de roles y pruebas

Revisión del 28 de noviembre de 2026 sobre la copia local del repositorio
(`main`, commit base `0d13c56`, con cambios locales sin commit).

**Cómo se probó:** emuladores locales de Firebase (Auth y Firestore) con el
proyecto `demo-redhuella`, que no existe en la nube, y datos ficticios con el
dominio reservado `.test`. No se tocaron datos reales, cuentas reales ni el
sistema hosteado.

Cada prueba se marca con una de tres etiquetas:

- **Ejecutada:** se corrió y se observó el resultado.
- **Revisión estática:** se leyó el código, pero no se ejecutó.
- **Pendiente:** no se pudo probar con las herramientas disponibles.

---

## 1. Rutas y roles existentes

En `users.rol` existen cinco roles: `Adoptante`, `Albergue/Refugio`, `Servicio`,
`Admin` y `Superusuario`. El Visitante es quien no inició sesión. El
Superusuario existe en el código y en las reglas, pero solo se asigna a mano
en la consola de Firebase: el registro nunca lo ofrece.

| Ruta | Guardia | Pantalla |
|---|---|---|
| `/`, `/mascotas`, `/mascotas/:id`, `/refugios`, `/servicios`, `/alertas` | Pública | Inicio, catálogo, ficha, refugios, servicios y mapa, muro de alertas |
| `/login`, `/registro`, `/recuperar-password` | Pública | Acceso |
| `/panel`, `/perfil`, `/notificaciones` | Sesión | Panel del rol, perfil, avisos |
| `/favoritos`, `/solicitar/:id`, `/mis-solicitudes`, `/mis-adopciones` | Sesión | Funciones del adoptante |
| `/albergue`, `/mis-mascotas`, `/solicitudes-albergue` | Sesión | Funciones del refugio |
| `/mi-servicio` | Sesión | Funciones del establecimiento |
| `/admin`, `/gestion-albergues`, `/gestion-servicios`, `/gestion-mascotas`, `/gestion-especies`, `/admin/solicitudes`, `/moderacion`, `/reportes`, `/cargar-datos` | Admin o Superusuario | Administración |

Las guardias de ruta (`ProtectedRoute` y `AdminRoute`) solo ordenan la
navegación. La protección real está en `firestore.rules`.

---

## 2. Matriz rol → pantalla → acciones → restricciones → prueba

| Rol | Pantalla | Acciones permitidas | Restricciones | Prueba |
|---|---|---|---|---|
| Visitante | Catálogo, ficha, refugios, servicios, alertas | Ver lo público, filtrar, abrir el mapa | Solo refugios y servicios verificados y activos. Las fichas de refugios ocultos o de mascotas retiradas no se abren por enlace directo | Ejecutada |
| Visitante | Acción protegida (solicitar, favorito, denunciar, publicar alerta) | Se le pide iniciar sesión con un mensaje y, al entrar, vuelve a la misma página | No escribe nada. Las reglas niegan cualquier escritura sin sesión | Ejecutada (redirección y vuelta a `/mis-solicitudes`; regla de creación denegada) |
| Adoptante | Ficha y `/solicitar/:id` | Enviar una solicitud con su ficha de evaluación | Solo sobre una mascota Disponible de un refugio visible, una sola solicitud activa por mascota y nunca a nombre de otro | Ejecutada (formulario y 5 casos de reglas) |
| Adoptante | `/mis-solicitudes` | Ver el estado y la respuesta del refugio, cancelar si está Pendiente | No cancela una solicitud ya aprobada. No ve las solicitudes de otros | Ejecutada |
| Adoptante | `/favoritos`, `/notificaciones`, `/perfil` | Guardar o quitar favoritos, marcar avisos leídos, editar datos de contacto | No cambia su rol ni su estado de cuenta. No lista favoritos ni avisos ajenos | Ejecutada (reglas); interfaz revisada estáticamente |
| Refugio | `/albergue` | Registrar y editar su refugio | No se autoverifica ni toca `activo`. Al corregir un registro Rechazado, vuelve a Pendiente | Ejecutada (reglas) |
| Refugio | `/mis-mascotas` | Publicar, editar, marcar Disponible o No disponible, dar de baja con confirmación | Solo con el refugio verificado y activo. Solo sus mascotas. "En proceso" y "Adoptada" los fija la solicitud | Ejecutada (reglas y pantalla) |
| Refugio | `/solicitudes-albergue` | Aprobar, rechazar con motivo, concretar con confirmación, cerrar una aprobada que no se concretó | Solo las solicitudes de su refugio. Una sola aprobada por mascota. Transiciones válidas | Ejecutada (flujo completo en el navegador y en reglas) |
| Servicio | `/mi-servicio` | Registrar y editar su establecimiento | No se autoverifica ni toca `activo` | Revisión estática (la regla es la misma que la de refugios, que sí se probó) |
| Admin | `/gestion-albergues`, `/gestion-servicios` | Verificar, rechazar, retirar la verificación con motivo, ver la ficha completa, suspender o reactivar al responsable con motivo y confirmación, filtrar por visibilidad | No edita los datos institucionales: los corrige el propio refugio | Ejecutada |
| Admin | Tarjeta pública de refugio o servicio, ficha de mascota | Botón "Gestionar" o "Supervisar" que abre la ficha administrativa de ese registro | Solo aparece a Admin y Superusuario | Ejecutada |
| Admin | `/moderacion` | Resolver denuncias con fundamento y suspender al autor con motivo | La suspensión oculta todo lo que la cuenta publicó | Ejecutada |
| Admin | `/admin/solicitudes` | Supervisar todas las solicitudes con filtros, solo lectura | No aprueba ni rechaza: lo prohíben las reglas | Ejecutada |
| Admin | `/gestion-mascotas` | Retirar o devolver publicaciones, alternar entre Disponible y No disponible | No fija "En proceso" ni "Adoptada" a mano | Ejecutada (filtros por URL) |
| Admin | `users` | Suspender o reactivar cuentas de Adoptante, Refugio o Servicio | No cambia roles, no toca a otro Admin ni al Superusuario, no se asciende | Ejecutada (reglas) |
| Superusuario | Igual que Admin | Cambiar roles, moderar a un Admin | No se suspende a sí mismo. `/cargar-datos` (catálogos base) está disponible para Admin y Superusuario | Ejecutada (cambio de rol) |
| Cuenta suspendida | Cualquier pantalla | Su sesión se cierra con un aviso | No inicia sesión y no escribe nada, aunque su sesión ya estuviera abierta | Ejecutada (navegador y reglas) |

---

## 3. Hallazgos y correcciones

### P0: permisos, acceso indebido o flujo principal roto

| # | Hallazgo | Evidencia | Corrección |
|---|---|---|---|
| P0-1 | Cualquier usuario con sesión podía listar **todas** las solicitudes de adopción (con teléfono, correo y respuestas de vivienda de cada solicitante), todas las notificaciones, todas las denuncias y todos los favoritos | Pruebas de reglas en las que se esperaba "denegado" y se obtuvo "permitido" | `list` limitado al dueño, al refugio destinatario o a la administración |
| P0-2 | Un refugio podía leer las solicitudes de **otro** refugio | Ídem | La regla comprueba que el albergue de la solicitud pertenezca a quien consulta |
| P0-3 | Un Admin podía ascenderse a Superusuario, convertir a cualquiera en Admin y suspender al Superusuario | Ídem | El Admin solo modera cuentas comunes, y solo los campos de suspensión |
| P0-4 | Una cuenta suspendida con la sesión abierta seguía publicando y editando. El login rechazaba al suspendido, pero dejaba su sesión de Firebase abierta: escribiendo `/panel` en la barra de direcciones entraba igual | Reglas y lectura de `Login.jsx` | `cuentaActiva()` en todas las escrituras. `iniciarSesion` cierra la sesión. `AuthContext` escucha el perfil y expulsa al instante a quien queda suspendido |
| P0-5 | Se podía solicitar una mascota ya adoptada o de un refugio suspendido, e indicar un refugio distinto al de la mascota. Un establecimiento también podía solicitar | Pruebas de reglas | La creación exige rol Adoptante, una mascota Disponible y activa, y un refugio visible que coincida con el de la mascota |
| P0-6 | El refugio podía saltar de Pendiente a Concretada y aprobar dos solicitudes para la misma mascota | Ídem | Transiciones explícitas. Aprobar exige que la mascota siga Disponible |
| P0-7 | Suspender desde Moderación solo cambiaba la cuenta: el refugio denunciado seguía visible | Lectura de `Moderacion.jsx` | Un único `moderacionService` (lote atómico: cuenta, refugio, servicio y alertas) usado en las tres pantallas |
| P0-8 | La app Android de `main` mostraba mascotas de refugios suspendidos u ocultos | Lectura de `FirebaseRepository.kt` | Filtro por refugio visible. Ver la sección 5 sobre dónde quedó el cambio |

### P1: incoherencias funcionales, navegación y validaciones

| # | Hallazgo | Corrección |
|---|---|---|
| P1-1 | La administración aprobaba y rechazaba solicitudes en nombre del refugio. Es incoherente con RN-05: quien entrega al animal es el refugio | `/admin/solicitudes` pasa a supervisión de solo lectura con filtros. **Decisión a confirmar con Yubidsa**, porque la guía de su app Android dice lo contrario |
| P1-2 | Una solicitud aprobada que no se concretaba dejaba a la mascota "En proceso" para siempre | Nueva acción "La adopción no se concretó" (con motivo). La mascota vuelve a Disponible |
| P1-3 | Al concretar, el cierre de las demás solicitudes consultaba por `mascotaId`, una consulta que las reglas nuevas niegan al refugio | Ahora consulta por `albergueId` y filtra la mascota en memoria |
| P1-4 | La suspensión no pedía motivo ni confirmación, y no guardaba la fecha | Componente `AccionCuenta`: explica el efecto, exige un motivo, guarda motivo y fecha, y muestra el resultado |
| P1-5 | Un registro suspendido no se distinguía con un filtro | Filtro "Visibilidad" (visibles, ocultos, cuenta suspendida) en refugios y establecimientos |
| P1-6 | Con un filtro activo, la confirmación de reactivar se perdía junto con la tarjeta | El mensaje se muestra arriba de la lista |
| P1-7 | El contador "Mascotas publicadas" del panel contaba adoptadas y mascotas de refugios ocultos (marcaba 5 con solo 2 visibles) | Nuevo indicador `mascotasEnCatalogo`. Reportes aclara "registradas" frente a "visibles" |
| P1-8 | Refugio y administración podían fijar a mano "En proceso" o "Adoptada", lo que descuadraba las solicitudes | Esos estados se muestran como "por solicitud". A mano solo se alterna entre Disponible y No disponible |
| P1-9 | El visitante que tocaba "Solicitar" o "Favorito" terminaba en el panel tras iniciar sesión | Vuelve a la página de origen, con un mensaje que explica por qué tiene que entrar |
| P1-10 | El formulario de solicitud se mostraba completo aunque ya existiera una solicitud activa, y avisaba recién al enviar | Lo comprueba antes de mostrar el formulario y enlaza a "Mis solicitudes" |
| P1-11 | Una mascota dada de baja se abría por enlace directo | Muestra "Publicación retirada" (salvo a la administración y al propio refugio) |
| P1-12 | Un usuario no adoptante veía "no está recibiendo solicitudes" en una mascota Disponible | Mensaje correcto según el rol y el estado |
| P1-13 | La ficha de un refugio suspendido decía "aparece en el listado público" | El texto distingue verificación de visibilidad |
| P1-14 | Las alertas de una cuenta suspendida seguían en el muro | Se ocultan con `activo: false` |

### P2: presentación y accesibilidad

- Teléfonos de refugios y servicios como enlaces `tel:`.
- Etiqueta accesible en los selectores de estado.
- Foco visible en el nuevo componente de moderación.
- La página de inicio ofrecía "Crear mi cuenta" a quien ya había iniciado sesión. Ahora dice "Ir a mi panel".
- Erratas: "RED HUella" y el nombre de diseño heredado "Narices Frías" en `index.css`.
- Aviso en la barra superior cuando se cierra una sesión por suspensión.
- Confirmación antes de dar de baja una mascota y de concretar una adopción.
- Botones desactivados mientras se guarda una decisión del refugio.

### No corregido (con impacto)

| Tema | Impacto | Por qué no |
|---|---|---|
| Las colecciones públicas (`albergues`, `servicios`, `mascotas`) se leen sin filtro en las reglas: una persona técnica puede leer por API el documento de un refugio oculto | Bajo: son datos que ya fueron públicos, y la interfaz no los muestra | Filtrarlo en las reglas exige consultas con dos `where` e índices compuestos: es un cambio de diseño, no una corrección |
| Las notificaciones las crea el navegador de quien actúa | Una cuenta activa podría fabricar un aviso dirigido a otra | Deuda técnica documentada: lo correcto es una Cloud Function, que el plan Spark no incluye |
| La sesión suspendida se cierra en la interfaz, pero el token de Firebase Auth no se revoca | Ninguno sobre los datos: las reglas ya niegan sus escrituras | Revocar tokens o deshabilitar usuarios requiere el SDK de administración en un servidor. No se simula desde el navegador |
| Al suspender un refugio, sus solicitudes Pendientes quedan Pendientes | El adoptante espera; la mascota no se ve | Es reversible a propósito: si se reactiva, el proceso sigue |
| La app Android de `main` no compila (Compose 1.12 exige compileSdk 37) | Alto para la demostración móvil desde `main` | La rama `codex/apk-build-redhuella` de Yubidsa ya lo resuelve. Hay que integrarla por Pull Request |

---

## 4. Pruebas ejecutadas

### Reglas de Firestore (`npm run probar:reglas`)

56 casos (hoy 58, con dos agregados para las transacciones) que inician
sesión con cuentas ficticias distintas e intentan
operaciones reales con el mismo SDK que usa la aplicación.

| Versión de reglas | Resultado |
|---|---|
| Antes (la del repositorio) | **37 de 56** con el resultado esperado. 19 fallas de seguridad |
| Después | **56 de 56** (la suite actual de 58 casos también pasa completa) |

El detalle de cada caso está en `Resultados de pruebas de reglas.txt`.

### Recorridos en el navegador (web contra los emuladores)

| Flujo | Resultado |
|---|---|
| Visitante abre `/mis-solicitudes` → login → vuelve a `/mis-solicitudes` | Correcto |
| Adoptante: formulario incompleto muestra el error; envío correcto; la solicitud aparece Pendiente | Correcto |
| Refugio: aprueba a Ana para Luna; la solicitud de Bruno para Luna queda en espera con el botón desactivado | Correcto |
| Refugio: "La adopción no se concretó" con motivo; Luna vuelve a Disponible | Correcto |
| Refugio: aprueba a Bruno y concreta; Luna pasa a Adoptada y sale del catálogo | Correcto |
| Refugio3 con la sesión abierta; otra sesión de Admin lo suspende; el navegador del refugio cierra la sesión con un aviso | Correcto |
| Refugio3 intenta entrar: "Tu cuenta está suspendida"; `/mis-mascotas` redirige a login | Correcto |
| Visitante: refugio suspendido ausente de `/refugios`; `/mascotas/mas-nube` bloqueada | Correcto |
| Admin: tarjeta pública → Gestionar → ficha → suspender sin motivo (error) → con motivo (éxito) | Correcto |
| Admin: filtro "Cuenta suspendida" → reactivar → confirmación visible | Correcto |
| Admin: Moderación → suspender autor de una denuncia → el refugio desaparece del listado | Correcto |
| Admin: supervisión de solicitudes, supervisión de mascotas con `?albergue=` | Correcto |
| Contador "Mascotas publicadas" | Corregido (antes 5 con 2 visibles) |
| Vista móvil 375 px: menú, ficha administrativa, sin desborde horizontal | Correcto |

### Build y lint

| Chequeo | Resultado |
|---|---|
| `npm run build` | Compila |
| `npm run lint` | 28 problemas (27 errores y 1 advertencia), igual que la línea base. Los mismos tipos de antes, ninguno nuevo |
| `no-undef` sobre `src` | 0 |
| Android (rama de Yubidsa + filtro de visibilidad) `./gradlew assembleDebug` | Compila y genera `app-debug.apk`. No se ejecutó en un dispositivo |
| Android (`main`) | **No compila** (problema previo de versiones) |

### Pendientes de prueba

- **Subida de imágenes a Cloudinary.** No se ejecutó, porque subiría
  archivos a una cuenta real. Revisión estática del flujo: si Cloudinary no
  está configurado, el formulario ofrece el campo de enlace.
- **Actualización de la PWA y caché.** Revisión estática:
  - `sw.js` sirve la navegación primero desde la red.
  - `firebase.json` da `no-cache` a `sw.js`, `manifest.webmanifest` e
    `index.html`.
  - Recomendación: después de desplegar, recargar una vez en el celular y
    comprobar que aparece la versión nueva.
- **Correo de recuperación de contraseña.** Usa el servicio real de
  Firebase; no se probó.
- **App Android en un dispositivo o emulador.** Solo se verificó que
  compila.
- **Reglas desplegadas en producción.** No se pueden leer sin las
  credenciales del proyecto. Se asume que son las anteriores hasta el
  próximo despliegue.

---

## 5. Parte móvil: qué es realmente

1. **PWA:** la misma web con `manifest.webmanifest` y `sw.js`. Se instala
   desde el navegador del celular y tiene todas las funciones y roles.
2. **App Android nativa** (Kotlin y Jetpack Compose, carpeta `android/`):
   - Es solo para adoptantes: catálogo, refugios, registro, solicitudes y
     seguimiento.
   - Usa el mismo proyecto de Firebase y las mismas colecciones.
   - No incluye funciones administrativas.

Actualización del 29-11-2026: `main` ya incluye las versiones de
dependencias que compilan y el filtro de refugios visibles; `./gradlew
assembleDebug` genera el APK. La ficha de refugio con llamada, WhatsApp y
mapa de Yubidsa sigue solo en la rama `codex/apk-build-redhuella`.

---

## 6. Segunda revisión (29 de noviembre de 2026)

Revisión de coherencia visual y de navegación, hecha en conjunto con una
auditoría estática independiente y una investigación de sitios comparables
(PetRescue, RescueGroups). Rama `coherencia-visual`.

### Corregido

| Tipo | Hallazgo | Corrección |
|---|---|---|
| P0 | El filtro de departamento y municipio de Refugios no devolvía resultados (el valor era el nombre y se comparaba con el ID) | El valor vuelve a ser el ID; el nombre solo se muestra |
| P0 | Una dirección inexistente mostraba la página en blanco | Página 404 con accesos al inicio y al catálogo |
| P0 | El formulario de registro tenía el selector "Tipo de cuenta", los textos de ayuda y la casilla de términos sin estilo | Estilos iguales al resto de los campos |
| P1 | Aviso "Demostración académica" en todas las pantallas | Retirado |
| P1 | "Pendientes de verificar" con tarjetas sin el diseño del panel | Rehecha con los componentes del panel, orden por antigüedad y estado vacío |
| P1 | Cinco versiones distintas de "volver" y la mayoría de pantallas sin ninguna | Componente `Volver` único en las 18 pantallas internas, la ficha y la solicitud |
| P1 | Herramientas del panel administrativo sueltas, numeradas y con "ACTIVO" en todas; menú de usuario que repetía las nueve | Tres grupos por tarea; el menú lleva al panel y a las dos bandejas de decisión |
| P1 | Panel del refugio con dos tarjetas al mismo destino; panel del adoptante que repetía la barra y el cierre de sesión | Accesos únicos |
| P1 | Inicio: tarjetas que saltaban a anclas, sin acceso a mascotas perdidas, enlaces de registro duplicados | Cuatro accesos a páginas reales; pie de página según la sesión |
| P1 | Barra de filtros dentro de los contadores en Solicitudes recibidas | Movida debajo |
| P1 | Mascotas sin foto propia mostraban la misma imagen genérica | 21 fotos por especie (Wikimedia Commons, licencias en `CREDITOS.md`), marcadas como ilustrativas |
| P2 | Términos visibles "Albergue/Refugio", "Servicio" crudo, "RED HUella", "rehomean", frase cortada en Gestión de establecimientos, ejemplo de teléfono inválido | Corregidos |
| P2 | Accesibilidad: avisos no operables con teclado, botón de menú sin `aria-expanded`, tablas que ensanchaban la página en el celular, menú de usuario desarmado entre 851 y 1024 px | Corregidos |

### Pendiente (no se cambió)

- Colores escritos a mano en varias hojas de estilo en lugar de variables:
  homogeneizarlos cambia el aspecto general y no es seguro antes de la
  defensa.
- `home.css` redefine la tipografía de `body` para todo el sitio.
- Estados vacíos cuando un filtro no encuentra resultados en cinco
  listados personales.
