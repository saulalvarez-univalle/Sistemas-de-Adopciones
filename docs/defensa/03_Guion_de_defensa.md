# Guion de defensa — Sistema web Red Huella

**Lunes 30 de noviembre de 2026 · Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico**

La demostración recorre **todo el sistema, rol por rol**: cada pantalla, cada
registro y cada decisión. Saúl presenta la mayor parte: el sistema web, el
refugio, el establecimiento y la administración. Yubidsa presenta la parte
móvil (PWA y app Android) y lo que hace el adoptante.

| Versión | Duración | Qué incluye |
|---|---|---|
| **Completa** | ≈ 28 min | Todos los tramos de este guion |
| **Estándar** | ≈ 20 min | Sin los tramos marcados "○" |
| **Núcleo** | ≈ 16 min | Solo los tramos marcados "★" |

El tiempo exacto no está confirmado. Se ensaya la versión completa y, si el
docente pide acortar, se pasa a la estándar o al núcleo sin cambiar el
orden.

Los valores que se escriben en cada formulario están en
**"Datos para llenar cada formulario"** (documento 08). Conviene tenerlo
impreso o abierto en el celular de quien no está exponiendo.

---

## Cómo se aplican las observaciones del docente

| Observación | Cómo se cumple en este guion |
|---|---|
| Plantear el problema sin adelantar la solución | La diapositiva 1 solo describe la situación actual. Red Huella no se nombra hasta la diapositiva 2 |
| Diferenciar problema, propuesta y demostración | Diapositiva 1 = problema. Diapositivas 2 y 3 = propuesta. Diapositiva 4 = transición. Después, solo demostración |
| Llamarlo sistema web | Se dice siempre "sistema web Red Huella". La app Android se presenta como un complemento para adoptantes |
| Tecnologías según su función real | En la diapositiva 4 cada herramienta va con lo que hace en el sistema |
| Presentar todo el proyecto | La demo recorre las pantallas de los cinco roles. Lo que no entra en el tiempo está en el mapa de funciones, con el capítulo del manual en video donde se ve |
| No repetir explicaciones al cambiar de rol | Cada función se muestra una sola vez, con un solo rol |
| Demostrar el sistema hosteado | Toda la demo es en `https://sistema-de-adopciones-e8cf4.web.app` |
| Presentación formal | Saludo, presentación del equipo, cierre y agradecimiento |

---

## Preparación previa (domingo 29, sin falta)

1. **Desplegar la versión nueva:** `npm run build` y luego
   `npx firebase-tools deploy`. Sin esto, la demo muestra la versión y las
   reglas anteriores.
2. **Publicar las mascotas de las especies que faltan:**
   `npm run publicar:demo -- --probar` y, si todo sale "lista para
   publicar", `npm run publicar:demo`. Pide la contraseña de demostración
   (archivo privado de accesos). Agrega 10 mascotas: aves, cobayos,
   hámsters, reptiles, una coneja y una gata. Si un correo de refugio no
   coincide, se corrige en `pruebas/mascotas-demo.json`. Ya hecho el 29-11.
   **Corregir fotos y razas** de las mascotas publicadas (varias tenían
   fotos de animales distintos y raza "Sin especificar"):
   `npm run corregir:demo -- --probar` y luego `npm run corregir:demo`.
   Pide la contraseña de `admin@redhuella.test`. Después, el buscador de
   "Mis mascotas" filtra por raza (por ejemplo, "mestiz" o "belier").
3. **Estado de los datos antes de la defensa:**
   - Luna está Disponible en el Refugio Colitas del Valle (Tiquipaya);
   - Bruno tiene una solicitud pendiente por Luna;
   - Ana no tiene ninguna solicitud activa;
   - el Refugio Segunda Huella (Quillacollo) está Pendiente de verificar;
   - el Hogar Huellas del Mamoré (Trinidad) está activo y Draco se ve en
     el catálogo;
   - Toto (La Paz) está Disponible;
   - no existe la especie "Pez" ni la mascota "Tobi".

   **En los ensayos no se usa a Luna**, porque una adopción concretada no
   se deshace desde la interfaz (a propósito). Se ensaya con Sol y luego
   con Coco, del mismo refugio. Al terminar cada ensayo se siguen los
   pasos "Después de cada ensayo" del documento 08.
