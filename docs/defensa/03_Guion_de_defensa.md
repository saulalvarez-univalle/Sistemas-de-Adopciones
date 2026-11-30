# Guion de defensa — Sistema web Red Huella

**Lunes 30 de noviembre de 2026 · Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico**

La defensa sigue el **video de ensayo** (≈ 25 min), que se grabó con
Firebase local y datos de prueba. **En vivo se repite el mismo recorrido
sobre el sistema publicado**
(`https://sistema-de-adopciones-e8cf4.web.app`). Saúl presenta el sistema
web, el refugio, el establecimiento y la administración. Yubidsa presenta
la parte móvil (PWA y app Android) y lo que hace el adoptante.

Son **42 tramos**, numerados igual que en el teleprompter (Teleprompter 4,
documento 09). Cada tramo tiene lo que se dice y, debajo, lo que se hace
en pantalla. Los textos para cada formulario van completos.

| Versión | Duración | Qué incluye |
|---|---|---|
| **Completa** | ≈ 25 min | Los 42 tramos |
| **Estándar** | ≈ 20 min | Sin los tramos 18, 35 y 37 a 40 |
| **Núcleo** | ≈ 16 min | Además, sin los tramos 9, 10, 15, 24, 25 y 36 |

Lo que se **crea en vivo** usa los datos de "06 Datos para pruebas", con
sus fotos: la adoptante Lucía, el cobayo Tofi, la alerta por Bombón, la
Clínica Veterinaria Pata Sana y el Refugio Cola Feliz. Luna, Ana, Bruno,
Pimienta, Nieve, Pico y el Hogar Huellas del Mamoré ya existen en el
sistema publicado. Todos los valores están también en "Datos para llenar
cada formulario" (documento 08).

---

## Cómo se aplican las observaciones del docente

| Observación | Cómo se cumple en este guion |
|---|---|
| Plantear el problema sin adelantar la solución | El tramo 1 solo describe la situación actual. Red Huella no se nombra hasta el tramo 2 |
| Diferenciar problema, propuesta y demostración | Tramo 1 = problema. Tramos 2 y 3 = propuesta. Tramo 4 = tecnologías y transición. Del 5 en adelante, solo demostración |
| Llamarlo sistema web | Se dice "sistema web Red Huella". La app Android se presenta como un complemento para adoptantes |
| Tecnologías según su función real | En el tramo 4 cada herramienta va con lo que hace en el sistema |
| Presentar todo el proyecto | La demo recorre los cinco roles, más registro, recuperación, perfil, cancelación, rechazo, desestimación, catálogos base y superusuario |
| No repetir explicaciones al cambiar de rol | Cada función se muestra una sola vez, con un solo rol |
| Demostrar el sistema hosteado | Toda la demo es en el sistema publicado. El video local es solo el ensayo y el respaldo |
| Presentación formal | Saludo, presentación del equipo, cierre y agradecimiento |

---

## Preparación previa (domingo 29, sin falta)

1. **Desplegar la versión nueva:** `npm run build` y luego
   `npx firebase-tools deploy`.
2. **Mascotas de todas las especies y fotos corregidas:** `npm run
   publicar:demo` (ya hecho el 29-11) y `npm run corregir:demo -- --probar`
   y luego `npm run corregir:demo` (contraseña de `admin@redhuella.test`).
3. **Estado de los datos antes de la defensa:**
   - Luna y Pimienta están Disponibles en el Refugio Colitas del Valle
     (Tiquipaya), y Nieve también;
   - Bruno tiene una solicitud pendiente por Luna;
   - Ana no tiene solicitudes activas por Luna, Pimienta ni Nieve;
   - el Refugio Segunda Huella (Quillacollo) está Pendiente de verificar;
   - el Hogar Huellas del Mamoré (Trinidad) está activo y Draco se ve en
     el catálogo;
   - no existen la mascota Tofi, la especie Hurón, la Clínica Veterinaria
     Pata Sana ni el Refugio Cola Feliz.

   **En los ensayos no se usa a Luna**, porque una adopción concretada no
   se deshace desde la interfaz (a propósito). Se ensaya con Sol y luego
   con Coco, del mismo refugio. Al terminar cada ensayo se siguen los
   pasos "Después de cada ensayo" del documento 08.
4. **Laptop:** cuatro perfiles de Chrome: **Visitante** (sin sesión),
   **Refugio Colitas del Valle**, **Admin** y **Nuevo** (sin sesión, para
   crear la veterinaria y el refugio). Zoom al 110 %. En el escritorio,
   desde "06 Datos para pruebas/Fotos": `tofi-1.jpg`, `tofi-2.jpg`,
   `veterinaria-1.jpg` y `cola-feliz-1.jpg`. **Teleprompter 4** abierto con
   **Guion → Cargar Red Huella**.
5. **Celular de Yubidsa:**
   - la PWA instalada, con la sesión de Ana;
   - la app Android instalada desde `main`, **sin sesión**;
   - la foto `bombon-1.jpg` en la galería;
   - el celular proyectado (cable, Vysor o la cámara del aula), probado
     antes.
6. Tener a mano el **video de ensayo** como respaldo (ver el plan de
   respaldo).
7. Abrir la presentación en modo presentador.

---

## Parte 1 — Diapositivas (≈ 2 min 45 s)

### 1 · 00:00 · El problema — Saúl (diapositiva 1)

> Buenos días, ingeniero. Soy Saúl Álvarez Alanes y, junto a mi compañera Yubidsa Gabriela Bueno Cocarico, presento nuestro proyecto de Sistemas I. Antes de hablar de la solución, quiero comenzar por el problema. En Bolivia, la información sobre adopción suele estar repartida en grupos y publicaciones de redes sociales. Una persona tiene que averiguar si el refugio es confiable, y volver a escribir para conocer el estado de su solicitud. Los refugios, a su vez, reciben mensajes por distintos canales y llevan el seguimiento a mano. Yubidsa, te cedo la palabra para presentar nuestro alcance.

