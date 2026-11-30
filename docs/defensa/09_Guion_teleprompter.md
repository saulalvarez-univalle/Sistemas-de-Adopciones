# Guion para el teleprompter — Red Huella

Es el mismo guion que carga el programa Teleprompter con **Guion → Cargar
Red Huella**. En pantalla cada tramo se ve así:

- **Título** (en verde): el tramo, quién habla, en qué equipo y cuánto dura.
- **Texto grande**: lo que se dice en voz alta. Solo eso se lee.
- **Recuadro con el cursor**: lo que se hace en la pantalla **después** de
  decir esa frase. El programa espera: no avanza hasta que se empieza la
  frase siguiente, así que hay tiempo para hacer la acción con calma.
- **Barra a la izquierda**: menta cuando habla Saúl, violeta cuando habla
  Yubidsa.
- **Última línea en rojo**: le toca al otro expositor. **En verde**: fin del
  guion.

Controles: barra espaciadora = Escuchar / Pausar · flechas ← → = frase
anterior o siguiente · «Índice» = saltar a un tramo · «Auto» = desplazar
solo · «Aa» = tamaño del texto.

Marcas: **★** = siempre · **○** = se omite si el docente pide acortar
(sin marca = versión estándar y completa).

**Textos para copiar:** cada vez que un formulario pide un texto
(motivación, descripción, observación, motivo, resolución…), el recuadro
lo trae completo, en su propia línea. Se selecciona con el mouse, se copia
con ⌘C y se pega con ⌘V. En el celular se escribe mirándolo.

Consejos para que la voz lo siga bien: decir el texto casi igual a como
está escrito, sin leer en voz alta lo del recuadro; si el programa se
queda atrás, una flecha → lo pone al día.


## Diapositiva 1 · El problema — Saúl (1 min)

> Buenos días, ingeniero. Somos Saúl Álvarez y Yubidsa Bueno, y presentamos nuestro proyecto de Sistemas I.

- 🖱 ANTES DE EMPEZAR: diapositiva 1 en pantalla · Chrome con los cuatro perfiles abiertos · celular de Yubidsa listo para proyectar.  
  Pulsa Escuchar (barra espaciadora). Si el texto no avanza solo, usa las flechas ← →.  
  ★ = siempre · ○ = se omite si piden acortar (salta con «Índice»).  
  En esta diapositiva NO digas «Red Huella» ni «nuestra solución»: solo el problema.

> Partimos de una situación concreta.

> En Bolivia, quien quiere adoptar una mascota encuentra la información repartida en publicaciones de redes sociales.

> Y no tiene forma de saber si quien publica es un refugio real.

> Cuando pregunta por un animal, no puede seguir en qué estado está su pedido.

> Los refugios reciben consultas por muchos canales a la vez y llevan el seguimiento a mano.

> Y para encontrar una veterinaria cercana, o avisar que se perdió una mascota, se depende otra vez de grupos y publicaciones dispersas.

- 🖱 Pasa a la diapositiva 2.  
  Sigue Yubidsa.


## Diapositiva 2 · Objetivo, alcance y usuarios — Yubidsa (1 min)

> Frente a eso proponemos Red Huella: un sistema web que centraliza la adopción de mascotas con refugios verificados.

> Su alcance cubre los nueve departamentos del país.

> Incluye el catálogo de mascotas, las solicitudes de adopción con su seguimiento, y un directorio de veterinarias y tiendas en un mapa.

> También el muro de mascotas perdidas y la administración del sistema.

> Quedan fuera del alcance los pagos, el chat en línea y la conexión con sistemas de otras instituciones.

> Los usuarios son cinco: el visitante, el adoptante, el refugio, el establecimiento de servicios y la administración.

> Además, un superusuario gestiona los roles.

- 🖱 Pasa a la diapositiva 3.  
  Sigue Saúl.


## Diapositiva 3 · Cómo funciona — Saúl (1 min)

> El sistema funciona como un ciclo de cuatro pasos.

> Primero, un refugio se registra, pero no aparece en público hasta que la administración lo verifica.

> Segundo, una vez verificado, el refugio publica sus mascotas.