4. **Laptop:** cuatro perfiles de Chrome con la sesión ya abierta, para no
   perder tiempo:
   1. **Visitante**, sin sesión;
   2. **Refugio Colitas del Valle**;
   3. **Admin**;
   4. **Nuevo**, sin sesión, para crear la cuenta de la veterinaria.

   Zoom al 110 %. Las fotos `tobi-1.jpg` y `tobi-2.jpg` en el escritorio.
5. **Celular de Yubidsa:**
   - la PWA instalada, con la sesión de Ana;
   - la app Android instalada desde `main`, **sin sesión** (se crea una
     cuenta en vivo y luego se entra como Ana);
   - la foto `rayo-1.jpg` en la galería del celular;
   - el celular proyectado (cable, Vysor o la cámara del aula), probado
     antes.
6. Grabar un **video de respaldo** de toda la demo (ver el plan de
   respaldo).
7. Abrir la presentación en modo presentador.

---

## Parte 1 — Diapositivas (≈ 4 min, mitad cada uno)

### Diapositiva 1 · Problema y contexto — Saúl (≈ 1 min)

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
> Ahora vamos a recorrer el sistema publicado, rol por rol."

---

## Parte 2 — Demostración rol por rol

**Historia que une la demo:** Ana quiere adoptar a **Luna**, una perrita
del Refugio Colitas del Valle (Tiquipaya). En el camino:

- el refugio publica a un perro nuevo, Tobi;
- una veterinaria nueva se registra;
- Ana publica una alerta y denuncia a un refugio con datos falsos;
- la administración verifica, modera y supervisa todo.

**Marcas:** ★ = tramo del núcleo. ○ = se quita en la versión estándar.
Sin marca = versión estándar y completa.

### Bloque A · Visitante, sin cuenta — Saúl, laptop, perfil "Visitante" (≈ 4 min)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| A1 ★ | "Así lo ve cualquier persona, sin cuenta. El inicio explica qué es Red Huella y lleva a sus cuatro secciones." | **Inicio:** bajar por la portada, las cuatro tarjetas (Adoptar, Refugios, Servicios, Mascotas perdidas), "Nosotros" y el pie de página | Cada tarjeta lleva a su página real | 0:40 |
| A2 ★ | "El catálogo reúne las mascotas de todos los refugios verificados del país, de siete especies." | **Adoptar:** filtrar por Especie = Ave doméstica (aparecen Pico y Lima), luego Reptiles. "Limpiar filtros". Después Cochabamba, Tiquipaya y Perro | El contador "coinciden con tu búsqueda" cambia con cada filtro | 1:00 |
| A3 ★ | "La ficha muestra todo lo que el adoptante necesita para decidir." | Abrir la **ficha de Luna**: foto, datos (edad, tamaño, sexo, raza), refugio y estado. Para mostrar la galería con dos fotos, la ficha de Nieve (mismo refugio) | Ficha con fotos y el refugio que la publica | 0:30 |
| A4 ★ | "Para adoptar hay que tener cuenta. El sistema lo pide y después devuelve a la misma mascota." | Tocar "Solicitar adopción" | Pantalla de inicio de sesión con el mensaje para adoptantes | 0:15 |
| A5 | "Los refugios que se ven aquí están verificados. Cada tarjeta tiene sus datos de contacto y sus mascotas." | **Refugios:** filtrar por Cochabamba. En Colitas del Valle: teléfono, horario, "Ver ubicación" y "Ver todas" | Mapa del refugio y sus mascotas | 0:40 |
| A6 | "El directorio de servicios muestra en el mapa veterinarias, tiendas y peluquerías verificadas." | **Servicios:** filtrar por Veterinaria, tocar un marcador y "Cómo llegar →" | Se abre la ruta en el mapa | 0:40 |
| A7 ○ | "Y el muro de mascotas perdidas y encontradas, que cualquiera puede consultar. Publicar requiere cuenta: lo mostrará Yubidsa." | **Perdidas:** filtros por tipo y zona | Muro con alertas | 0:20 |