**En pantalla:**

1. ANTES DE EMPEZAR: diapositiva 1 en pantalla · Chrome con los perfiles Visitante, Refugio Colitas del Valle, Admin y Nuevo · celular de Yubidsa listo para proyectar.  
   Pulsa Escuchar (barra espaciadora). Si el texto no avanza solo, usa las flechas ← →.  
   En esta diapositiva NO digas «Red Huella» ni «nuestra solución»: solo el problema.
2. Pasa a la diapositiva 2.  
   Sigue Yubidsa.

### 2 · 00:39 · Objetivo, alcance y usuarios — Yubidsa (diapositiva 2)

> Gracias, Saúl. Nuestro proyecto se llama Red Huella, un sistema web que centraliza la adopción responsable en los nueve departamentos de Bolivia. Reúne el catálogo de mascotas y las solicitudes de adopción, los refugios verificados, el directorio de establecimientos con mapas y el muro de mascotas perdidas y encontradas. En la demostración veremos qué puede hacer un visitante, un adoptante, un refugio, un establecimiento y la administración. Un superusuario gestiona los roles. Los pagos, el chat y las integraciones con otras instituciones quedan fuera del alcance.

**En pantalla:**

1. Pasa a la diapositiva 3.  
   Sigue Saúl.

### 3 · 01:25 · De la publicación a la adopción — Saúl (diapositiva 3)

> Para entender la demostración, sigamos el recorrido de Luna, una perrita de un refugio de Tiquipaya. El refugio registra su ficha, y la administración lo verifica antes de que el público pueda verlo. Después, el refugio publica a Luna. Una persona interesada envía una ficha de evaluación y consulta el estado de su solicitud. El refugio evalúa y responde. Si aprueba a una persona, Luna queda en proceso. Cuando la adopción se concreta, el refugio registra la entrega. Luna sale del catálogo y el sistema avisa a las demás personas interesadas. Ahora Yubidsa explicará qué tecnologías permiten coordinar este recorrido.

**En pantalla:**

1. Pasa a la diapositiva 4.  
   Sigue Yubidsa.

### 4 · 02:03 · Arquitectura web y móvil — Yubidsa (diapositiva 4)

> Construimos la interfaz web con React y Vite. Firebase Authentication gestiona las cuentas, y Cloud Firestore guarda los datos. Las reglas de Firestore comprueban los permisos en el servidor; por ejemplo, qué rol puede evaluar una solicitud. Publicamos el sistema con Firebase Hosting. Leaflet y OpenStreetMap dibujan los mapas, y Cloudinary almacena las fotografías. En el celular tenemos dos opciones: el sistema web se instala como aplicación, y para adoptantes hay además una app Android nativa en Kotlin. Ahora Saúl mostrará el sistema publicado como visitante.

**En pantalla:**

1. Saúl: sal de la presentación y muestra Chrome, perfil «Visitante», en la página de Inicio.  
   Sigue Saúl.

---

## Parte 2 — Demostración en el sistema publicado (≈ 22 min)

**Historia que une la demo:** Ana quiere adoptar a **Luna**, una perrita del Refugio Colitas del Valle (Tiquipaya). En el camino, Lucía crea su cuenta, el refugio publica a **Tofi** (un cobayo), Ana publica una alerta por **Bombón** y denuncia a un refugio con datos falsos, se registran la **Clínica Veterinaria Pata Sana** y el **Refugio Cola Feliz**, y la administración verifica, modera y supervisa.

### 5 · 02:48 · Inicio y navegación pública — Saúl (laptop, perfil Visitante)

> Empiezo desde la portada del sistema publicado, como una persona que todavía no tiene cuenta. Arriba está el menú. Al bajar vemos cuatro accesos, cada uno con una descripción breve. Adopciones lleva al catálogo, Refugios abre el directorio de organizaciones, Servicios reúne veterinarias, tiendas y peluquerías, y Mascotas perdidas abre el muro comunitario. La sección Nosotros presenta el propósito del proyecto. Ahora abro Adoptar para mostrar los filtros.

**En pantalla:**

1. Señala el menú de arriba y baja despacio hasta las cuatro tarjetas.
2. Sigue bajando hasta la sección «Nosotros».
3. En el menú, entra a «Adoptar».

### 6 · 03:25 · Buscar mascotas — Saúl (laptop, perfil Visitante)

> En el catálogo veo cuántas mascotas hay publicadas y cuántas coinciden con mi búsqueda. Elijo la especie ave doméstica: el contador cambia y aparecen Pico y Lima. Con reptiles vemos otra especie. Puedo combinar ubicación, especie, edad, tamaño y sexo, o buscar por nombre. Limpiar filtros vuelve al listado inicial. Ahora busco perros en Tiquipaya, Cochabamba, y abro la ficha de Luna.

**En pantalla:**

1. Filtro Especie = «Ave doméstica». ✓ Aparecen Pico y Lima y cambia el contador.
2. Filtro Especie = «Reptiles».
3. Pulsa «Limpiar filtros». Luego: Especie = Perro → Departamento = Cochabamba → Municipio = Tiquipaya.
4. Abre la ficha de Luna.

### 7 · 04:01 · Ficha de Luna — Saúl (laptop, perfil Visitante)

> En la ficha de Luna reviso su fotografía, especie, edad, sexo, tamaño y raza, el refugio responsable y si está disponible. La ficha da el contexto para decidir si tengo condiciones para cuidar a esta mascota. Cuando hay varias fotos, se recorren en una galería. Al pulsar solicitar adopción como visitante, el sistema me pide iniciar sesión. Así la ficha de evaluación queda vinculada a la persona que la envía.

**En pantalla:**

