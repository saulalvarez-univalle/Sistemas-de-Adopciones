# Guion de defensa — Sistema web Red Huella

**Lunes 30 de noviembre de 2026 · Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico**

> **Propuesta base de 12 a 15 minutos.** El tiempo total no está
> confirmado. La sección final indica qué recortar para 10 minutos y qué
> agregar si hay 20.

---

## Cómo se aplican las observaciones del docente

| Observación | Cómo se cumple en este guion |
|---|---|
| Plantear el problema sin adelantar la solución | La diapositiva 1 solo describe la situación actual. Red Huella no se nombra hasta la diapositiva 2 |
| Diferenciar problema, propuesta y demostración | Diapositiva 1 = problema. Diapositivas 2 y 3 = propuesta. Diapositiva 4 = transición. Después, solo demostración |
| Llamarlo sistema web | Se dice siempre "sistema web Red Huella". La app Android se presenta como un complemento para adoptantes |
| Tecnologías según su función real | En la diapositiva 4 cada herramienta va con lo que hace en el sistema, no con una definición de manual |
| No repetir explicaciones al cambiar de rol | Cada función se muestra una sola vez, con un solo rol (ver el mapa al final) |
| Demostrar el sistema hosteado | Toda la demo es en `https://sistema-de-adopciones-e8cf4.web.app`, con la versión nueva desplegada |
| Presentación formal | Saludo, presentación del equipo, cierre y agradecimiento. Sin muletillas ni bromas internas |

---

## Preparación previa (domingo 29, sin falta)

1. **Desplegar la versión nueva** (`npm run build` y `npx firebase-tools deploy`).
   Sin esto, la demo muestra la versión anterior y las reglas anteriores.
2. **Datos de demostración:** ya están cargados en producción (32 cuentas
   ficticias; las contraseñas están en el archivo privado de accesos).
   Antes de ensayar, comprobar que:
   - "Luna" está Disponible en el Refugio Colitas del Valle (Tiquipaya);
   - Ana no tiene solicitudes activas y Bruno tiene una pendiente por Luna
     (así se ve qué pasa con otra persona cuando se concreta la adopción);
   - hay al menos un refugio o establecimiento pendiente de verificar;
   - hay una denuncia pendiente sobre otro refugio de demostración.
3. **Tres sesiones abiertas** en el navegador de la laptop (por ejemplo,
   tres perfiles de Chrome): Admin, Refugio Colitas del Valle y una
   ventana sin sesión. En el celular de Yubidsa, la cuenta de Ana.
   Así no se pierde tiempo iniciando sesión.
4. **Celular de Yubidsa:**
   - la PWA ya instalada;
   - la app Android instalada desde la rama `codex/apk-build-redhuella`;
   - la sesión del adoptante demo abierta en la app;
   - el celular proyectado (cable, Vysor o la cámara del aula). Probarlo
     antes.
5. Grabar un **video de respaldo** de toda la demo (ver el plan de
   respaldo).
6. Abrir la presentación en modo presentador.

---

## Parte 1 — Diapositivas (≈ 4 min, mitad cada uno)

### Diapositiva 1 · Problema y contexto — Saúl (≈ 1 min)

**Texto sugerido:**

> "Buenos días, ingeniero. Somos Saúl Álvarez y Yubidsa Bueno, y
> presentamos nuestro proyecto de Sistemas I.
>
> Partimos de una situación concreta. En Bolivia, quien quiere adoptar una
> mascota encuentra la información repartida en publicaciones de redes
> sociales, sin forma de saber si quien publica es un refugio real. Una
> vez que pregunta por un animal, no tiene manera de seguir en qué estado
> está su pedido. Los refugios reciben consultas por muchos canales a la
> vez y llevan su seguimiento a mano. Encontrar una veterinaria cercana o
> avisar que se perdió una mascota depende otra vez de grupos y
> publicaciones dispersas."

**Cuidado:** en esta diapositiva no se dice "Red Huella", "plataforma" ni
"nuestra solución".

### Diapositiva 2 · Objetivo, alcance y usuarios — Yubidsa (≈ 1 min)

**Texto sugerido:**