**Transición (Saúl):** "Ahora, la experiencia del adoptante en el celular.
Yubidsa."

### Bloque B · Adoptante en el celular — Yubidsa (≈ 4 min)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| B1 ★ | "En el celular, el sistema web se instala como una aplicación: queda en la pantalla de inicio y se abre a pantalla completa." | **PWA:** abrir el ícono de Red Huella | El mismo sistema, sin la barra del navegador | 0:30 |
| B2 ○ | "Para el adoptante tenemos además una app Android nativa. Primero, crear una cuenta." | **App Android → Crear cuenta de adoptante:** mostrar los errores (correo inválido, celular de 4 dígitos, contraseñas distintas) y luego registrar a Camila (documento 08, 1.a). Cerrar sesión | La cuenta queda creada como Adoptante y entra a la app | 1:00 |
| B3 ★ | "Ahora entro con la cuenta de Ana, que quiere adoptar a Luna." | **App Android:** iniciar sesión como Ana → buscar "Luna" → ficha → "Quiero adoptar a Luna" → llenar la ficha (documento 08, 5.a). Mostrar el error de motivación corta → enviar | La solicitud queda registrada. En "Mis solicitudes", **Pendiente** | 1:30 |
| B4 ★ | "Si intento enviar otra solicitud por la misma mascota, el sistema no lo permite." | Intentar solicitar de nuevo | "Ya tienes una solicitud activa para esta mascota." | 0:20 |
| B5 | "Desde la PWA, Ana también solicita a Pimienta y guarda favoritos." | **PWA:** ficha de Pimienta → "Solicitar adopción" (documento 08, 5.b). Tocar ♡ en Pico y en Nieve → "Mis favoritos" | Solicitud enviada; dos favoritos guardados | 1:00 |

**Transición (Yubidsa):** "Saúl, ahora las solicitudes las recibe el
refugio."

### Bloque C · Refugio — Saúl, perfil "Refugio Colitas del Valle" (≈ 4 min 30 s)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| C1 ★ | "Cada rol tiene su panel. El refugio administra su ficha, sus mascotas y sus solicitudes." | **Mi panel:** las cuatro tarjetas y el menú de usuario | Accesos propios del refugio | 0:20 |
| C2 ○ | "La ficha del refugio es lo que ve el público. Se registra una vez y se puede actualizar." | **Mi refugio:** recorrer el formulario y el mapa de ubicación. Cambiar el horario (documento 08, 3) → guardar | "La información del refugio se actualizó correctamente."; el cambio se ve en Refugios | 0:40 |
| C3 ★ | "Publicar una mascota: el refugio la registra con sus fotos y aparece en el catálogo de inmediato." | **Mis mascotas → "Registrar una mascota":** probar edad 30 (error), luego registrar a Tobi (documento 08, 4.a) subiendo las dos fotos. Cambiar al perfil "Visitante" y buscarlo | Tobi está en el catálogo como Disponible, con la categoría "Joven" calculada sola | 1:30 |
| C4 ○ | "Se puede editar, marcar como No disponible o dar de baja, sin borrar el registro." | Editar a Tobi (edad 3). Mostrar sin ejecutar "No disponible" y "Dar de baja" | La categoría pasa a "Adulto" | 0:30 |
| C5 ★ | "Aquí llegan las solicitudes, con la ficha que llenó cada adoptante. El refugio decide, porque es quien conoce al animal." | **Solicitudes recibidas:** filtrar por Luna. Distinguir a Ana de Bruno, abrir los datos de Ana, escribir la observación (documento 08, 6.a) → "Aprobar solicitud" | Ana queda Aprobada; Luna pasa a En proceso; la solicitud de Bruno queda en espera | 1:00 |
| C6 | "Rechazar exige un motivo, que le llega al adoptante." | Solicitud de Ana por Pimienta → "Rechazar" sin motivo (error) → con motivo (documento 08, 6.b) | Rechazada, con el motivo guardado | 0:30 |