1. Señala en la ficha: foto, datos, refugio y estado «Disponible».
2. Toca «Solicitar adopción». ✓ Se abre el inicio de sesión con el mensaje para adoptantes.
3. En el menú, entra a «Refugios». Filtra por Cochabamba.

### 8 · 04:37 · Refugios públicos — Saúl (laptop, perfil Visitante)

> La sección de refugios lista solo organizaciones verificadas por la administración. Cada tarjeta muestra los datos de contacto, el horario, la ubicación y el acceso a las mascotas del refugio. Esta verificación previa importa en Bolivia, donde circulan muchas publicaciones informales: quien adopta debe poder confiar en una organización real.

**En pantalla:**

1. En la tarjeta de Colitas del Valle, señala el teléfono y el horario.
2. Toca «Ver ubicación» (mapa) y luego «Ver todas →».
3. En el menú, entra a «Servicios».

### 9 · 05:14 · Directorio y mapa de servicios — Saúl (laptop, perfil Visitante)

> En servicios encuentro veterinarias, tiendas y peluquerías. Elijo veterinaria en el filtro de categoría. El contador y los marcadores se actualizan. Al tocar un marcador veo los datos del establecimiento, sus servicios, su teléfono y su horario. El enlace cómo llegar abre la ruta para ubicar el lugar. Solo aparecen los establecimientos que la administración verificó.

**En pantalla:**

1. Filtra Categoría = Veterinaria. Toca un marcador del mapa.
2. Toca «Cómo llegar →» y muestra la ruta. Vuelve al sistema.
3. En el menú, entra a «Mascotas perdidas». Filtra por tipo «Perdidas».

### 10 · 05:50 · Alertas comunitarias — Saúl (laptop, perfil Visitante)

> Las alertas comunitarias difunden casos de mascotas perdidas o encontradas, con una fotografía, la zona, la fecha y un teléfono de contacto. Se pueden filtrar por ubicación para saber qué ocurre cerca del barrio, y cualquier alerta sospechosa se puede reportar a la administración. Separamos las alertas del catálogo para no confundir a una mascota perdida, que busca volver a su hogar, con una que busca una nueva familia.

**En pantalla:**

1. Señala en una alerta: zona, fecha y contacto.
2. Cambia la proyección al celular de Yubidsa.  
   Sigue Yubidsa.

### 11 · 06:23 · Web móvil y app Android — Yubidsa (celular)

> Ahora sigo yo. Desde el celular se puede usar el sistema web y, cuando el navegador lo ofrece, instalarlo con un acceso en la pantalla de inicio. La app Android nativa es otra opción, hecha para adoptantes: permite explorar el catálogo, consultar los refugios, crear una cuenta y seguir las solicitudes.

**En pantalla:**

1. Abre el ícono de Red Huella (PWA) en la pantalla de inicio. Luego ciérralo y abre la app Android (sin sesión).
2. En la app Android, toca «Crear cuenta».

### 12 · 07:06 · Crear una cuenta de adoptante — Yubidsa (celular, app Android)

> Primero registro a Lucía Fernández, una persona ficticia de la demostración. La contraseña debe cumplir reglas de seguridad, y su confirmación debe ser igual. Escribí una confirmación distinta para mostrar el aviso. La corrijo, acepto los términos y envío. La cuenta queda creada como adoptante. Para el resto del ejemplo entro con Ana.

**En pantalla:**

1. Tipo de cuenta: Adoptante. Nombre completo:  
   Lucía Fernández Prueba  
   Correo (en ensayos: lucia-ensayo1@redhuella.test):  
   lucia-defensa@redhuella.test  
   Celular:  
   74913826  
   Contraseña de demostración, y en la confirmación escribe una DISTINTA → Crear cuenta.
2. ✓ «Las contraseñas no coinciden.» Corrige la confirmación, marca los términos → Crear cuenta.
3. Cierra sesión. Inicia sesión como ana@redhuella.test → busca «Luna» → ficha → «Quiero adoptar a Luna».

### 13 · 07:45 · Ana solicita adoptar a Luna — Yubidsa (celular, app Android)

> La ficha pregunta el tipo de vivienda, si hay espacio exterior, si hay otras mascotas, cuántas personas viven en el hogar y qué experiencia tiene la familia. Escribí una motivación muy corta para ver la validación: el sistema pide al menos treinta caracteres. Completo la explicación, acepto el compromiso y envío. En mis solicitudes veo que quedó pendiente.

**En pantalla:**

1. Tipo de vivienda Casa · Espacio exterior Sí · Otras mascotas No · Personas en el hogar 3 · Experiencia «He tenido mascotas antes».  
   En Motivación escribe primero, para mostrar el error:  
   Me gustan los perros  
   …y pulsa Enviar.
2. Borra y escribe la motivación completa:  
   Vivo con mi mamá y mi hermano en una casa con patio cerrado en Tiquipaya. Tuvimos una perrita durante doce años y queremos volver a darle un hogar a un perro adulto. Trabajo desde casa, así que Luna no pasaría el día sola.  
   Marca el compromiso → Enviar. Abre «Mis solicitudes». ✓ Luna: Pendiente.
3. Vuelve a la ficha de Luna e intenta solicitarla otra vez.

### 14 · 08:23 · Sin solicitudes duplicadas — Yubidsa (celular, app Android y PWA)

> Si intento solicitar a Luna otra vez con la misma cuenta, el sistema detecta que Ana ya tiene una solicitud activa y bloquea el duplicado. Pero sí puede interesarse en otra mascota. Ahora solicito a Pimienta, una gata del mismo refugio. Ana indica que vive en un departamento y ya tiene un gato. El refugio evalúa las condiciones de cada caso y responde a cada solicitud por separado.

**En pantalla:**

1. ✓ «Ya tienes una solicitud activa para esta mascota.»  
   Abre la PWA (sesión de Ana) → ficha de Pimienta → «Solicitar adopción».
