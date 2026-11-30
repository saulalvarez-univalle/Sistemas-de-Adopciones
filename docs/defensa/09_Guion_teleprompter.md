# Guion para el teleprompter — Red Huella

Es el guion de la defensa (≈ 25 min, en el orden del video de ensayo) tal
como lo carga **Teleprompter 4** con **Guion → Cargar Red Huella**. En
pantalla cada tramo se ve así:

- **Título** (en verde): número de tramo, minuto aproximado del video,
  quién habla y en qué equipo o perfil.
- **Texto grande**: lo que se dice en voz alta. Solo eso se lee.
- **Recuadro con el cursor**: lo que se hace en pantalla **después** de esa
  frase. El programa espera ahí hasta que se empieza la frase siguiente.
- **Barra a la izquierda**: menta cuando habla Saúl, violeta cuando habla
  Yubidsa. **Última línea en rojo**: le toca al otro. **En verde**: fin.

Controles: barra espaciadora = Escuchar / Pausar · flechas ← → = frase
anterior o siguiente · «Índice» = saltar a un tramo · «Aa» = tamaño.

**Textos para copiar:** cada texto que pide un formulario va completo en
su propia línea del recuadro. Se selecciona con el mouse, se copia con ⌘C
y se pega con ⌘V. En el celular se escribe mirándolo.

Lo que se crea en vivo usa los datos de "06 Datos para pruebas" (Lucía,
Tofi, Bombón, la Clínica Veterinaria Pata Sana y el Refugio Cola Feliz),
con sus fotos. Luna, Ana, Bruno, Pimienta, Nieve, Pico y el Hogar Huellas
del Mamoré ya existen en el sistema publicado.


## 1 · 00:00 · El problema — Saúl (diapositiva 1)

> Buenos días, ingeniero. Soy Saúl Álvarez Alanes y, junto a mi compañera Yubidsa Gabriela Bueno Cocarico, presento nuestro proyecto de Sistemas I.

- 🖱 ANTES DE EMPEZAR: diapositiva 1 en pantalla · Chrome con los perfiles Visitante, Refugio Colitas del Valle, Admin y Nuevo · celular de Yubidsa listo para proyectar.  
  Pulsa Escuchar (barra espaciadora). Si el texto no avanza solo, usa las flechas ← →.  
  En esta diapositiva NO digas «Red Huella» ni «nuestra solución»: solo el problema.

> Antes de hablar de la solución, quiero comenzar por el problema.

> En Bolivia, la información sobre adopción suele estar repartida en grupos y publicaciones de redes sociales.

> Una persona tiene que averiguar si el refugio es confiable, y volver a escribir para conocer el estado de su solicitud.

> Los refugios, a su vez, reciben mensajes por distintos canales y llevan el seguimiento a mano.

> Yubidsa, te cedo la palabra para presentar nuestro alcance.

- 🖱 Pasa a la diapositiva 2.  
  Sigue Yubidsa.


## 2 · 00:39 · Objetivo, alcance y usuarios — Yubidsa (diapositiva 2)

> Gracias, Saúl. Nuestro proyecto se llama Red Huella, un sistema web que centraliza la adopción responsable en los nueve departamentos de Bolivia.

> Reúne el catálogo de mascotas y las solicitudes de adopción, los refugios verificados, el directorio de establecimientos con mapas y el muro de mascotas perdidas y encontradas.

> En la demostración veremos qué puede hacer un visitante, un adoptante, un refugio, un establecimiento y la administración. Un superusuario gestiona los roles.

> Los pagos, el chat y las integraciones con otras instituciones quedan fuera del alcance.

- 🖱 Pasa a la diapositiva 3.  
  Sigue Saúl.


## 3 · 01:25 · De la publicación a la adopción — Saúl (diapositiva 3)

> Para entender la demostración, sigamos el recorrido de Luna, una perrita de un refugio de Tiquipaya.

> El refugio registra su ficha, y la administración lo verifica antes de que el público pueda verlo.

> Después, el refugio publica a Luna. Una persona interesada envía una ficha de evaluación y consulta el estado de su solicitud.

> El refugio evalúa y responde. Si aprueba a una persona, Luna queda en proceso.

> Cuando la adopción se concreta, el refugio registra la entrega. Luna sale del catálogo y el sistema avisa a las demás personas interesadas.

> Ahora Yubidsa explicará qué tecnologías permiten coordinar este recorrido.

- 🖱 Pasa a la diapositiva 4.  
  Sigue Yubidsa.


## 4 · 02:03 · Arquitectura web y móvil — Yubidsa (diapositiva 4)

> Construimos la interfaz web con React y Vite.

> Firebase Authentication gestiona las cuentas, y Cloud Firestore guarda los datos.

> Las reglas de Firestore comprueban los permisos en el servidor; por ejemplo, qué rol puede evaluar una solicitud.