> Tercero, un adoptante elige una mascota y envía su solicitud con una ficha de evaluación.

> Cuarto, el refugio aprueba o rechaza la solicitud, y el rechazo siempre lleva un motivo.

> Cuando entrega al animal, el refugio registra la adopción. La mascota sale del catálogo y quienes también la habían pedido reciben un aviso.

> Por encima de todo, la administración puede suspender a un responsable: deja de entrar y su refugio desaparece del público, sin borrar nada.

- 🖱 Pasa a la diapositiva 4.  
  Sigue Yubidsa.


## Diapositiva 4 · Tecnologías — Yubidsa (1 min)

> Cada herramienta que usamos cumple una función concreta.

> React con Vite construye la interfaz web.

> Firebase Authentication maneja las cuentas y las contraseñas.

> Cloud Firestore guarda los datos, y sus reglas de seguridad deciden en el servidor quién puede leer o modificar cada registro.

> Firebase Hosting publica el sistema en internet.

> Leaflet, con OpenStreetMap, dibuja los mapas.

> Y Cloudinary almacena las fotografías.

> En el celular, el mismo sistema web se instala como aplicación. Además, tenemos una app Android nativa para adoptantes, hecha en Kotlin.

> Ahora vamos a recorrer el sistema publicado, rol por rol. Saúl.

- 🖱 Saúl: sal de la presentación y muestra Chrome, perfil «Visitante», en la página de Inicio del sistema.  
  Sigue Saúl.


## A1 ★ · Inicio — Saúl (laptop, perfil Visitante · 40 s)

> Así ve el sistema cualquier persona, sin tener una cuenta.

- 🖱 Baja despacio por la portada hasta las cuatro tarjetas: Adoptar, Refugios, Servicios y Mascotas perdidas.

> El inicio explica qué es Red Huella y lleva a sus cuatro secciones: adoptar, refugios, servicios y mascotas perdidas.

- 🖱 Sigue bajando: «Nosotros» y el pie de página.  
  Luego, en el menú, entra a «Adoptar».


## A2 ★ · Catálogo — Saúl (laptop, perfil Visitante · 1 min)

> El catálogo reúne las mascotas de todos los refugios verificados del país, de siete especies distintas.

- 🖱 Filtro Especie = «Ave doméstica».  
  ✓ Aparecen Pico y Lima, y el contador «coinciden con tu búsqueda» cambia.

> Si filtro por ave doméstica, aparecen Pico y Lima, y el contador cambia con cada filtro.

- 🖱 Filtro Especie = «Reptiles».

> Y no solo hay perros y gatos: también hay reptiles, aves, cobayos y hámsters.

- 🖱 Pulsa «Limpiar filtros».  
  Luego: Departamento = Cochabamba → Municipio = Tiquipaya → Especie = Perro.

> Ahora busco perros en Tiquipaya, Cochabamba, donde está el refugio de nuestra historia.

- 🖱 Abre la ficha de Luna.


## A3 ★ · Ficha de una mascota — Saúl (laptop, perfil Visitante · 30 s)

> La ficha muestra todo lo que el adoptante necesita para decidir.

- 🖱 Señala en la ficha de Luna: foto, edad, tamaño, sexo, raza, refugio y estado «Disponible».

> Su edad, tamaño, sexo y raza, el refugio que la publica y si está disponible.

- 🖱 Vuelve atrás y abre la ficha de Nieve (coneja, mismo refugio). Pasa sus dos fotos.

> Cuando una mascota tiene varias fotos, la ficha las muestra en una galería, como con Nieve.

- 🖱 Vuelve a la ficha de Luna.


## A4 ★ · Pedir una cuenta para adoptar — Saúl (laptop, perfil Visitante · 15 s)

> Para adoptar hay que tener una cuenta.

- 🖱 Toca «Solicitar adopción».  
  ✓ Se abre el inicio de sesión con el mensaje para adoptantes.

> El sistema pide iniciar sesión y, después, devuelve a la persona a la misma mascota.

- 🖱 En el menú, entra a «Refugios».  
  (Versión núcleo: salta a la transición del bloque A con «Índice».)