2. Tipo de vivienda Departamento · Espacio exterior No · Otras mascotas Sí, gatos · Personas en el hogar 2 · Experiencia «Tengo mascotas actualmente».  
   Motivación:  
   Tengo un gato de cinco años y me gustaría que tenga compañía. Vivo en un departamento con las ventanas protegidas con malla y paso las tardes en casa.  
   Marca el compromiso → Enviar.
3. Abre la ficha de Pico y toca ♡. Haz lo mismo con Nieve.

### 15 · 08:58 · Favoritos — Yubidsa (celular, PWA)

> Con una cuenta de adoptante también puedo guardar mascotas para revisarlas más tarde, como Pico y Nieve. En mis favoritos las encuentro juntas, sin repetir la búsqueda. Para pedir una adopción, en cambio, se usa el botón de solicitud. Ahora Saúl entra al panel del refugio para mostrar cómo se publican mascotas y qué pasa con las solicitudes de Ana.

**En pantalla:**

1. Abre «Mis favoritos». ✓ Pico y Nieve.
2. Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Refugio Colitas del Valle» → Mi panel.  
   Sigue Saúl.

### 16 · 09:33 · Panel y ficha del refugio — Saúl (laptop, perfil Refugio)

> Gracias, Yubidsa. Ahora entro como responsable del Refugio Colitas del Valle. Desde el panel abro la ficha del refugio, gestiono las mascotas y reviso las solicitudes recibidas. Empiezo por la ficha, porque es lo que ve el visitante. Para mostrar una actualización, cambio el horario a lunes a sábado de nueve a diecisiete y guardo.

**En pantalla:**

1. Señala las tarjetas de «Mi panel» y abre «Mi refugio».
2. Recorre nombre, descripción, teléfono, horario y el mapa.  
   Horarios de atención:  
   Lunes a sábado de 09:00 a 17:00  
   → Guardar.
3. ✓ «La información del refugio se actualizó correctamente.» Entra a «Mis mascotas» → «Registrar una mascota».

### 17 · 10:08 · Registrar a Tofi — Saúl (laptop, perfil Refugio)

> Ahora registro a Tofi, un cobayo que llegó al refugio. Puse treinta años de edad para mostrar la validación: el sistema acepta entre cero y veinticinco. Corrijo la edad a dos años, agrego sus dos fotos y guardo. El sistema calcula solo su categoría de edad: joven. Como el refugio está verificado, Tofi queda publicado de inmediato en el catálogo.

**En pantalla:**

1. Nombre Tofi · Especie Cobayo · Raza Mestizo · Tamaño Pequeño · Sexo Macho · Edad 30.  
   Descripción:  
   Cobayo dorado con una mancha blanca en la frente. Es tranquilo y se deja cargar. Necesita verduras frescas todos los días y vitamina C en su alimento.  
   Pulsa Guardar.
2. Corrige la edad a 2. Fotos: tofi-1.jpg y tofi-2.jpg (escritorio) → «Guardar mascota».
3. ✓ Tofi aparece en la lista como Disponible, categoría Joven.
4. Busca a Tofi en «Mis mascotas» → «Editar».

### 18 · 10:42 · Editar una mascota — Saúl (laptop, perfil Refugio)

> Busco a Tofi y elijo editar. Mantengo su nombre y sus fotos, y cambio la edad de dos a tres años. Al guardar, la categoría pasa sola de joven a adulto, y el filtro de edad del catálogo sigue siendo coherente. Desde aquí también se puede marcar como no disponible o dar de baja una publicación, sin borrar el registro. Ahora veamos quién solicitó a Luna.

**En pantalla:**

1. Edad 3 → Guardar. ✓ La categoría pasa a «Adulto».
2. Señala, SIN pulsarlos, «No disponible» y «Dar de baja».
3. Entra a «Solicitudes recibidas» → filtra por Luna.

### 19 · 11:11 · Leer la ficha de un adoptante — Saúl (laptop, perfil Refugio)

> En solicitudes recibidas, el refugio ve quién solicita cada mascota y en qué estado está el trámite. Luna tiene dos solicitudes, la de Ana y la de Bruno. Al abrir la de Ana veo su vivienda, espacio exterior, otras mascotas, personas en el hogar, experiencia y motivación. El refugio decide la adopción, porque conoce a la mascota y coordina la entrega con la persona elegida.

**En pantalla:**

1. Señala las dos solicitudes por Luna: Ana y Bruno. Abre los datos de evaluación de Ana.
2. En la solicitud de Ana por Luna, Observaciones:  
   Gracias por tu solicitud, Ana. Tu ficha cumple con lo que Luna necesita. Te esperamos el sábado a las 10:00 en el refugio para conocerla. Trae tu carnet de identidad.  
   → «Aprobar solicitud».

### 20 · 11:45 · Aprobar la solicitud de Ana — Saúl (laptop, perfil Refugio)

> Escribo una observación para coordinar una visita el sábado y apruebo. Luna pasa a en proceso, y la solicitud de Bruno queda en espera hasta que se resuelva la adopción. Así no se compromete la misma mascota con dos personas. Ana recibe un aviso y puede leer la observación desde su cuenta. La aprobación es el paso previo a la entrega.

**En pantalla:**

1. ✓ Ana: Aprobada · Luna: En proceso · Bruno: sigue en espera.
2. Busca la solicitud de Ana por Pimienta y pulsa «Rechazar» con el motivo VACÍO.

### 21 · 12:14 · Rechazar con un motivo — Saúl (laptop, perfil Refugio)

> Ahora la solicitud de Ana por Pimienta. Pulso rechazar con el motivo vacío, y el sistema obliga a explicar la decisión. Escribo que Pimienta necesita adaptarse en un hogar sin otros gatos y rechazo. Así Ana sabe qué criterio influyó en la decisión. Yubidsa nos mostrará cómo recibe Ana estas respuestas.