> "Frente a eso proponemos Red Huella, un sistema web que centraliza la
> adopción con refugios verificados.
>
> **Alcance:** los nueve departamentos del país, el catálogo de mascotas,
> las solicitudes de adopción con su seguimiento, un directorio de
> veterinarias y tiendas en un mapa, el muro de mascotas perdidas y la
> administración.
>
> **Fuera del alcance:** pagos, chat en línea y conexión con sistemas de
> otras instituciones.
>
> **Usuarios:** el visitante, el adoptante, el refugio, el establecimiento
> de servicios y la administración, con un superusuario que gestiona los
> roles."

### Diapositiva 3 · Funcionamiento general — Saúl (≈ 1 min)

**Texto sugerido:**

> "El funcionamiento sigue un ciclo:
>
> 1. Un refugio se registra, pero no aparece en público hasta que la
>    administración lo verifica.
> 2. Una vez verificado, publica sus mascotas.
> 3. Un adoptante ve una mascota y envía su solicitud con una ficha de
>    evaluación.
> 4. El refugio la aprueba o la rechaza con un motivo y, cuando entrega al
>    animal, registra la adopción. La mascota sale del catálogo y las demás
>    personas que la habían solicitado reciben un aviso.
>
> Sobre todo eso, la administración puede suspender a un responsable:
> deja de poder entrar y su refugio desaparece del público, sin borrar
> nada."

### Diapositiva 4 · Tecnologías y transición — Yubidsa (≈ 1 min)

**Texto sugerido:**

> "Cada herramienta cumple una función concreta:
>
> - **React con Vite** construye la interfaz web.
> - **Firebase Authentication** maneja las cuentas y las contraseñas.
> - **Cloud Firestore** guarda los datos, y sus **reglas de seguridad**
>   deciden en el servidor quién puede leer o modificar cada registro.
> - **Firebase Hosting** publica el sistema.
> - **Leaflet con OpenStreetMap** dibuja los mapas.
> - **Cloudinary** almacena las fotografías.
>
> En el celular, el mismo sistema web se instala como aplicación, y
> además tenemos una app Android nativa para adoptantes, hecha en Kotlin.
>
> Ahora vamos a mostrarlo funcionando en el sistema publicado."

---

## Parte 2 — Demostración (≈ 9 min)

**Historia que une la demo:** "Luna", una perrita del Refugio Colitas del Valle (Tiquipaya),
desde que alguien la ve en el catálogo hasta que queda adoptada, y lo que
hace la administración cuando un refugio no cumple.