> Publicamos el sistema con Firebase Hosting. Leaflet y OpenStreetMap dibujan los mapas, y Cloudinary almacena las fotografías.

> En el celular tenemos dos opciones: el sistema web se instala como aplicación, y para adoptantes hay además una app Android nativa en Kotlin.

> Ahora Saúl mostrará el sistema publicado como visitante.

- 🖱 Saúl: sal de la presentación y muestra Chrome, perfil «Visitante», en la página de Inicio.  
  Sigue Saúl.


## 5 · 02:48 · Inicio y navegación pública — Saúl (laptop, perfil Visitante)

> Empiezo desde la portada del sistema publicado, como una persona que todavía no tiene cuenta.

- 🖱 Señala el menú de arriba y baja despacio hasta las cuatro tarjetas.

> Arriba está el menú. Al bajar vemos cuatro accesos, cada uno con una descripción breve.

> Adopciones lleva al catálogo, Refugios abre el directorio de organizaciones, Servicios reúne veterinarias, tiendas y peluquerías, y Mascotas perdidas abre el muro comunitario.

- 🖱 Sigue bajando hasta la sección «Nosotros».

> La sección Nosotros presenta el propósito del proyecto. Ahora abro Adoptar para mostrar los filtros.

- 🖱 En el menú, entra a «Adoptar».


## 6 · 03:25 · Buscar mascotas — Saúl (laptop, perfil Visitante)

> En el catálogo veo cuántas mascotas hay publicadas y cuántas coinciden con mi búsqueda.

- 🖱 Filtro Especie = «Ave doméstica». ✓ Aparecen Pico y Lima y cambia el contador.

> Elijo la especie ave doméstica: el contador cambia y aparecen Pico y Lima.

- 🖱 Filtro Especie = «Reptiles».

> Con reptiles vemos otra especie. Puedo combinar ubicación, especie, edad, tamaño y sexo, o buscar por nombre.

- 🖱 Pulsa «Limpiar filtros». Luego: Especie = Perro → Departamento = Cochabamba → Municipio = Tiquipaya.

> Limpiar filtros vuelve al listado inicial. Ahora busco perros en Tiquipaya, Cochabamba, y abro la ficha de Luna.

- 🖱 Abre la ficha de Luna.


## 7 · 04:01 · Ficha de Luna — Saúl (laptop, perfil Visitante)

> En la ficha de Luna reviso su fotografía, especie, edad, sexo, tamaño y raza, el refugio responsable y si está disponible.

- 🖱 Señala en la ficha: foto, datos, refugio y estado «Disponible».

> La ficha da el contexto para decidir si tengo condiciones para cuidar a esta mascota. Cuando hay varias fotos, se recorren en una galería.

- 🖱 Toca «Solicitar adopción». ✓ Se abre el inicio de sesión con el mensaje para adoptantes.

> Al pulsar solicitar adopción como visitante, el sistema me pide iniciar sesión. Así la ficha de evaluación queda vinculada a la persona que la envía.

- 🖱 En el menú, entra a «Refugios». Filtra por Cochabamba.


## 8 · 04:37 · Refugios públicos — Saúl (laptop, perfil Visitante)

> La sección de refugios lista solo organizaciones verificadas por la administración.

- 🖱 En la tarjeta de Colitas del Valle, señala el teléfono y el horario.

> Cada tarjeta muestra los datos de contacto, el horario, la ubicación y el acceso a las mascotas del refugio.

- 🖱 Toca «Ver ubicación» (mapa) y luego «Ver todas →».

> Esta verificación previa importa en Bolivia, donde circulan muchas publicaciones informales: quien adopta debe poder confiar en una organización real.

- 🖱 En el menú, entra a «Servicios».


## 9 · 05:14 · Directorio y mapa de servicios — Saúl (laptop, perfil Visitante)

> En servicios encuentro veterinarias, tiendas y peluquerías. Elijo veterinaria en el filtro de categoría.

- 🖱 Filtra Categoría = Veterinaria. Toca un marcador del mapa.

> El contador y los marcadores se actualizan. Al tocar un marcador veo los datos del establecimiento, sus servicios, su teléfono y su horario.

- 🖱 Toca «Cómo llegar →» y muestra la ruta. Vuelve al sistema.

> El enlace cómo llegar abre la ruta para ubicar el lugar. Solo aparecen los establecimientos que la administración verificó.

- 🖱 En el menú, entra a «Mascotas perdidas». Filtra por tipo «Perdidas».


## 10 · 05:50 · Alertas comunitarias — Saúl (laptop, perfil Visitante)

> Las alertas comunitarias difunden casos de mascotas perdidas o encontradas, con una fotografía, la zona, la fecha y un teléfono de contacto.

- 🖱 Señala en una alerta: zona, fecha y contacto.