**En pantalla:**

1. ✓ El sistema pide el motivo. Motivo:  
   Gracias por tu interés en Pimienta. Por ahora buscamos una familia sin otros gatos, porque necesita un periodo de adaptación tranquilo. Te invitamos a revisar a Michi y a otros gatos del catálogo.  
   → «Rechazar».
2. Cambia la proyección al celular.  
   Sigue Yubidsa.

### 22 · 12:46 · Estados y notificaciones de Ana — Yubidsa (celular, PWA)

> Vuelvo a la cuenta de Ana. En mis solicitudes veo el estado de Luna y el de Pimienta por separado. La solicitud aprobada muestra la observación del refugio, y la rechazada, el motivo. El centro de notificaciones reúne los avisos que el sistema envía cuando cambia un trámite. Después de revisarlos, los marco como leídos. Saúl, ahora puedes mostrar cómo se registra la entrega de Luna.

**En pantalla:**

1. PWA → «Mis solicitudes». ✓ Luna: Aprobada, con la observación · Pimienta: Rechazada, con el motivo.
2. Toca la campana de notificaciones.
3. «Marcar todas como leídas».
4. Cambia la proyección a la laptop (perfil Refugio → «Solicitudes recibidas»).  
   Sigue Saúl.

### 23 · 13:23 · Registrar la entrega de Luna — Saúl (laptop, perfil Refugio)

> Cuando entrega a Luna, el refugio abre las solicitudes aprobadas pendientes de concretar y registra la adopción concretada. Luna queda adoptada y sale del catálogo. Las solicitudes de las demás personas, como la de Bruno, se cierran con un aviso. Si la entrega no se concretara, el refugio podría devolver a Luna a disponible, explicando el motivo. Así el historial refleja lo que pasó.

**En pantalla:**

1. Sección «Aprobadas · pendientes de concretar» → «Registrar adopción concretada» → confirmar.
2. Cambia la proyección al celular. Yubidsa abre en la PWA «Mis mascotas adoptadas».  
   Sigue Yubidsa.

### 24 · 13:55 · Historial de adopciones — Yubidsa (celular, PWA y app Android)

> Desde la cuenta de Ana abro mis mascotas adoptadas. Luna aparece aquí después de que el refugio registró la entrega. En la app Android, la misma cuenta muestra a Luna como concretada y a Pimienta como rechazada. Así se distingue lo que solo solicité de lo que ya me entregaron.

**En pantalla:**

1. Abre la app Android (sesión de Ana) → «Mis solicitudes». ✓ Luna: Concretada · Pimienta: Rechazada.
2. Vuelve a la PWA → «Mascotas perdidas» → «Publicar una alerta».

### 25 · 14:32 · Publicar y resolver una alerta — Yubidsa (celular, PWA)

> Con la misma cuenta publico una alerta. Marco perdida, elijo perro y escribo su nombre, Bombón. En la descripción van el color, el tamaño y el collar. Indico el municipio, la zona, la fecha, un teléfono y una foto, y publico. La alerta queda en el muro, y se puede filtrar por zona o tipo. Cuando Bombón vuelve a casa, la marco como resuelta.

**En pantalla:**

1. Tipo Perdida · Especie Perro · Nombre Bombón.  
   Descripción:  
   Perro shiba inu color rojizo con pecho y patas blancas, collar negro con placa azul. Se asustó con unos petardos y salió corriendo. Es amigable, pero no se deja agarrar por desconocidos: si lo ven, avisen al número.  
   Cochabamba / Sacaba. Zona:  
   Plaza 6 de Agosto de Sacaba, calle Comercio  
   Fecha: la de ayer · Teléfono: 75820137 · Foto bombon-1.jpg de la galería → Publicar.
2. ✓ La alerta aparece en el muro. Toca «Marcar como resuelta».
3. Entra a «Refugios» → tarjeta del Hogar Huellas del Mamoré → «Reportar contenido».

### 26 · 15:08 · Reportar datos de un refugio — Yubidsa (celular, PWA)

> También puedo reportar contenido cuando veo información dudosa, como en la ficha del Hogar Huellas del Mamoré. Elijo información falsa o engañosa y explico que el teléfono y la dirección no corresponden. La denuncia llega a la bandeja de la administración. Saúl continuará con el registro de un establecimiento, y después mostrará cómo se revisan estos casos.

**En pantalla:**

1. Motivo: «Información falsa o engañosa». Observación:  
   El teléfono publicado no corresponde al refugio y la dirección no existe. Fui hasta el lugar y no hay ningún refugio.  
   → Enviar. ✓ «Gracias. Tu reporte llegó a la administración y será revisado.»
2. Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Nuevo» → «Crear cuenta».  
   Sigue Saúl.

### 27 · 15:46 · Crear una cuenta de establecimiento — Saúl (laptop, perfil Nuevo)

> Ahora registro un establecimiento a nombre de Martín Choque, otro personaje ficticio. Elijo el tipo veterinaria, tienda o peluquería, completo los datos, acepto los términos y envío. La cuenta y la ficha son dos pasos: primero tengo acceso, y luego completo la ficha que pasará a verificación.

**En pantalla:**

1. Tipo de cuenta: «Veterinaria / Tienda / Peluquería». Nombre completo:  
   Martín Choque Prueba  
   Correo (en ensayos: pata-sana-ensayo1@redhuella.test):  
   pata-sana-defensa@redhuella.test  
   Celular:  
   76831904  
   Contraseña de demostración dos veces · marca Términos → Crear cuenta.
2. Abre «Mi establecimiento».

### 28 · 16:20 · Completar la ficha de Pata Sana — Saúl (laptop, perfil Nuevo)