## A5 · Refugios — Saúl (laptop, perfil Visitante · 40 s)

> Los refugios que se ven aquí están todos verificados.

- 🖱 Filtra por Cochabamba. En la tarjeta de Colitas del Valle, señala el teléfono y el horario.

> Cada tarjeta tiene sus datos de contacto, su horario, su ubicación y sus mascotas.

- 🖱 Toca «Ver ubicación» (mapa) y luego «Ver todas» (sus mascotas).  
  Después, en el menú, entra a «Servicios».


## A6 · Servicios — Saúl (laptop, perfil Visitante · 40 s)

> El directorio de servicios muestra en el mapa las veterinarias, tiendas y peluquerías verificadas.

- 🖱 Filtra por Veterinaria y toca un marcador del mapa.

> Cada marcador tiene sus datos, y desde aquí se abre la ruta para llegar.

- 🖱 Toca «Cómo llegar →» y muestra la ruta.  
  Vuelve al sistema y entra a «Mascotas perdidas».


## A7 ○ · Mascotas perdidas — Saúl (laptop, perfil Visitante · 20 s)

> Y este es el muro de mascotas perdidas y encontradas, que cualquiera puede consultar.

- 🖱 Usa los filtros por tipo y por zona.

> Para publicar una alerta se necesita una cuenta. Eso lo mostrará Yubidsa más adelante.


## Transición A → B — Saúl

> Ahora, la experiencia del adoptante en el celular. Yubidsa.

- 🖱 Cambia la proyección al celular de Yubidsa.  
  Sigue Yubidsa.


## B1 ★ · El sistema instalado en el celular — Yubidsa (celular, PWA · 30 s)

> En el celular, el sistema web se instala como una aplicación.

- 🖱 En la pantalla de inicio del celular, abre el ícono de Red Huella (la PWA).

> Queda en la pantalla de inicio y se abre a pantalla completa, sin la barra del navegador.

- 🖱 Sal de la PWA y abre la app Android (sin sesión).  
  Si se omite B2: inicia sesión como ana@redhuella.test y salta a B3.


## B2 ○ · Crear una cuenta en la app Android — Yubidsa (celular, app Android · 1 min)

> Para el adoptante tenemos además una app Android nativa. Primero, voy a crear una cuenta.

- 🖱 Toca «Crear cuenta». Muestra los errores, uno por uno:  
  • correo: camila@redhuella  
  • celular: 1234  
  • confirmación de contraseña distinta

> El formulario revisa cada dato: el formato del correo, que el celular sea boliviano y que las contraseñas coincidan.

- 🖱 Registra a Camila. Nombre completo:  
  Camila Rojas Prueba  
  Correo (en ensayos: camila-ensayo1@redhuella.test):  
  camila-defensa@redhuella.test  
  Celular:  
  74581236  
  Contraseña de demostración dos veces · marca Términos → Crear cuenta.

> La cuenta queda creada con el rol de adoptante y entra directamente a la app.

- 🖱 Cierra sesión. Inicia sesión como ana@redhuella.test.


## B3 ★ · Solicitar a Luna — Yubidsa (celular, app Android · 1 min 30 s)

> Ahora entro con la cuenta de Ana, que quiere adoptar a Luna.

- 🖱 Busca «Luna» → abre su ficha → «Quiero adoptar a Luna».

> La solicitud lleva una ficha de evaluación: vivienda, espacio, otras mascotas, personas en el hogar y experiencia.

- 🖱 Llena: Tipo de vivienda Casa · Espacio exterior Sí · Otras mascotas No · Personas en el hogar 3 · Experiencia «He tenido mascotas antes».  
  En Motivación escribe primero, para mostrar el error:  
  Me gustan los perros  
  …y pulsa Enviar.

> Si la motivación es muy corta, la app no deja enviar: pide al menos treinta caracteres.

- 🖱 Borra y escribe la motivación completa:  
  Vivo con mi mamá y mi hermano en una casa con patio cerrado en Tiquipaya. Tuvimos una perrita durante doce años y queremos volver a darle un hogar a un perro adulto. Trabajo desde casa, así que Luna no pasaría el día sola.  
  Marca el compromiso → Enviar. Abre «Mis solicitudes». ✓ Luna: Pendiente.