> Se pueden filtrar por ubicación para saber qué ocurre cerca del barrio, y cualquier alerta sospechosa se puede reportar a la administración.

> Separamos las alertas del catálogo para no confundir a una mascota perdida, que busca volver a su hogar, con una que busca una nueva familia.

- 🖱 Cambia la proyección al celular de Yubidsa.  
  Sigue Yubidsa.


## 11 · 06:23 · Web móvil y app Android — Yubidsa (celular)

> Ahora sigo yo. Desde el celular se puede usar el sistema web y, cuando el navegador lo ofrece, instalarlo con un acceso en la pantalla de inicio.

- 🖱 Abre el ícono de Red Huella (PWA) en la pantalla de inicio. Luego ciérralo y abre la app Android (sin sesión).

> La app Android nativa es otra opción, hecha para adoptantes: permite explorar el catálogo, consultar los refugios, crear una cuenta y seguir las solicitudes.

- 🖱 En la app Android, toca «Crear cuenta».


## 12 · 07:06 · Crear una cuenta de adoptante — Yubidsa (celular, app Android)

> Primero registro a Lucía Fernández, una persona ficticia de la demostración.

- 🖱 Tipo de cuenta: Adoptante. Nombre completo:  
  Lucía Fernández Prueba  
  Correo (en ensayos: lucia-ensayo1@redhuella.test):  
  lucia-defensa@redhuella.test  
  Celular:  
  74913826  
  Contraseña de demostración, y en la confirmación escribe una DISTINTA → Crear cuenta.

> La contraseña debe cumplir reglas de seguridad, y su confirmación debe ser igual. Escribí una confirmación distinta para mostrar el aviso.

- 🖱 ✓ «Las contraseñas no coinciden.» Corrige la confirmación, marca los términos → Crear cuenta.

> La corrijo, acepto los términos y envío. La cuenta queda creada como adoptante. Para el resto del ejemplo entro con Ana.

- 🖱 Cierra sesión. Inicia sesión como ana@redhuella.test → busca «Luna» → ficha → «Quiero adoptar a Luna».


## 13 · 07:45 · Ana solicita adoptar a Luna — Yubidsa (celular, app Android)

> La ficha pregunta el tipo de vivienda, si hay espacio exterior, si hay otras mascotas, cuántas personas viven en el hogar y qué experiencia tiene la familia.

- 🖱 Tipo de vivienda Casa · Espacio exterior Sí · Otras mascotas No · Personas en el hogar 3 · Experiencia «He tenido mascotas antes».  
  En Motivación escribe primero, para mostrar el error:  
  Me gustan los perros  
  …y pulsa Enviar.

> Escribí una motivación muy corta para ver la validación: el sistema pide al menos treinta caracteres.

- 🖱 Borra y escribe la motivación completa:  
  Vivo con mi mamá y mi hermano en una casa con patio cerrado en Tiquipaya. Tuvimos una perrita durante doce años y queremos volver a darle un hogar a un perro adulto. Trabajo desde casa, así que Luna no pasaría el día sola.  
  Marca el compromiso → Enviar. Abre «Mis solicitudes». ✓ Luna: Pendiente.

> Completo la explicación, acepto el compromiso y envío. En mis solicitudes veo que quedó pendiente.

- 🖱 Vuelve a la ficha de Luna e intenta solicitarla otra vez.


## 14 · 08:23 · Sin solicitudes duplicadas — Yubidsa (celular, app Android y PWA)

> Si intento solicitar a Luna otra vez con la misma cuenta, el sistema detecta que Ana ya tiene una solicitud activa y bloquea el duplicado.

- 🖱 ✓ «Ya tienes una solicitud activa para esta mascota.»  
  Abre la PWA (sesión de Ana) → ficha de Pimienta → «Solicitar adopción».

> Pero sí puede interesarse en otra mascota. Ahora solicito a Pimienta, una gata del mismo refugio.

- 🖱 Tipo de vivienda Departamento · Espacio exterior No · Otras mascotas Sí, gatos · Personas en el hogar 2 · Experiencia «Tengo mascotas actualmente».  
  Motivación:  
  Tengo un gato de cinco años y me gustaría que tenga compañía. Vivo en un departamento con las ventanas protegidas con malla y paso las tardes en casa.  
  Marca el compromiso → Enviar.

> Ana indica que vive en un departamento y ya tiene un gato. El refugio evalúa las condiciones de cada caso y responde a cada solicitud por separado.

- 🖱 Abre la ficha de Pico y toca ♡. Haz lo mismo con Nieve.


## 15 · 08:58 · Favoritos — Yubidsa (celular, PWA)

> Con una cuenta de adoptante también puedo guardar mascotas para revisarlas más tarde, como Pico y Nieve.

- 🖱 Abre «Mis favoritos». ✓ Pico y Nieve.