| # | Expositor | Texto sugerido | Pantalla | Acción concreta | Resultado esperado | Tiempo |
|---|---|---|---|---|---|---|
| 1 | **Saúl** | "Así lo ve cualquier persona, sin cuenta." | Laptop, ventana sin sesión: Inicio → Adoptar | Filtrar Cochabamba, Tiquipaya y Perro. Abrir la ficha de Luna | Catálogo filtrado; ficha con fotos, datos y refugio | 1:00 |
| 2 | **Saúl** | "Los refugios y servicios que se ven aquí están verificados." | Refugios → Servicios | Mostrar una tarjeta de refugio y el mapa de servicios. Tocar "Cómo llegar" | Mapa con marcadores; enlace de ubicación | 0:45 |
| 3 | **Saúl** | "Si intenta adoptar sin cuenta, el sistema le pide entrar y después lo devuelve a la misma mascota. Desde aquí sigue Yubidsa en el celular." | Ficha de Luna | Tocar "Solicitar adopción" | Pantalla de login con el mensaje "Inicia sesión con tu cuenta de adoptante…" | 0:15 |
| 4 | **Yubidsa** | "En el celular, el sistema web se instala como aplicación." | Celular: ícono de Red Huella en la pantalla de inicio | Abrir la PWA y mostrar que se abre sin la barra del navegador. Volver | La misma web, a pantalla completa | 0:30 |
| 5 | **Yubidsa** | "Para el adoptante tenemos además la app Android." | App Android, con la sesión de Ana abierta | Catálogo → Luna → "Solicitar adopción" → completar la ficha → enviar | "Solicitud enviada". En "Mis solicitudes" aparece **Pendiente** | 1:30 |
| 6 | **Yubidsa** | "Si intento enviar otra solicitud por la misma mascota, el sistema no lo permite. Saúl, ahora lo recibe el refugio." | App Android | Intentar solicitar de nuevo | Aviso de que ya hay una solicitud activa | 0:20 |
| 7 | **Saúl** | "El refugio ve la solicitud con la ficha del adoptante." | Laptop, sesión del Refugio Colitas del Valle → Solicitudes recibidas | Distinguir a Ana de Bruno. Abrir los datos de Ana, escribir una observación y **aprobar** solo a Ana | Mensaje "aprobada"; Luna pasa a En proceso; la solicitud de Bruno queda en espera | 1:00 |
| 8 | **Yubidsa** | "El adoptante lo ve al instante." | App Android | Mirar Mis solicitudes | Estado **Aprobada** con la respuesta del refugio | 0:20 |
| 9 | **Saúl** | "Cuando entrega a Luna, el refugio registra la adopción." | Refugio → Aprobadas | "Registrar adopción concretada" → confirmar | Luna pasa a Adoptada, sale del catálogo y la solicitud de Bruno se cierra con un aviso | 0:40 |
| 10 | **Saúl** | "Ahora, la administración. Cada indicador lleva a lo que cuenta." | Laptop, sesión Admin → Panel administrativo | Mostrar los cuatro indicadores y las herramientas agrupadas (Verificación y moderación, Supervisión, Catálogos) | Los números coinciden con lo que se acaba de hacer | 0:30 |
| 11 | **Saúl** | "Un refugio nuevo no aparece hasta que lo verificamos." | Indicador "Pendientes de verificar" → bandeja → "Revisar refugio" | Verificar el refugio pendiente. Volver con "← Panel administrativo" | Pasa a Verificado y aparece en Refugios | 0:40 |
| 12 | **Saúl** | "Si llega una denuncia comprobada, actuamos desde donde encontramos el registro." | Refugios (vista pública con la sesión Admin) → "Gestionar" en el refugio de la denuncia ficticia | "Suspender cuenta…" → leer el efecto → escribir el motivo → Confirmar | El estado cambia a "Cuenta suspendida, oculto"; el refugio desaparece del listado y sus mascotas del catálogo; su enlace directo no se abre | 1:10 |
| 13 | **Saúl** | "No se borra nada: el registro sigue localizable y se puede reactivar." | Gestión de refugios, filtro Visibilidad = "Cuenta suspendida" | Reactivar → confirmar | "Cuenta reactivada"; vuelve al público | 0:30 |
| 14 | **Yubidsa** | Cierre (texto abajo) | Diapositiva 4 o pantalla de inicio | — | — | 0:30 |

**Reparto del tiempo:** Saúl, unos 6 min 30 s de demo web. Yubidsa, unos
3 min de demo móvil y el cierre. En las diapositivas, mitad y mitad.

**Cierre (Yubidsa):**

> "Con esto mostramos el ciclo completo: un refugio verificado publica, un
> adoptante solicita desde su celular, el refugio decide y registra la
> adopción, y la administración puede retirar a quien no cumple sin perder
> la información. Gracias, ingeniero. Quedamos atentos a sus preguntas."

### Mapa de funciones: cada una se muestra una sola vez

| Función | Quién la muestra | Rol |
|---|---|---|
| Catálogo, filtros, ficha | Saúl | Visitante |
| Refugios, mapa de servicios | Saúl | Visitante |
| Pedido de inicio de sesión | Saúl | Visitante |
| PWA instalada | Yubidsa | — |
| Solicitud y seguimiento | Yubidsa | Adoptante (Android) |
| Evaluar y concretar | Saúl | Refugio |
| Panel, verificación, suspensión y reactivación | Saúl | Admin |

---

## Qué recortar o agregar

**Para 10 minutos:**

- Quitar el tramo 2 (servicios) y el tramo 10 (contadores).
- Juntar los tramos 8 y 9: mostrar el estado final en el celular después
  de concretar.

**Si hay 20 minutos, agregar:**