> La solicitud queda registrada, y Ana la ve como pendiente.

- 🖱 Vuelve a la ficha de Luna e intenta solicitarla otra vez.


## B4 ★ · Sin solicitudes repetidas — Yubidsa (celular, app Android · 20 s)

> Si intento enviar otra solicitud por la misma mascota, el sistema no lo permite.

- 🖱 ✓ Debe salir: «Ya tienes una solicitud activa para esta mascota.»  
  Después, abre la PWA (ya tiene la sesión de Ana) → ficha de Pimienta.


## B5 · Otra solicitud y favoritos — Yubidsa (celular, PWA · 1 min)

> Desde la PWA, Ana también solicita a Pimienta, una gata del mismo refugio.

- 🖱 «Solicitar adopción» → Tipo de vivienda Departamento · Espacio exterior No · Otras mascotas Sí, gatos · Personas en el hogar 2 · Experiencia «Tengo mascotas actualmente».  
  Motivación:  
  Tengo un gato de cinco años y me gustaría que tenga compañía. Vivo en un departamento con las ventanas protegidas con malla y paso las tardes en casa.  
  Marca el compromiso → Enviar.

> Y guarda favoritos, para volver a verlos después.

- 🖱 Toca ♡ en Pico y en Nieve → abre «Mis favoritos». ✓ Dos favoritos.


## Transición B → C — Yubidsa

> Saúl, ahora las solicitudes las recibe el refugio.

- 🖱 Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Refugio Colitas del Valle».  
  Sigue Saúl.


## C1 ★ · Panel del refugio — Saúl (laptop, perfil Refugio · 20 s)

> Cada rol tiene su propio panel. El refugio administra su ficha, sus mascotas y sus solicitudes.

- 🖱 En «Mi panel», señala las cuatro tarjetas y abre el menú de usuario.  
  (Si se omite C2: entra a «Mis mascotas».)


## C2 ○ · Ficha del refugio — Saúl (laptop, perfil Refugio · 40 s)

> La ficha del refugio es lo que ve el público. Se registra una vez y se puede actualizar.

- 🖱 Abre «Mi refugio». Recorre el formulario y el mapa.  
  Horarios de atención:  
  Lunes a sábado de 09:00 a 17:00  
  → Guardar.

> El cambio se guarda y se ve de inmediato en la página pública de refugios.

- 🖱 ✓ «La información del refugio se actualizó correctamente.»  
  Entra a «Mis mascotas».


## C3 ★ · Publicar una mascota — Saúl (laptop, perfil Refugio · 1 min 30 s)

> Ahora, publicar una mascota. El refugio la registra con sus fotos.

- 🖱 «Registrar una mascota». Escribe edad 30 e intenta guardar.

> El formulario valida los datos: la edad tiene que estar entre cero y veinticinco años.

- 🖱 Registra a Tobi: Nombre Tobi · Especie Perro · Raza Mestizo · Edad 2 · Tamaño Mediano · Sexo Macho.  
  Descripción:  
  Lo encontraron en la plaza de Tiquipaya con una pata lastimada. Ya está recuperado, vacunado y desparasitado. Es juguetón, se lleva bien con niños y aprende rápido.  
  Fotos: tobi-1.jpg y tobi-2.jpg (escritorio) → Guardar.

> Tobi ya está registrado, y el sistema calculó solo su categoría de edad: joven.

- 🖱 Cambia al perfil «Visitante» → Adoptar → busca a Tobi. ✓ Disponible.

> Y aparece de inmediato en el catálogo público, como disponible.

- 🖱 Vuelve al perfil «Refugio Colitas del Valle» → «Mis mascotas».  
  (Si se omite C4: entra a «Solicitudes recibidas».)


## C4 ○ · Editar una mascota — Saúl (laptop, perfil Refugio · 30 s)

> La mascota se puede editar en cualquier momento.

- 🖱 «Editar» en Tobi: Edad 3. Agrega al final de la descripción:  
  Ya sabe pasear con correa.  
  → Guardar. ✓ La categoría pasa a «Adulto».