> En mis favoritos las encuentro juntas, sin repetir la búsqueda. Para pedir una adopción, en cambio, se usa el botón de solicitud.

> Ahora Saúl entra al panel del refugio para mostrar cómo se publican mascotas y qué pasa con las solicitudes de Ana.

- 🖱 Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Refugio Colitas del Valle» → Mi panel.  
  Sigue Saúl.


## 16 · 09:33 · Panel y ficha del refugio — Saúl (laptop, perfil Refugio)

> Gracias, Yubidsa. Ahora entro como responsable del Refugio Colitas del Valle.

- 🖱 Señala las tarjetas de «Mi panel» y abre «Mi refugio».

> Desde el panel abro la ficha del refugio, gestiono las mascotas y reviso las solicitudes recibidas. Empiezo por la ficha, porque es lo que ve el visitante.

- 🖱 Recorre nombre, descripción, teléfono, horario y el mapa.  
  Horarios de atención:  
  Lunes a sábado de 09:00 a 17:00  
  → Guardar.

> Para mostrar una actualización, cambio el horario a lunes a sábado de nueve a diecisiete y guardo.

- 🖱 ✓ «La información del refugio se actualizó correctamente.» Entra a «Mis mascotas» → «Registrar una mascota».


## 17 · 10:08 · Registrar a Tofi — Saúl (laptop, perfil Refugio)

> Ahora registro a Tofi, un cobayo que llegó al refugio.

- 🖱 Nombre Tofi · Especie Cobayo · Raza Mestizo · Tamaño Pequeño · Sexo Macho · Edad 30.  
  Descripción:  
  Cobayo dorado con una mancha blanca en la frente. Es tranquilo y se deja cargar. Necesita verduras frescas todos los días y vitamina C en su alimento.  
  Pulsa Guardar.

> Puse treinta años de edad para mostrar la validación: el sistema acepta entre cero y veinticinco.

- 🖱 Corrige la edad a 2. Fotos: tofi-1.jpg y tofi-2.jpg (escritorio) → «Guardar mascota».

> Corrijo la edad a dos años, agrego sus dos fotos y guardo. El sistema calcula solo su categoría de edad: joven.

- 🖱 ✓ Tofi aparece en la lista como Disponible, categoría Joven.

> Como el refugio está verificado, Tofi queda publicado de inmediato en el catálogo.

- 🖱 Busca a Tofi en «Mis mascotas» → «Editar».


## 18 · 10:42 · Editar una mascota — Saúl (laptop, perfil Refugio)

> Busco a Tofi y elijo editar. Mantengo su nombre y sus fotos, y cambio la edad de dos a tres años.

- 🖱 Edad 3 → Guardar. ✓ La categoría pasa a «Adulto».

> Al guardar, la categoría pasa sola de joven a adulto, y el filtro de edad del catálogo sigue siendo coherente.

- 🖱 Señala, SIN pulsarlos, «No disponible» y «Dar de baja».

> Desde aquí también se puede marcar como no disponible o dar de baja una publicación, sin borrar el registro. Ahora veamos quién solicitó a Luna.

- 🖱 Entra a «Solicitudes recibidas» → filtra por Luna.


## 19 · 11:11 · Leer la ficha de un adoptante — Saúl (laptop, perfil Refugio)

> En solicitudes recibidas, el refugio ve quién solicita cada mascota y en qué estado está el trámite.

- 🖱 Señala las dos solicitudes por Luna: Ana y Bruno. Abre los datos de evaluación de Ana.

> Luna tiene dos solicitudes, la de Ana y la de Bruno. Al abrir la de Ana veo su vivienda, espacio exterior, otras mascotas, personas en el hogar, experiencia y motivación.

> El refugio decide la adopción, porque conoce a la mascota y coordina la entrega con la persona elegida.

- 🖱 En la solicitud de Ana por Luna, Observaciones:  
  Gracias por tu solicitud, Ana. Tu ficha cumple con lo que Luna necesita. Te esperamos el sábado a las 10:00 en el refugio para conocerla. Trae tu carnet de identidad.  
  → «Aprobar solicitud».


## 20 · 11:45 · Aprobar la solicitud de Ana — Saúl (laptop, perfil Refugio)

> Escribo una observación para coordinar una visita el sábado y apruebo.

- 🖱 ✓ Ana: Aprobada · Luna: En proceso · Bruno: sigue en espera.

> Luna pasa a en proceso, y la solicitud de Bruno queda en espera hasta que se resuelva la adopción. Así no se compromete la misma mascota con dos personas.

> Ana recibe un aviso y puede leer la observación desde su cuenta. La aprobación es el paso previo a la entrega.

- 🖱 Busca la solicitud de Ana por Pimienta y pulsa «Rechazar» con el motivo VACÍO.


## 21 · 12:14 · Rechazar con un motivo — Saúl (laptop, perfil Refugio)