> En mi establecimiento elijo la categoría veterinaria y registro la Clínica Veterinaria Pata Sana, de El Alto. Completo los servicios que ofrece, la descripción, los teléfonos y el horario. Elijo La Paz y El Alto, escribo la dirección y marco la ubicación en el mapa. Al guardar, la ficha queda pendiente de verificación. Un visitante la encontrará recién cuando la administración la revise y la verifique.

**En pantalla:**

1. Categoría Veterinaria. Nombre:  
   Clínica Veterinaria Pata Sana  
   Descripción:  
   Clínica veterinaria con atención de consultas, vacunas y cirugías para perros y gatos. Contamos con sala de internación y ecografía, y atendemos emergencias por teléfono fuera del horario.  
   Servicios:  
   Consultas, vacunación, cirugía, ecografía, internación
2. Teléfono: 76831904 · Emergencias: 74598310  
   Horarios:  
   Lunes a sábado de 08:00 a 20:00, domingos de 09:00 a 13:00  
   La Paz / El Alto. Dirección:  
   Calle 3 n.º 410, zona 12 de Octubre  
   Toca el mapa cerca de la plaza 12 de Octubre. Imagen: veterinaria-1.jpg (opcional) → Guardar.
3. ✓ Pendiente de verificación.
4. Cambia al perfil de Chrome «Admin» → Panel administrativo.

### 29 · 16:55 · Panel administrativo — Saúl (laptop, perfil Admin)

> Entro al panel de administración. Arriba están los indicadores, y cada uno lleva a los registros que cuenta. Debajo están las herramientas agrupadas por tarea: verificación y moderación, supervisión y catálogos del sistema. Voy a mostrar las verificaciones pendientes, una denuncia, la suspensión y reactivación de una cuenta, la supervisión y los reportes.

**En pantalla:**

1. Señala los cuatro indicadores.
2. Señala los tres grupos. Toca el indicador «Pendientes de verificar».

### 30 · 17:29 · Verificación — Saúl (laptop, perfil Admin)

> La verificación es el filtro de entrada a la red. El administrador revisa los datos de contacto y la ubicación, y decide si verifica el registro. Verifico la veterinaria que acabamos de registrar. Recién ahora aparece en el directorio público. Hago lo mismo con el refugio que estaba pendiente. En el caso de los refugios, desde ahora sus mascotas pueden llegar al catálogo. Así reducimos el riesgo de perfiles falsos, un problema frecuente en las publicaciones informales de adopción.

**En pantalla:**

1. Clínica Veterinaria Pata Sana → «Verificar establecimiento».
2. Refugio Segunda Huella → «Verificar refugio» (SOLO el lunes; en los ensayos no).  
   Vuelve con «← Panel administrativo».
3. Entra a «Denuncias» (Moderación).

### 31 · 18:03 · Resolver una denuncia — Saúl (laptop, perfil Admin)

> En moderación abro la bandeja de denuncias. Veo a qué contenido corresponde el reporte, el motivo elegido y la observación. Registro una resolución que explica qué se revisó y qué se hizo, y marco el caso como atendido para dejar constancia. Cuando el caso requiere una medida sobre la cuenta, la administración la toma desde el refugio responsable.

**En pantalla:**

1. Abre la denuncia de Ana. Resolución:  
   Se comprobó que el teléfono y la dirección no corresponden. Se suspendió la cuenta responsable hasta que actualice sus datos.  
   → «Marcar como atendida».
2. Menú → «Refugios» (vista pública) → Hogar Huellas del Mamoré → «Gestionar» → «Suspender cuenta…».

### 32 · 18:37 · Suspender una cuenta — Saúl (laptop, perfil Admin)

> Cuando una cuenta incumple las normas, el administrador puede suspenderla. El sistema explica el efecto y pide un motivo, que queda registrado. Al suspender un refugio, su ficha y sus mascotas dejan de verse en público, y la cuenta ya no puede crear contenido. Elegimos suspender en lugar de eliminar, porque eliminar borraría el historial. La suspensión es reversible y conserva toda la información.

**En pantalla:**

1. Motivo (al menos 10 caracteres):  
   Datos de contacto y dirección falsos, comprobados a partir de una denuncia.  
   → confirmar. ✓ «Cuenta suspendida, oculto».
2. Opcional: perfil «Visitante» → Adoptar → busca a Draco (ya no aparece).
3. Perfil «Admin» → panel → «Refugios» (gestión) → filtro Visibilidad = «Cuenta suspendida».

### 33 · 19:11 · Reactivar la cuenta — Saúl (laptop, perfil Admin)

> Después de revisar la corrección de los datos, busco el refugio. La cuenta aparece como suspendida, con su motivo. Reactivo la cuenta. El sistema conserva la misma ficha y su historia, y el refugio vuelve a ser visible sin registrarse otra vez.

**En pantalla:**

1. «Reactivar cuenta» → confirmar. ✓ Cuenta: Activa.
2. Entra a «Solicitudes de adopción».

### 34 · 19:44 · Supervisar solicitudes y publicaciones — Saúl (laptop, perfil Admin)

> En solicitudes de adopción reviso los trámites como administrador, filtrando por estado y por refugio. Aquí están la adopción concretada de Luna y el rechazo de Pimienta. La administración supervisa, pero la evaluación corresponde al refugio. En supervisión del catálogo puedo retirar una publicación visible cuando el caso lo requiere. Lo hago con Tofi. Con el filtro de retiradas la encuentro y la reactivo. Así se ve la relación entre el estado del registro y lo que ve el público.

**En pantalla:**

1. Filtra por estado y por refugio. Muestra la de Luna (Concretada) y la de Pimienta (Rechazada).
2. En el panel, entra a «Mascotas» (Supervisión del catálogo) → Tofi → «Retirar publicación» → confirmar.
3. Filtro «Retiradas» → Tofi → «Reactivar».
4. Entra a «Especies».

### 35 · 20:20 · Agregar y deshabilitar una especie — Saúl (laptop, perfil Admin)