**Transición (Saúl):** "Yubidsa, ¿qué ve Ana?"

### Bloque D · El adoptante recibe la respuesta — Yubidsa (≈ 40 s)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| D1 ★ | "Ana lo ve al instante, con la respuesta del refugio." | **App Android → Mis solicitudes** | Luna: **Aprobada**, con la observación. Pimienta: **Rechazada**, con el motivo | 0:20 |
| D2 | "Y en la campana de notificaciones." | **PWA:** abrir la campana → "Marcar todas como leídas" | Los dos avisos | 0:20 |

### Bloque E · Adopción concretada — Saúl, perfil Refugio (≈ 40 s)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| E1 ★ | "Cuando entrega a Luna, el refugio registra la adopción. Si no se concretara, la devolvería a Disponible con un motivo." | Sección **"Aprobadas · pendientes de concretar"** → "Registrar adopción concretada" → confirmar | Luna pasa a Adoptada y sale del catálogo; la solicitud de Bruno se cierra con un aviso | 0:40 |

### Bloque F · Más funciones del adoptante — Yubidsa, PWA (≈ 2 min)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| F1 | "Ana ya tiene a Luna en su historial de adopciones." | **Mis mascotas adoptadas** | Luna aparece como adoptada | 0:20 |
| F2 | "Si una mascota se pierde, el adoptante publica una alerta con foto y teléfono." | **Perdidas → "Publicar una alerta":** datos de Rayo (documento 08, 8.a) con la foto desde la galería → publicar. Luego "Marcar como resuelta" | La alerta aparece en el muro y después queda resuelta | 1:00 |
| F3 | "Cualquier usuario puede denunciar un contenido sospechoso. La denuncia va a la administración." | **Refugios →** tarjeta del Hogar Huellas del Mamoré → "Reportar contenido" (documento 08, 9) | "Gracias. Tu reporte llegó a la administración y será revisado." | 0:40 |

**Transición (Yubidsa):** "Saúl, la denuncia ya llegó a la administración."

### Bloque G · Establecimiento de servicios — Saúl, perfil "Nuevo" (≈ 1 min 30 s)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| G1 | "Antes de la administración, un rol más: una veterinaria se registra para aparecer en el directorio." | **Crear cuenta:** tipo "Veterinaria / Tienda / Peluquería" (documento 08, 1.b) → **Mi establecimiento** (documento 08, 2) con su ubicación en el mapa → guardar | Queda **Pendiente de verificación**. En el perfil "Visitante" todavía no aparece en Servicios | 1:30 |

### Bloque H · Administración — Saúl, perfil "Admin" (≈ 6 min)