> Ahora la solicitud de Ana por Pimienta. Pulso rechazar con el motivo vacío, y el sistema obliga a explicar la decisión.

- 🖱 ✓ El sistema pide el motivo. Motivo:  
  Gracias por tu interés en Pimienta. Por ahora buscamos una familia sin otros gatos, porque necesita un periodo de adaptación tranquilo. Te invitamos a revisar a Michi y a otros gatos del catálogo.  
  → «Rechazar».

> Escribo que Pimienta necesita adaptarse en un hogar sin otros gatos y rechazo. Así Ana sabe qué criterio influyó en la decisión.

> Yubidsa nos mostrará cómo recibe Ana estas respuestas.

- 🖱 Cambia la proyección al celular.  
  Sigue Yubidsa.


## 22 · 12:46 · Estados y notificaciones de Ana — Yubidsa (celular, PWA)

> Vuelvo a la cuenta de Ana. En mis solicitudes veo el estado de Luna y el de Pimienta por separado.

- 🖱 PWA → «Mis solicitudes». ✓ Luna: Aprobada, con la observación · Pimienta: Rechazada, con el motivo.

> La solicitud aprobada muestra la observación del refugio, y la rechazada, el motivo.

- 🖱 Toca la campana de notificaciones.

> El centro de notificaciones reúne los avisos que el sistema envía cuando cambia un trámite. Después de revisarlos, los marco como leídos.

- 🖱 «Marcar todas como leídas».

> Saúl, ahora puedes mostrar cómo se registra la entrega de Luna.

- 🖱 Cambia la proyección a la laptop (perfil Refugio → «Solicitudes recibidas»).  
  Sigue Saúl.


## 23 · 13:23 · Registrar la entrega de Luna — Saúl (laptop, perfil Refugio)

> Cuando entrega a Luna, el refugio abre las solicitudes aprobadas pendientes de concretar y registra la adopción concretada.

- 🖱 Sección «Aprobadas · pendientes de concretar» → «Registrar adopción concretada» → confirmar.

> Luna queda adoptada y sale del catálogo. Las solicitudes de las demás personas, como la de Bruno, se cierran con un aviso.

> Si la entrega no se concretara, el refugio podría devolver a Luna a disponible, explicando el motivo. Así el historial refleja lo que pasó.

- 🖱 Cambia la proyección al celular. Yubidsa abre en la PWA «Mis mascotas adoptadas».  
  Sigue Yubidsa.


## 24 · 13:55 · Historial de adopciones — Yubidsa (celular, PWA y app Android)

> Desde la cuenta de Ana abro mis mascotas adoptadas. Luna aparece aquí después de que el refugio registró la entrega.

- 🖱 Abre la app Android (sesión de Ana) → «Mis solicitudes». ✓ Luna: Concretada · Pimienta: Rechazada.

> En la app Android, la misma cuenta muestra a Luna como concretada y a Pimienta como rechazada. Así se distingue lo que solo solicité de lo que ya me entregaron.

- 🖱 Vuelve a la PWA → «Mascotas perdidas» → «Publicar una alerta».


## 25 · 14:32 · Publicar y resolver una alerta — Yubidsa (celular, PWA)

> Con la misma cuenta publico una alerta. Marco perdida, elijo perro y escribo su nombre, Bombón.

- 🖱 Tipo Perdida · Especie Perro · Nombre Bombón.  
  Descripción:  
  Perro shiba inu color rojizo con pecho y patas blancas, collar negro con placa azul. Se asustó con unos petardos y salió corriendo. Es amigable, pero no se deja agarrar por desconocidos: si lo ven, avisen al número.  
  Cochabamba / Sacaba. Zona:  
  Plaza 6 de Agosto de Sacaba, calle Comercio  
  Fecha: la de ayer · Teléfono: 75820137 · Foto bombon-1.jpg de la galería → Publicar.

> En la descripción van el color, el tamaño y el collar. Indico el municipio, la zona, la fecha, un teléfono y una foto, y publico.

- 🖱 ✓ La alerta aparece en el muro. Toca «Marcar como resuelta».

> La alerta queda en el muro, y se puede filtrar por zona o tipo. Cuando Bombón vuelve a casa, la marco como resuelta.

- 🖱 Entra a «Refugios» → tarjeta del Hogar Huellas del Mamoré → «Reportar contenido».


## 26 · 15:08 · Reportar datos de un refugio — Yubidsa (celular, PWA)

> También puedo reportar contenido cuando veo información dudosa, como en la ficha del Hogar Huellas del Mamoré.

- 🖱 Motivo: «Información falsa o engañosa». Observación:  
  El teléfono publicado no corresponde al refugio y la dirección no existe. Fui hasta el lugar y no hay ningún refugio.  
  → Enviar. ✓ «Gracias. Tu reporte llegó a la administración y será revisado.»