> En gestión de especies escribo Hurón y la agrego. Los formularios de mascotas la ofrecen sin tocar el código. Después busco Hurón en la tabla y la deshabilito. El registro se conserva, pero deja de ofrecerse como opción.

**En pantalla:**

1. Nombre:  
   Hurón  
   → «Agregar especie». (Si ya existe de un ensayo anterior, solo muéstrala.)
2. Hurón → «Deshabilitar». Luego entra a «Reportes».

### 36 · 20:53 · Reportes y CSV — Saúl (laptop, perfil Admin)

> En reportes selecciono un rango de fechas, del primero de noviembre hasta hoy. El reporte de adopciones concretadas incluye la entrega de Luna que acabamos de registrar. También hay reportes de mascotas por estado y de cobertura territorial. Descargar CSV genera un archivo que se abre en una hoja de cálculo, para analizar el periodo elegido.

**En pantalla:**

1. Desde 01/11/2026 hasta hoy → «Actualizar datos».
2. «Descargar CSV».
3. Cambia la proyección al celular.  
   Sigue Yubidsa.

### 37 · 21:24 · Acceso, recuperación y perfil — Yubidsa (celular, PWA)

> Antes de cerrar, revisemos otras funciones. Si entro a un enlace que no existe, el sistema muestra una página de enlace no encontrado. En el inicio de sesión, una contraseña incorrecta muestra un aviso claro. Desde recuperar contraseña escribo el correo para pedir el restablecimiento. Aquí solo comprobamos el formulario, porque es un correo de prueba. Con la cuenta de Ana abro mi perfil, donde reviso los datos de contacto, la ubicación y el campo de foto de perfil.

**En pantalla:**

1. Abre un enlace inexistente, por ejemplo:  
   https://sistema-de-adopciones-e8cf4.web.app/no-existe  
   ✓ «Esta página no existe». Cierra sesión y prueba ana@redhuella.test con una contraseña incorrecta.
2. ✓ «El correo o la contraseña son incorrectos.» Toca «¿Olvidaste tu contraseña?» y escribe:  
   ana@redhuella.test  
   → enviar.
3. Inicia sesión como Ana → «Mi perfil».
4. Abre la ficha de Nieve → «Solicitar adopción».

### 38 · 22:02 · Cancelar una solicitud pendiente — Yubidsa (celular, PWA)

> Ahora envío una solicitud de prueba por Nieve, una coneja del mismo refugio. En mis solicitudes ubico la de Nieve. Mientras está pendiente, aparece el botón cancelar solicitud. La cancelo. Esta opción sirve cuando la persona cambia de planes antes de que el refugio responda.

**En pantalla:**

1. Casa · Espacio exterior Sí · Otras mascotas No · Personas en el hogar 3 · «He tenido mascotas antes».  
   Motivación:  
   Tenemos un espacio cerrado en el patio y ya cuidamos un conejo durante cinco años. Queremos adoptar a una coneja tranquila como Nieve.  
   Marca el compromiso → Enviar → «Mis solicitudes».
2. «Cancelar solicitud» → confirmar. ✓ Cancelada.
3. Cambia la proyección a la laptop. Saúl usa el perfil de Chrome «Nuevo» (cierra la sesión de la veterinaria) → «Crear cuenta».  
   Sigue Saúl.

### 39 · 22:34 · Registrar un refugio desde cero — Saúl (laptop, perfil Nuevo)

> También se puede empezar como una organización nueva. Creo una cuenta del tipo refugio, a nombre de Rosa Quispe. En mi refugio registro el Refugio Cola Feliz, de El Alto, con su descripción, teléfono y horario. Elijo La Paz y El Alto, escribo la dirección y marco el lugar en el mapa. Al guardar, la ficha queda pendiente, y la administración la encuentra en su bandeja de pendientes.

**En pantalla:**

1. Tipo de cuenta: Albergue/Refugio. Nombre completo:  
   Rosa Quispe Prueba  
   Correo (en ensayos: cola-feliz-ensayo1@redhuella.test):  
   cola-feliz-defensa@redhuella.test  
   Celular:  
   76284519  
   Contraseña de demostración dos veces · Términos → Crear cuenta → «Mi refugio».
2. Nombre:  
   Refugio Cola Feliz  
   Teléfono: 76284519  
   Descripción:  
   Refugio familiar para perros rescatados de la calle en El Alto. Tenemos patios cercados y casetas abrigadas para el frío. Cada perro se entrega vacunado, desparasitado y esterilizado, después de una entrevista con la familia.  
   Horarios:  
   Lunes a sábado de 09:00 a 16:00
3. La Paz / El Alto. Dirección:  
   Av. 6 de Marzo n.º 1520, zona Villa Bolívar A  
   Toca el mapa cerca de la Ceja de El Alto. Imagen: cola-feliz-1.jpg (opcional) → Guardar.
4. Cambia al perfil «Admin» → «Pendientes de verificar» → abre el Refugio Cola Feliz.

### 40 · 23:06 · Otras opciones de verificación — Saúl (laptop, perfil Admin)

> Desde la bandeja de pendientes, además de verificar, puedo rechazar una inscripción con un motivo. En una ficha ya verificada existe la opción de retirar la verificación. Y en moderación se puede desestimar un reporte que no justifica una medida. El panel también tiene catálogos base, para cargar departamentos, municipios y especies.

**En pantalla:**

1. Señala, SIN pulsar, «Rechazar solicitud» en el Refugio Cola Feliz. (Se rechaza después de la defensa.)
2. Señala «Desestimar» en Denuncias. Abre «Catálogos base» desde el panel.
3. Vuelve al Panel administrativo.

### 41 · 23:39 · El superusuario — Saúl (laptop, perfil Admin)