> Al cambiar la edad, la categoría pasa sola a adulto.

- 🖱 Señala, SIN pulsarlos, «No disponible» y «Dar de baja».

> También se puede marcar como no disponible o dar de baja, sin borrar el registro.

- 🖱 Entra a «Solicitudes recibidas».


## C5 ★ · Aprobar una solicitud — Saúl (laptop, perfil Refugio · 1 min)

> Aquí llegan las solicitudes, con la ficha que llenó cada adoptante.

- 🖱 Filtra por Luna. Señala las dos solicitudes, la de Ana y la de Bruno. Abre los datos de Ana.

> El refugio decide, porque es quien conoce al animal. Luna tiene dos interesados: Ana y Bruno.

- 🖱 Observaciones:  
  Gracias por tu solicitud, Ana. Tu ficha cumple con lo que Luna necesita. Te esperamos el sábado a las 10:00 en el refugio para conocerla. Trae tu carnet de identidad.  
  → «Aprobar solicitud».

> Apruebo a Ana con una observación. Luna pasa a en proceso, y la solicitud de Bruno queda en espera.

- 🖱 Busca la solicitud de Ana por Pimienta y pulsa «Rechazar» con el motivo VACÍO.


## C6 · Rechazar con motivo — Saúl (laptop, perfil Refugio · 30 s)

> Rechazar exige escribir un motivo, porque ese motivo le llega al adoptante.

- 🖱 ✓ El sistema pide el motivo. Motivo:  
  Gracias por tu interés en Pimienta. Por ahora buscamos una familia sin otros gatos, porque necesita un periodo de adaptación tranquilo. Te invitamos a revisar a Michi y a otros gatos del catálogo.  
  → «Rechazar».

> La solicitud queda rechazada, con su motivo guardado.


## Transición C → D — Saúl

> Yubidsa, veamos qué le llega a Ana en su celular.

- 🖱 Cambia la proyección al celular.  
  Sigue Yubidsa.


## D1 ★ · La respuesta llega al adoptante — Yubidsa (celular, app Android · 20 s)

> Ana ve la respuesta al instante, con lo que escribió el refugio.

- 🖱 App Android → «Mis solicitudes».  
  ✓ Luna: Aprobada, con la observación · Pimienta: Rechazada, con el motivo.

> Luna aparece aprobada, con la observación, y Pimienta rechazada, con su motivo.

- 🖱 Abre la PWA y toca la campana.


## D2 · Notificaciones — Yubidsa (celular, PWA · 20 s)

> Y los dos avisos también llegan a la campana de notificaciones.

- 🖱 Pulsa «Marcar todas como leídas».

> Saúl, ahora el refugio entrega a Luna.

- 🖱 Cambia la proyección a la laptop (perfil Refugio → «Solicitudes recibidas»).  
  Sigue Saúl.


## E1 ★ · Adopción concretada — Saúl (laptop, perfil Refugio · 40 s)

> Cuando entrega a Luna, el refugio registra la adopción.

- 🖱 Sección «Aprobadas · pendientes de concretar» → «Registrar adopción concretada» → confirmar.

> Si la adopción no se concretara, el refugio devolvería a Luna a disponible, con un motivo.

> Luna pasa a adoptada y sale del catálogo. Y la solicitud de Bruno se cierra con un aviso para él.

> Yubidsa, sigamos con Ana.

- 🖱 Cambia la proyección al celular. Yubidsa abre en la PWA «Mis mascotas adoptadas».  
  Sigue Yubidsa.


## F1 · Historial de adopciones — Yubidsa (celular, PWA · 20 s)

> Ana ya tiene a Luna en su historial de adopciones.

- 🖱 ✓ Luna aparece como adoptada.  
  Entra a «Mascotas perdidas» → «Publicar una alerta».


## F2 · Publicar una alerta — Yubidsa (celular, PWA · 1 min)

> Si una mascota se pierde, el adoptante publica una alerta con foto y teléfono de contacto.