> Elijo información falsa o engañosa y explico que el teléfono y la dirección no corresponden. La denuncia llega a la bandeja de la administración.

> Saúl continuará con el registro de un establecimiento, y después mostrará cómo se revisan estos casos.

- 🖱 Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Nuevo» → «Crear cuenta».  
  Sigue Saúl.


## 27 · 15:46 · Crear una cuenta de establecimiento — Saúl (laptop, perfil Nuevo)

> Ahora registro un establecimiento a nombre de Martín Choque, otro personaje ficticio.

- 🖱 Tipo de cuenta: «Veterinaria / Tienda / Peluquería». Nombre completo:  
  Martín Choque Prueba  
  Correo (en ensayos: pata-sana-ensayo1@redhuella.test):  
  pata-sana-defensa@redhuella.test  
  Celular:  
  76831904  
  Contraseña de demostración dos veces · marca Términos → Crear cuenta.

> Elijo el tipo veterinaria, tienda o peluquería, completo los datos, acepto los términos y envío.

> La cuenta y la ficha son dos pasos: primero tengo acceso, y luego completo la ficha que pasará a verificación.

- 🖱 Abre «Mi establecimiento».


## 28 · 16:20 · Completar la ficha de Pata Sana — Saúl (laptop, perfil Nuevo)

> En mi establecimiento elijo la categoría veterinaria y registro la Clínica Veterinaria Pata Sana, de El Alto.

- 🖱 Categoría Veterinaria. Nombre:  
  Clínica Veterinaria Pata Sana  
  Descripción:  
  Clínica veterinaria con atención de consultas, vacunas y cirugías para perros y gatos. Contamos con sala de internación y ecografía, y atendemos emergencias por teléfono fuera del horario.  
  Servicios:  
  Consultas, vacunación, cirugía, ecografía, internación

> Completo los servicios que ofrece, la descripción, los teléfonos y el horario.

- 🖱 Teléfono: 76831904 · Emergencias: 74598310  
  Horarios:  
  Lunes a sábado de 08:00 a 20:00, domingos de 09:00 a 13:00  
  La Paz / El Alto. Dirección:  
  Calle 3 n.º 410, zona 12 de Octubre  
  Toca el mapa cerca de la plaza 12 de Octubre. Imagen: veterinaria-1.jpg (opcional) → Guardar.

> Elijo La Paz y El Alto, escribo la dirección y marco la ubicación en el mapa. Al guardar, la ficha queda pendiente de verificación.

- 🖱 ✓ Pendiente de verificación.

> Un visitante la encontrará recién cuando la administración la revise y la verifique.

- 🖱 Cambia al perfil de Chrome «Admin» → Panel administrativo.


## 29 · 16:55 · Panel administrativo — Saúl (laptop, perfil Admin)

> Entro al panel de administración. Arriba están los indicadores, y cada uno lleva a los registros que cuenta.

- 🖱 Señala los cuatro indicadores.

> Debajo están las herramientas agrupadas por tarea: verificación y moderación, supervisión y catálogos del sistema.

- 🖱 Señala los tres grupos. Toca el indicador «Pendientes de verificar».

> Voy a mostrar las verificaciones pendientes, una denuncia, la suspensión y reactivación de una cuenta, la supervisión y los reportes.


## 30 · 17:29 · Verificación — Saúl (laptop, perfil Admin)

> La verificación es el filtro de entrada a la red. El administrador revisa los datos de contacto y la ubicación, y decide si verifica el registro.

- 🖱 Clínica Veterinaria Pata Sana → «Verificar establecimiento».

> Verifico la veterinaria que acabamos de registrar. Recién ahora aparece en el directorio público.

- 🖱 Refugio Segunda Huella → «Verificar refugio» (SOLO el lunes; en los ensayos no).  
  Vuelve con «← Panel administrativo».

> Hago lo mismo con el refugio que estaba pendiente. En el caso de los refugios, desde ahora sus mascotas pueden llegar al catálogo.

- 🖱 Entra a «Denuncias» (Moderación).

> Así reducimos el riesgo de perfiles falsos, un problema frecuente en las publicaciones informales de adopción.


## 31 · 18:03 · Resolver una denuncia — Saúl (laptop, perfil Admin)

> En moderación abro la bandeja de denuncias. Veo a qué contenido corresponde el reporte, el motivo elegido y la observación.

- 🖱 Abre la denuncia de Ana. Resolución:  
  Se comprobó que el teléfono y la dirección no corresponden. Se suspendió la cuenta responsable hasta que actualice sus datos.  
  → «Marcar como atendida».

> Registro una resolución que explica qué se revisó y qué se hizo, y marco el caso como atendido para dejar constancia.

> Cuando el caso requiere una medida sobre la cuenta, la administración la toma desde el refugio responsable.