| # | Texto sugerido | Pantalla y acción | Resultado esperado | Tiempo |
|---|---|---|---|---|
| H1 ★ | "La administración tiene su propio panel. Cada indicador lleva a los registros que cuenta, y las herramientas están agrupadas por tarea." | **Panel administrativo:** los cuatro indicadores; grupos Verificación y moderación, Supervisión y Catálogos del sistema | Los números reflejan lo que se acaba de hacer | 0:30 |
| H2 ★ | "Nada aparece en público sin verificación. Esta bandeja junta refugios y establecimientos, del más antiguo al más nuevo." | Indicador **"Pendientes de verificar"** → Veterinaria Huellitas Sacaba → "Verificar establecimiento". Luego el Refugio Segunda Huella → "Verificar refugio" (solo el lunes; en los ensayos se verifica únicamente la veterinaria). Volver con "← Panel administrativo" | Los dos pasan a Verificado. En el perfil "Visitante", la veterinaria ya está en el mapa | 1:00 |
| H3 ★ | "La denuncia de Ana. Se revisa, se registra qué se hizo y se actúa sobre el responsable." | **Denuncias:** la de Ana → resolución (documento 08, 10) → "Marcar como atendida" | La denuncia queda atendida | 0:30 |
| H4 ★ | "Suspender no borra nada: la cuenta deja de entrar, y su refugio y sus mascotas desaparecen del público." | **Refugios** (vista pública con la sesión Admin) → Hogar Huellas del Mamoré → "Gestionar" → "Suspender cuenta…" → leer el efecto → motivo → confirmar. En el perfil "Visitante", buscar a Draco | "Cuenta suspendida, oculto"; el refugio no se lista y Draco ya no está en el catálogo | 1:00 |
| H5 ★ | "El registro sigue localizable y se puede reactivar." | Gestión de refugios, filtro Visibilidad = "Cuenta suspendida" → "Reactivar" → confirmar | "Cuenta reactivada"; vuelve al público | 0:30 |
| H6 | "La administración supervisa todas las solicitudes, pero no decide: eso es del refugio." | **Solicitudes de adopción:** filtrar por estado y por refugio. Ver la de Luna (Concretada) y la de Pimienta (Rechazada) | Listado de solo lectura | 0:30 |
| H7 ○ | "Si una publicación es indebida, la administración la retira del catálogo y la puede devolver." | **Mascotas:** Toto → "Retirar publicación" → confirmar → "Reactivar" | Toto sale del catálogo y vuelve | 0:30 |
| H8 ○ | "Las especies son un catálogo administrable: se agregan o se deshabilitan sin tocar el código." | **Especies:** agregar "Pez" → mostrar que aparece al registrar mascotas → "Deshabilitar" | Pez queda deshabilitada | 0:30 |
| H9 | "Y los reportes, por rango de fechas, descargables en CSV." | **Reportes:** desde el 1 de noviembre de 2026 hasta hoy → "Actualizar datos" → "Descargar CSV" | Indicadores del periodo y archivo descargado | 0:30 |
| H10 ○ | "Por último, el superusuario. Es el único que cambia roles: nadie se registra como administrador. Ese cambio se hace en la consola de Firebase, y las reglas impiden que un administrador lo haga." | Explicación oral, con el panel en pantalla | — | 0:20 |

### Cierre — Yubidsa (≈ 30 s)

> "Con esto mostramos el sistema completo: el visitante que busca, el
> adoptante que solicita desde su celular, el refugio que publica y
> decide, el establecimiento que se suma al directorio y la
> administración que verifica, modera y supervisa sin perder la
> información. Gracias, ingeniero. Quedamos atentos a sus preguntas."

### Reparto del tiempo (versión completa)

| Expositor | Diapositivas | Demo | Total |
|---|---|---|---|
| Saúl | 2 min | ≈ 17 min (bloques A, C, E, G y H) | ≈ 19 min |
| Yubidsa | 2 min | ≈ 7 min (bloques B, D y F, y el cierre) | ≈ 9 min |

---

## Mapa de funciones: dónde se muestra cada una

Cada función se muestra **una sola vez**. Lo que no entra en la defensa se
ve en el manual en video (columna "Video").

### Visitante

| Función | Defensa | Video |
|---|---|---|
| Inicio y sus secciones | A1 | Cap. 1 |
| Catálogo con filtros (departamento, municipio, especie, edad, tamaño, sexo) | A2 | Cap. 1 |
| Ficha de mascota con galería | A3 | Cap. 1 |
| Redirección al iniciar sesión | A4 | Cap. 1 |
| Refugios: filtros, contacto, ubicación, sus mascotas | A5 | Cap. 1 |
| Servicios en el mapa, "Cómo llegar" | A6 | Cap. 1 |
| Muro de mascotas perdidas | A7 | Cap. 1 |
| Página no encontrada (enlace roto) | — | Cap. 1 |