- 🖱 Tipo Perdida · Especie Perro · Nombre Rayo.  
  Descripción:  
  Perro pequeño color canela con manchas blancas y collar oscuro. Es asustadizo: si lo ven, no lo persigan, avisen al número de contacto.  
  Cochabamba / Tiquipaya. Zona:  
  Plaza principal de Tiquipaya, calle Cochabamba  
  Fecha: la de ayer · Teléfono: 76548213 · Foto rayo-1.jpg de la galería → Publicar.

> La alerta ya aparece en el muro, para que la vea cualquier persona.

- 🖱 Toca «Marcar como resuelta».

> Y cuando la mascota vuelve a casa, la alerta se marca como resuelta.

- 🖱 Entra a «Refugios» → tarjeta del Hogar Huellas del Mamoré → «Reportar contenido».


## F3 · Reportar contenido — Yubidsa (celular, PWA · 40 s)

> Cualquier usuario puede denunciar un contenido sospechoso.

- 🖱 Motivo: «Información falsa o engañosa». Observación:  
  El teléfono publicado no corresponde al refugio y la dirección no existe. Fui hasta el lugar y no hay ningún refugio.  
  → Enviar. ✓ «Gracias. Tu reporte llegó a la administración y será revisado.»

> La denuncia llega a la administración para que la revise.


## Transición F → G — Yubidsa

> Saúl, la denuncia ya llegó a la administración.

- 🖱 Cambia la proyección a la laptop. Saúl abre el perfil de Chrome «Nuevo» → «Crear cuenta».  
  Sigue Saúl.


## G1 · Una veterinaria se registra — Saúl (laptop, perfil Nuevo · 1 min 30 s)

> Antes de la administración, un rol más: una veterinaria se registra para aparecer en el directorio.

- 🖱 Crear cuenta: tipo «Veterinaria / Tienda / Peluquería» · contraseña de demostración.  
  Nombre completo:  
  Marcelo Vargas Prueba  
  Correo (en ensayos: vet-sacaba-ensayo1@redhuella.test):  
  vet-sacaba-defensa@redhuella.test  
  Teléfono:  
  75392418

> Con la cuenta creada, completa los datos de su establecimiento y marca su ubicación en el mapa.

- 🖱 «Mi establecimiento»: Categoría Veterinaria · Cochabamba / Sacaba · toca el mapa cerca de la plaza de Sacaba.  
  Nombre:  
  Veterinaria Huellitas Sacaba  
  Descripción:  
  Clínica veterinaria de barrio con atención general para perros, gatos y mascotas pequeñas. Atiende desde 2019 y realiza campañas de vacunación en la zona.  
  Servicios:  
  Consultas, vacunación, desparasitación, esterilización, laboratorio  
  Teléfono: 75392418 · Emergencias: 76014527  
  Horarios:  
  Lunes a viernes de 9:00 a 19:00, sábados de 9:00 a 13:00  
  Dirección:  
  Av. Villazón km 6, frente a la plaza principal  
  → Guardar.

> Queda pendiente de verificación. Mientras tanto, no aparece en el directorio público.

- 🖱 Cambia al perfil de Chrome «Admin» → Panel administrativo.


## H1 ★ · Panel de administración — Saúl (laptop, perfil Admin · 30 s)

> La administración tiene su propio panel.

- 🖱 Señala los cuatro indicadores.

> Cada indicador lleva a los registros que cuenta, y las herramientas están agrupadas por tarea.

- 🖱 Señala los grupos: Verificación y moderación · Supervisión · Catálogos del sistema.  
  Toca el indicador «Pendientes de verificar».


## H2 ★ · Verificar — Saúl (laptop, perfil Admin · 1 min)

> Nada aparece en público sin verificación. Esta bandeja junta refugios y establecimientos, del más antiguo al más nuevo.

- 🖱 Veterinaria Huellitas Sacaba → «Verificar establecimiento».

> Verifico la veterinaria que acabamos de registrar.

- 🖱 Refugio Segunda Huella → «Verificar refugio» (SOLO el lunes; en los ensayos no).  
  Vuelve con «← Panel administrativo».

> Y también el refugio que estaba pendiente. Desde ahora, los dos son visibles para el público.