> Por último, el superusuario. En el registro público solo se ofrecen las cuentas de adoptante, refugio y establecimiento: nadie se registra como administrador. La administración verifica, modera y supervisa, y las reglas del servidor impiden que un administrador cambie los roles. Solo el superusuario puede hacerlo. Con eso termina el recorrido. Yubidsa, te cedo la palabra para cerrar.

**En pantalla:**

1. Vuelve a la presentación (diapositiva de cierre, si la hay).  
   Sigue Yubidsa.

### 42 · 24:12 · Cierre — Yubidsa

> Para concluir, vimos cómo un visitante busca una mascota, cómo una persona crea su cuenta y solicita adoptar, y cómo el refugio responde y registra la entrega. También recorrimos el directorio, las alertas comunitarias, la verificación de establecimientos y la moderación. Red Huella reúne esas tareas en un solo sistema, para que el seguimiento quede disponible para todos los que participan. Este fue nuestro proyecto de Sistemas I. En nombre de Saúl y mío, muchas gracias por su atención, ingeniero. Quedamos atentos a sus preguntas.

**En pantalla:**

1. Pulsa Pausar (barra espaciadora).

---

## Mapa de funciones: en qué tramo se muestra cada una

| Rol | Función | Tramo |
|---|---|---|
| Visitante | Inicio y sus secciones | 5 |
| Visitante | Catálogo con filtros | 6 |
| Visitante | Ficha de mascota con galería; pedir sesión para adoptar | 7 |
| Visitante | Refugios: contacto, ubicación, sus mascotas | 8 |
| Visitante | Servicios en el mapa, "Cómo llegar" | 9 |
| Visitante | Muro de mascotas perdidas | 10 |
| Visitante | Página no encontrada | 37 |
| Cuenta | Crear cuenta con validaciones (Android y web) | 12, 27, 39 |
| Cuenta | Error de contraseña, recuperar contraseña, Mi perfil | 37 |
| Adoptante | PWA instalada y app Android | 11 |
| Adoptante | Solicitud con ficha de evaluación y validación | 13 |
| Adoptante | Bloqueo de solicitud duplicada; segunda solicitud | 14 |
| Adoptante | Favoritos | 15 |
| Adoptante | Seguimiento y notificaciones | 22 |
| Adoptante | Mis mascotas adoptadas | 24 |
| Adoptante | Publicar alerta y marcarla resuelta | 25 |
| Adoptante | Reportar contenido | 26 |
| Adoptante | Cancelar una solicitud pendiente | 38 |
| Refugio | Panel y ficha del refugio | 16 |
| Refugio | Registrar mascota con fotos y validación | 17 |
| Refugio | Editar, No disponible, dar de baja | 18 |
| Refugio | Leer la ficha, aprobar con observación | 19, 20 |
| Refugio | Rechazar con motivo obligatorio | 21 |
| Refugio | Adopción concretada ("no se concretó" se menciona) | 23 |
| Refugio | Registrar un refugio desde cero (queda pendiente) | 39 |
| Establecimiento | Cuenta y ficha del establecimiento | 27, 28 |
| Administración | Panel con indicadores | 29 |
| Administración | Verificar refugio y establecimiento | 30 |
| Administración | Atender una denuncia | 31 |
| Administración | Suspender y reactivar cuentas | 32, 33 |
| Administración | Supervisar solicitudes; retirar y devolver publicaciones | 34 |
| Administración | Especies | 35 |
| Administración | Reportes y CSV | 36 |
| Administración | Rechazar, retirar verificación, desestimar, catálogos base | 40 |
| Superusuario | Roles | 41 |

---

## Qué recortar si el docente pide menos tiempo

- **Versión estándar (≈ 20 min):** saltar con «Índice» los tramos 18, 35
  y 37 a 40.
- **Versión núcleo (≈ 16 min):** además, saltar 9, 10, 15, 24, 25 y 36.
  Decir en una frase lo que no se muestra: "El sistema también tiene
  favoritos, alertas de mascotas perdidas, reportes y gestión de
  especies, que están en el manual en video."
- **Si piden cortar en medio de la demo:** saltar al tramo 29 y mostrar el
  32 (suspensión), que resume la idea de control del sistema.

---

## Plan de respaldo ante una falla de conexión

1. **Video de ensayo** ("Red Huella - Defensa completa", 24:52), con el
   mismo recorrido y las mismas marcas de tiempo que este guion. Se
   reproduce sin internet. Se aclara que se grabó con datos de prueba en
   un entorno local.
2. **Hotspot del celular de Saúl**, ya configurado en la laptop.
3. **Capturas en orden** de cada resultado esperado, en una carpeta, por
   si tampoco funciona el video.
4. Si falla solo la proyección del celular, Yubidsa muestra sus tramos
   (11 a 15, 22, 24 a 26, 37 y 38) en la PWA desde la laptop, en una
   ventana del tamaño de un celular.
5. Decirlo con calma: "Por la conexión, vamos a mostrar la grabación del
   mismo recorrido, hecha en nuestro ensayo." No improvisar con el
   servidor local en vivo: el docente pidió el sistema hosteado.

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

1. **Domingo, mañana:** cada uno lee sus diapositivas (tramos 1 a 4) con
   el teleprompter y cronómetro (objetivo: ≈ 2 min 45 s en total).
2. **Domingo, mediodía:** desplegar, corregir fotos y razas, y preparar
   los perfiles de Chrome y el celular (sección "Preparación previa").
3. **Domingo, tarde:** ensayo completo con el teleprompter, dos veces
   seguidas, **con Sol y luego con Coco en lugar de Luna**, y con los
   correos `-ensayo1` y `-ensayo2`. Comparar los tiempos con las marcas
   del video. Después de cada ensayo, dejar los datos como al inicio
   (documento 08).
4. **Lunes, antes de entrar:** probar la conexión y la proyección del
   celular. Revisar la lista del punto 3 de la preparación.