### Cuenta

| Función | Defensa | Video |
|---|---|---|
| Crear cuenta con validaciones | B2 (Android), G1 (web) | Cap. 2 |
| Iniciar sesión y error de contraseña | B3 | Cap. 2 |
| Recuperar contraseña | — | Cap. 2 |
| Mi perfil: datos, ubicación y foto | — | Cap. 3 |
| Menú de usuario según el rol | C1 | Cap. 2 |

### Adoptante

| Función | Defensa | Video |
|---|---|---|
| PWA instalada | B1 | Cap. 4 |
| App Android: registro, catálogo, refugios, solicitud | B2, B3 | Cap. 4 |
| Bloqueo de solicitud duplicada | B4 | Cap. 3 |
| Solicitud desde la web, favoritos | B5 | Cap. 3 |
| Seguimiento: Aprobada / Rechazada con respuesta | D1 | Cap. 3 y 4 |
| Notificaciones | D2 | Cap. 3 |
| Cancelar una solicitud pendiente | — | Cap. 3 y 4 |
| Mis mascotas adoptadas | F1 | Cap. 3 |
| Publicar alerta y marcarla resuelta | F2 | Cap. 3 |
| Reportar contenido | F3 | Cap. 3 |

### Refugio

| Función | Defensa | Video |
|---|---|---|
| Panel del refugio | C1 | Cap. 5 |
| Registrar el refugio (queda pendiente) | — | Cap. 5 |
| Editar la ficha del refugio | C2 | Cap. 5 |
| Registrar mascota con fotos | C3 | Cap. 5 |
| Editar, No disponible, dar de baja | C4 | Cap. 5 |
| Aprobar con observación | C5 | Cap. 5 |
| Rechazar con motivo obligatorio | C6 | Cap. 5 |
| Registrar adopción concretada | E1 | Cap. 5 |
| "La adopción no se concretó" | (se menciona en E1) | Cap. 5 |

### Establecimiento de servicios

| Función | Defensa | Video |
|---|---|---|
| Registro y ficha del establecimiento | G1 | Cap. 6 |

### Administración y superusuario

| Función | Defensa | Video |
|---|---|---|
| Panel con indicadores y herramientas | H1 | Cap. 7 |
| Bandeja de pendientes; verificar refugio y establecimiento | H2 | Cap. 7 |
| Rechazar o retirar la verificación con motivo | — | Cap. 7 |
| Atender o desestimar denuncias | H3 | Cap. 7 |
| Suspender y reactivar cuentas | H4, H5 | Cap. 7 |
| Supervisar solicitudes | H6 | Cap. 7 |
| Retirar y devolver publicaciones | H7 | Cap. 7 |
| Especies | H8 | Cap. 7 |
| Reportes y CSV | H9 | Cap. 7 |
| Catálogos base | — | Cap. 8 |
| Roles (superusuario) | H10 | Cap. 8 |

---

## Qué recortar si el docente pide menos tiempo

- **Versión estándar (≈ 20 min):** quitar los tramos ○: A7, B2, C2, C4,
  H7, H8 y H10.
- **Versión núcleo (≈ 16 min):** dejar solo los tramos ★. Decir en una
  frase lo que no se muestra: "El sistema también tiene favoritos,
  alertas de mascotas perdidas, denuncias, reportes y gestión de
  especies, que están en el manual en video."
- **Si piden cortar en medio de la demo:** saltar directamente a H1 y
  mostrar H4 (suspensión), que resume la idea de control del sistema.

---

## Plan de respaldo ante una falla de conexión