- 🖱 Opcional: perfil «Visitante» → Servicios: la veterinaria ya está en el mapa.  
  En «Admin», entra a «Denuncias».


## H3 ★ · Atender la denuncia — Saúl (laptop, perfil Admin · 30 s)

> Esta es la denuncia que hizo Ana.

- 🖱 Ábrela. Resolución:  
  Se comprobó que el teléfono y la dirección no corresponden. Se suspendió la cuenta responsable hasta que actualice sus datos.  
  → «Marcar como atendida».

> Se revisa, se registra qué se hizo y se actúa sobre el responsable.

- 🖱 Menú → «Refugios» (vista pública) → Hogar Huellas del Mamoré → «Gestionar» → «Suspender cuenta…».


## H4 ★ · Suspender una cuenta — Saúl (laptop, perfil Admin · 1 min)

> Suspender no borra nada: la cuenta deja de entrar, y su refugio y sus mascotas desaparecen del público.

- 🖱 Motivo:  
  Datos de contacto y dirección falsos, comprobados a partir de una denuncia.  
  → confirmar. ✓ «Cuenta suspendida, oculto».  
  Cambia al perfil «Visitante» → Adoptar → busca a Draco.

> Si busco a Draco, una mascota de ese refugio, ya no aparece en el catálogo.

- 🖱 Vuelve al perfil «Admin» → Gestión de refugios → filtro Visibilidad = «Cuenta suspendida».


## H5 ★ · Reactivar — Saúl (laptop, perfil Admin · 30 s)

> El registro sigue localizable, y la cuenta se puede reactivar.

- 🖱 «Reactivar» → confirmar. ✓ «Cuenta reactivada».  
  Entra a «Solicitudes de adopción».


## H6 · Supervisar solicitudes — Saúl (laptop, perfil Admin · 30 s)

> La administración supervisa todas las solicitudes, pero no decide: eso le corresponde al refugio.

- 🖱 Filtra por estado y por refugio. Muestra la de Luna (Concretada) y la de Pimienta (Rechazada).

> Aquí se ve la adopción de Luna, concretada, y la solicitud de Pimienta, rechazada. Es un listado de solo lectura.

- 🖱 Entra a «Mascotas».  
  (Si se omiten H7 y H8: entra a «Reportes».)


## H7 ○ · Retirar una publicación — Saúl (laptop, perfil Admin · 30 s)

> Si una publicación es indebida, la administración la retira del catálogo.

- 🖱 Toto → «Retirar publicación» → confirmar. Luego, «Reactivar».

> Y la puede devolver cuando ya no hay problema.

- 🖱 Entra a «Especies».


## H8 ○ · Especies — Saúl (laptop, perfil Admin · 30 s)

> Las especies son un catálogo administrable: se agregan o se deshabilitan sin tocar el código.

- 🖱 Escribe «Pez» → «Agregar especie». Muestra que aparece al registrar una mascota (perfil Refugio).

> Pez ya aparece al registrar una mascota. Ahora la deshabilito.

- 🖱 En «Admin» → Especies → Pez → «Deshabilitar».  
  Entra a «Reportes».


## H9 · Reportes — Saúl (laptop, perfil Admin · 30 s)

> Y los reportes, por rango de fechas, que se descargan en CSV.

- 🖱 Desde el 1 de noviembre de 2026 hasta hoy → «Actualizar datos» → «Descargar CSV».


## H10 ○ · El superusuario — Saúl (laptop, perfil Admin · 20 s)

> Por último, el superusuario. Es el único que cambia roles: nadie se registra como administrador.

- 🖱 Solo explicación oral, con el panel en pantalla.

> Ese cambio se hace en la consola de Firebase, y las reglas impiden que un administrador lo haga.

- 🖱 Sigue Yubidsa con el cierre.


## Cierre — Yubidsa (30 s)

> Con esto mostramos el sistema completo.

> El visitante que busca, el adoptante que solicita desde su celular, y el refugio que publica y decide.

> El establecimiento que se suma al directorio, y la administración que verifica, modera y supervisa sin perder información.

> Gracias, ingeniero. Quedamos atentos a sus preguntas.

- 🖱 Pulsa Pausar (barra espaciadora).