- 🖱 Menú → «Refugios» (vista pública) → Hogar Huellas del Mamoré → «Gestionar» → «Suspender cuenta…».


## 32 · 18:37 · Suspender una cuenta — Saúl (laptop, perfil Admin)

> Cuando una cuenta incumple las normas, el administrador puede suspenderla. El sistema explica el efecto y pide un motivo, que queda registrado.

- 🖱 Motivo (al menos 10 caracteres):  
  Datos de contacto y dirección falsos, comprobados a partir de una denuncia.  
  → confirmar. ✓ «Cuenta suspendida, oculto».

> Al suspender un refugio, su ficha y sus mascotas dejan de verse en público, y la cuenta ya no puede crear contenido.

- 🖱 Opcional: perfil «Visitante» → Adoptar → busca a Draco (ya no aparece).

> Elegimos suspender en lugar de eliminar, porque eliminar borraría el historial. La suspensión es reversible y conserva toda la información.

- 🖱 Perfil «Admin» → panel → «Refugios» (gestión) → filtro Visibilidad = «Cuenta suspendida».


## 33 · 19:11 · Reactivar la cuenta — Saúl (laptop, perfil Admin)

> Después de revisar la corrección de los datos, busco el refugio. La cuenta aparece como suspendida, con su motivo.

- 🖱 «Reactivar cuenta» → confirmar. ✓ Cuenta: Activa.

> Reactivo la cuenta. El sistema conserva la misma ficha y su historia, y el refugio vuelve a ser visible sin registrarse otra vez.

- 🖱 Entra a «Solicitudes de adopción».


## 34 · 19:44 · Supervisar solicitudes y publicaciones — Saúl (laptop, perfil Admin)

> En solicitudes de adopción reviso los trámites como administrador, filtrando por estado y por refugio.

- 🖱 Filtra por estado y por refugio. Muestra la de Luna (Concretada) y la de Pimienta (Rechazada).

> Aquí están la adopción concretada de Luna y el rechazo de Pimienta. La administración supervisa, pero la evaluación corresponde al refugio.

- 🖱 En el panel, entra a «Mascotas» (Supervisión del catálogo) → Tofi → «Retirar publicación» → confirmar.

> En supervisión del catálogo puedo retirar una publicación visible cuando el caso lo requiere. Lo hago con Tofi.

- 🖱 Filtro «Retiradas» → Tofi → «Reactivar».

> Con el filtro de retiradas la encuentro y la reactivo. Así se ve la relación entre el estado del registro y lo que ve el público.

- 🖱 Entra a «Especies».


## 35 · 20:20 · Agregar y deshabilitar una especie — Saúl (laptop, perfil Admin)

> En gestión de especies escribo Hurón y la agrego. Los formularios de mascotas la ofrecen sin tocar el código.

- 🖱 Nombre:  
  Hurón  
  → «Agregar especie». (Si ya existe de un ensayo anterior, solo muéstrala.)

> Después busco Hurón en la tabla y la deshabilito. El registro se conserva, pero deja de ofrecerse como opción.

- 🖱 Hurón → «Deshabilitar». Luego entra a «Reportes».


## 36 · 20:53 · Reportes y CSV — Saúl (laptop, perfil Admin)

> En reportes selecciono un rango de fechas, del primero de noviembre hasta hoy.

- 🖱 Desde 01/11/2026 hasta hoy → «Actualizar datos».

> El reporte de adopciones concretadas incluye la entrega de Luna que acabamos de registrar. También hay reportes de mascotas por estado y de cobertura territorial.

- 🖱 «Descargar CSV».

> Descargar CSV genera un archivo que se abre en una hoja de cálculo, para analizar el periodo elegido.

- 🖱 Cambia la proyección al celular.  
  Sigue Yubidsa.


## 37 · 21:24 · Acceso, recuperación y perfil — Yubidsa (celular, PWA)

> Antes de cerrar, revisemos otras funciones. Si entro a un enlace que no existe, el sistema muestra una página de enlace no encontrado.

- 🖱 Abre un enlace inexistente, por ejemplo:  
  https://sistema-de-adopciones-e8cf4.web.app/no-existe  
  ✓ «Esta página no existe». Cierra sesión y prueba ana@redhuella.test con una contraseña incorrecta.

> En el inicio de sesión, una contraseña incorrecta muestra un aviso claro.

- 🖱 ✓ «El correo o la contraseña son incorrectos.» Toca «¿Olvidaste tu contraseña?» y escribe:  
  ana@redhuella.test  
  → enviar.

> Desde recuperar contraseña escribo el correo para pedir el restablecimiento. Aquí solo comprobamos el formulario, porque es un correo de prueba.

- 🖱 Inicia sesión como Ana → «Mi perfil».

> Con la cuenta de Ana abro mi perfil, donde reviso los datos de contacto, la ubicación y el campo de foto de perfil.