- Favoritos y notificaciones (Yubidsa, en la PWA).
- Moderación de la denuncia, registrando su resolución (Saúl).
- Supervisión de solicitudes (Saúl).
- Muro de mascotas perdidas (Yubidsa).

---

## Plan de respaldo ante una falla de conexión

1. **Video grabado** el domingo con la demo completa sobre el sistema
   hosteado (pantalla de la laptop y del celular). Se reproduce sin
   internet y cada uno narra su parte encima.
2. **Hotspot del celular de Saúl**, ya configurado en la laptop.
3. **Capturas en orden** de cada resultado esperado de la tabla, en una
   carpeta, por si tampoco funciona el video.
4. Si falla solo la proyección del celular, Yubidsa muestra los tramos 5 a
   8 en la PWA desde la laptop, en una ventana con el tamaño de un
   celular.
5. Decirlo con calma: "Por la conexión, vamos a mostrar la grabación del
   sistema publicado, hecha ayer." No improvisar con el servidor local:
   el docente pidió el sistema hosteado.

---

## Preguntas probables y respuestas breves

| Pregunta | Respuesta (basada en el código) |
|---|---|
| ¿Por qué Firestore y no una base relacional? | El hosting, la autenticación y la base vienen en el mismo servicio gratuito, y las reglas de seguridad se evalúan en el servidor. A cambio, no hay JOIN ni claves foráneas: las relaciones las mantenemos con IDs y las comprueban las reglas |
| ¿Qué pasa si alguien manipula la página desde el navegador? | Nada de lo importante se decide en la página. `firestore.rules` rechaza en el servidor, por ejemplo, que un refugio lea solicitudes ajenas, que alguien se asigne Admin o que una cuenta suspendida escriba. Lo verificamos con 58 pruebas automatizadas |
| Si suspenden a alguien que ya está conectado, ¿qué pasa? | Su sesión se cierra en ese momento, porque la aplicación escucha su perfil en tiempo real. Aunque no se cerrara, las reglas ya rechazan cualquier escritura suya |
| ¿Se puede borrar un refugio o una adopción? | No. Usamos borrado lógico: suspender, retirar la verificación o dar de baja. Borrar dejaría solicitudes apuntando a un documento inexistente, porque Firestore no borra en cascada |
| ¿Cómo se crea un administrador? | No desde el registro, que solo ofrece adoptante, refugio y servicio. El primer superusuario se asigna en la consola de Firebase, y solo un superusuario cambia roles |
| ¿Por qué el administrador no aprueba las solicitudes? | Porque quien conoce al animal y lo entrega es el refugio. La administración supervisa todas las solicitudes, pero no decide en su nombre |
| ¿Dónde se guardan las contraseñas? | En ningún documento nuestro. Las gestiona Firebase Authentication |
| ¿Es multiplataforma? | El sistema web funciona en computadora y se instala en el celular como PWA. Además hay una app Android nativa para adoptantes |
| ¿Qué limitaciones tiene? | Usamos el plan gratuito, sin funciones en el servidor. Por eso las notificaciones las crea el navegador de quien actúa, y no se puede deshabilitar un usuario de Firebase Auth: la suspensión se aplica con las reglas. Está documentado |
| ¿Cómo cuentan los indicadores? | Leemos las colecciones y contamos en el navegador. Firestore tiene consultas de conteo en el servidor; con más volumen las usaríamos |
| ¿Trabajan con SEDES? | Es el cliente institucional previsto. Hoy no hay integración con sus sistemas, y no lo afirmamos |

---

## Orden de ensayo

1. **Domingo, mañana:** cada uno lee sus dos diapositivas en voz alta con
   cronómetro (objetivo: 1 minuto cada una).
2. **Domingo, mediodía:** desplegar y preparar las cuentas de demo
   (sección "Preparación previa").
3. **Domingo, tarde:** ensayo completo con cambios de expositor, dos veces
   seguidas. Anotar cuánto tarda cada tramo.
4. **Domingo, noche:** grabar el video de respaldo en el tercer ensayo.
5. **Lunes, antes de entrar:** probar la conexión y la proyección del
   celular. Volver a dejar a Luna en Disponible (y la solicitud de Bruno pendiente) y al refugio de demo
   activo.