1. **Video grabado** el domingo con la demo completa sobre el sistema
   hosteado (pantalla de la laptop y del celular). Se reproduce sin
   internet y cada uno narra su parte encima.
2. **Hotspot del celular de Saúl**, ya configurado en la laptop.
3. **Capturas en orden** de cada resultado esperado, en una carpeta, por
   si tampoco funciona el video.
4. Si falla solo la proyección del celular, Yubidsa muestra los bloques B,
   D y F en la PWA desde la laptop, en una ventana del tamaño de un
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
| ¿Se puede borrar un refugio o una adopción? | Desde el sistema, no. Usamos borrado lógico: suspender, retirar la verificación o dar de baja. Borrar dejaría solicitudes apuntando a un documento inexistente, porque Firestore no borra en cascada. Las reglas reservan el borrado físico de refugios y establecimientos al superusuario, para casos excepcionales desde la consola |
| ¿Cómo se crea un administrador? | No desde el registro, que solo ofrece adoptante, refugio y establecimiento. El superusuario cambia el rol en la consola de Firebase; las reglas solo le permiten ese cambio a él. No hay una pantalla para eso: es una operación excepcional |
| ¿Por qué el administrador no aprueba las solicitudes? | Porque quien conoce al animal y lo entrega es el refugio. La administración supervisa todas las solicitudes, pero no decide en su nombre |
| ¿Por qué un refugio no aparece apenas se registra? | Para que el público solo vea refugios y establecimientos revisados. Las reglas impiden publicar mascotas desde un refugio que no está verificado |
| ¿Dónde se guardan las contraseñas? | En ningún documento nuestro. Las gestiona Firebase Authentication |
| ¿Dónde se guardan las fotos? | En Cloudinary. Firestore guarda solo el enlace. También se puede pegar el enlace de una imagen |
| ¿Es multiplataforma? | El sistema web funciona en computadora y se instala en el celular como PWA. Además hay una app Android nativa para adoptantes |
| ¿Por qué la app Android es solo para adoptantes? | Porque es el rol que más usa el celular. Las tareas del refugio y de la administración, con formularios largos y tablas, se hacen mejor en la web, que también funciona en el celular |
| ¿Qué limitaciones tiene? | Usamos el plan gratuito, sin funciones en el servidor. Por eso las notificaciones las crea el navegador de quien actúa, y no se puede deshabilitar un usuario de Firebase Auth: la suspensión se aplica con las reglas. Está documentado |
| ¿El administrador puede editar los datos de un refugio? | No. Los corrige el propio refugio. La administración verifica, rechaza con motivo o suspende, para que cada dato tenga un responsable |
| ¿Cómo cuentan los indicadores? | Leemos las colecciones y contamos en el navegador. Firestore tiene consultas de conteo en el servidor; con más volumen las usaríamos |
| ¿Los datos son reales? | No. Son datos ficticios de demostración: correos del dominio reservado `.test`, teléfonos de ejemplo y fotos con licencia libre de Wikimedia Commons |
| ¿Trabajan con SEDES? | Es el cliente institucional previsto. Hoy no hay integración con sus sistemas, y no lo afirmamos |

---

## Orden de ensayo

1. **Domingo, mañana:** cada uno lee sus dos diapositivas en voz alta con
   cronómetro (objetivo: 1 minuto cada una).
2. **Domingo, mediodía:** desplegar, publicar las mascotas nuevas y
   preparar los perfiles de Chrome y el celular (sección "Preparación
   previa").
3. **Domingo, tarde:** ensayo completo con cambios de expositor, dos veces
   seguidas, **con Sol y luego con Coco en lugar de Luna**. Anotar cuánto
   tarda cada bloque. Después de cada ensayo, dejar los datos como al
   inicio (documento 08).
4. **Domingo, noche:** grabar el video de respaldo en el tercer ensayo.
5. **Lunes, antes de entrar:** probar la conexión y la proyección del
   celular. Revisar la lista del punto 3 de la preparación.