- 🖱 Abre la ficha de Nieve → «Solicitar adopción».


## 38 · 22:02 · Cancelar una solicitud pendiente — Yubidsa (celular, PWA)

> Ahora envío una solicitud de prueba por Nieve, una coneja del mismo refugio.

- 🖱 Casa · Espacio exterior Sí · Otras mascotas No · Personas en el hogar 3 · «He tenido mascotas antes».  
  Motivación:  
  Tenemos un espacio cerrado en el patio y ya cuidamos un conejo durante cinco años. Queremos adoptar a una coneja tranquila como Nieve.  
  Marca el compromiso → Enviar → «Mis solicitudes».

> En mis solicitudes ubico la de Nieve. Mientras está pendiente, aparece el botón cancelar solicitud.

- 🖱 «Cancelar solicitud» → confirmar. ✓ Cancelada.

> La cancelo. Esta opción sirve cuando la persona cambia de planes antes de que el refugio responda.

- 🖱 Cambia la proyección a la laptop. Saúl usa el perfil de Chrome «Nuevo» (cierra la sesión de la veterinaria) → «Crear cuenta».  
  Sigue Saúl.


## 39 · 22:34 · Registrar un refugio desde cero — Saúl (laptop, perfil Nuevo)

> También se puede empezar como una organización nueva. Creo una cuenta del tipo refugio, a nombre de Rosa Quispe.

- 🖱 Tipo de cuenta: Albergue/Refugio. Nombre completo:  
  Rosa Quispe Prueba  
  Correo (en ensayos: cola-feliz-ensayo1@redhuella.test):  
  cola-feliz-defensa@redhuella.test  
  Celular:  
  76284519  
  Contraseña de demostración dos veces · Términos → Crear cuenta → «Mi refugio».

> En mi refugio registro el Refugio Cola Feliz, de El Alto, con su descripción, teléfono y horario.

- 🖱 Nombre:  
  Refugio Cola Feliz  
  Teléfono: 76284519  
  Descripción:  
  Refugio familiar para perros rescatados de la calle en El Alto. Tenemos patios cercados y casetas abrigadas para el frío. Cada perro se entrega vacunado, desparasitado y esterilizado, después de una entrevista con la familia.  
  Horarios:  
  Lunes a sábado de 09:00 a 16:00

> Elijo La Paz y El Alto, escribo la dirección y marco el lugar en el mapa.

- 🖱 La Paz / El Alto. Dirección:  
  Av. 6 de Marzo n.º 1520, zona Villa Bolívar A  
  Toca el mapa cerca de la Ceja de El Alto. Imagen: cola-feliz-1.jpg (opcional) → Guardar.

> Al guardar, la ficha queda pendiente, y la administración la encuentra en su bandeja de pendientes.

- 🖱 Cambia al perfil «Admin» → «Pendientes de verificar» → abre el Refugio Cola Feliz.


## 40 · 23:06 · Otras opciones de verificación — Saúl (laptop, perfil Admin)

> Desde la bandeja de pendientes, además de verificar, puedo rechazar una inscripción con un motivo.

- 🖱 Señala, SIN pulsar, «Rechazar solicitud» en el Refugio Cola Feliz. (Se rechaza después de la defensa.)

> En una ficha ya verificada existe la opción de retirar la verificación. Y en moderación se puede desestimar un reporte que no justifica una medida.

- 🖱 Señala «Desestimar» en Denuncias. Abre «Catálogos base» desde el panel.

> El panel también tiene catálogos base, para cargar departamentos, municipios y especies.

- 🖱 Vuelve al Panel administrativo.


## 41 · 23:39 · El superusuario — Saúl (laptop, perfil Admin)

> Por último, el superusuario. En el registro público solo se ofrecen las cuentas de adoptante, refugio y establecimiento: nadie se registra como administrador.

> La administración verifica, modera y supervisa, y las reglas del servidor impiden que un administrador cambie los roles. Solo el superusuario puede hacerlo.

> Con eso termina el recorrido. Yubidsa, te cedo la palabra para cerrar.

- 🖱 Vuelve a la presentación (diapositiva de cierre, si la hay).  
  Sigue Yubidsa.


## 42 · 24:12 · Cierre — Yubidsa

> Para concluir, vimos cómo un visitante busca una mascota, cómo una persona crea su cuenta y solicita adoptar, y cómo el refugio responde y registra la entrega.

> También recorrimos el directorio, las alertas comunitarias, la verificación de establecimientos y la moderación.

> Red Huella reúne esas tareas en un solo sistema, para que el seguimiento quede disponible para todos los que participan.

> Este fue nuestro proyecto de Sistemas I. En nombre de Saúl y mío, muchas gracias por su atención, ingeniero. Quedamos atentos a sus preguntas.

- 🖱 Pulsa Pausar (barra espaciadora).

