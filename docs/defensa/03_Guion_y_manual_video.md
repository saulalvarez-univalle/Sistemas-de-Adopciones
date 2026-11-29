# Red Huella - Guion de defensa y recorrido

Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico. Propuesta de 12 a 15 minutos; ajustar si el docente fija otro tiempo. Usar presentación formal y el sistema hosteado. Las contraseñas están en el archivo privado de accesos, separado de estos materiales.

## Preparación antes de presentar

Luna debe estar Disponible en Refugio Colitas del Valle, Tiquipaya. Ana no tiene solicitudes activas; Bruno ya tiene una solicitud pendiente por Luna. Esa segunda solicitud permite mostrar qué pasa con otra persona cuando se concreta una adopción.

Preparar tres sesiones: visitante en una ventana separada, refugio-tiquipaya@redhuella.test en la laptop y ana@redhuella.test en el celular. Tener admin@redhuella.test listo para el tramo final. En el sitio hay un refugio pendiente en Quillacollo y otro suspendido en Montero. No usar el Superusuario para la demostración ordinaria.

Revisar primero la versión de código publicada. Las mejoras candidatas de esta entrega no deben presentarse como desplegadas hasta completar su publicación. La app Android debe probarse en el teléfono de Yubidsa antes de la defensa; esta revisión no generó un APK nuevo. La PWA constituye la alternativa móvil ya disponible.

## Las cuatro diapositivas

### 1. Problema - Saúl, un minuto

“Buenas tardes, ingeniero. Somos Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico. Para este proyecto partimos de un problema: la información de adopciones, refugios y servicios suele encontrarse en publicaciones dispersas. A una persona le cuesta encontrar opciones por ubicación, identificar al responsable de una publicación y seguir el estado de su solicitud. Esa dispersión también dificulta mantener actualizada la disponibilidad de los animales.”

En esta diapositiva explicar solo el problema. No describir todavía las funciones de Red Huella ni afirmar que ninguna plataforma de adopción existe.

### 2. Objetivo y alcance - Yubidsa, un minuto

“Nuestro objetivo es reunir esa información en un sistema web. Red Huella permite consultar mascotas, refugios y servicios por ubicación, presentar solicitudes y seguir su estado. Intervienen visitantes, adoptantes, refugios, establecimientos y administración. El alcance incluye el directorio con mapa y el muro de mascotas perdidas y encontradas. No incluye pagos ni una integración con los sistemas de SEDES.”

### 3. Funcionamiento - Saúl, un minuto

“El proceso empieza cuando un refugio registra su información y la administración la revisa. El refugio verificado publica sus mascotas. El adoptante consulta la ficha y envía su solicitud. El refugio evalúa, coordina y registra si la adopción se concreta. La administración supervisa y puede suspender al responsable cuando corresponde, conservando el historial.”

### 4. Tecnologías - Yubidsa, un minuto

“React construye la interfaz y Vite permite desarrollarla y compilarla. Firebase Authentication gestiona el acceso, Firestore almacena los documentos y sus reglas controlan las operaciones protegidas. Hosting publica la web. Cloudinary almacena las fotografías y Leaflet muestra los mapas de OpenStreetMap. La web puede instalarse como PWA y el cliente Android para adoptantes utiliza Kotlin y Compose. Ahora mostraremos el proceso en el sistema publicado.”

Se conservan las cuatro diapositivas existentes: Saúl presenta 1 y 3; Yubidsa presenta 2 y 4. No agregar una portada que convierta el archivo en cinco diapositivas.

## Demostración del sistema

### Saúl: exploración pública, 1 minuto 30 segundos

Abrir Adoptar como visitante. Filtrar Cochabamba y Tiquipaya; abrir Luna. Explicar una sola vez fotografía, edad, tamaño, ubicación y refugio. Mostrar Refugios y el directorio de Servicios. Aclarar: “Los registros que usamos son ficticios y los puntos del mapa son aproximados para la presentación”. No llamar a los teléfonos de ejemplo.

Transición: “Hasta aquí cualquiera puede consultar sin registrarse. Para solicitar una adopción necesitamos una cuenta. Yubidsa continuará desde el celular”.

### Yubidsa: toda la parte móvil, 2 minutos

Abrir la PWA instalada o la app Android previamente verificada en su teléfono. Entrar como Ana, encontrar Luna y enviar la ficha. Mostrar Mis solicitudes con estado Pendiente e intentar repetir la solicitud sobre la misma mascota. Explicar el aviso de duplicado sin volver a explicar todas las tarjetas del catálogo.

Transición: “La solicitud ya quedó registrada. Saúl mostrará cómo la recibe el refugio”.

### Saúl: evaluación del refugio, 1 minuto 30 segundos

En la sesión de Refugio Colitas del Valle, abrir Solicitudes recibidas. Distinguir a Ana de Bruno. Revisar los datos ficticios de Ana, escribir “Visita coordinada para la demostración” y aprobar únicamente su solicitud. Mostrar que Luna pasa a En proceso.

Yubidsa actualiza la solicitud en su celular y muestra Aprobada. Si la aplicación no actualiza automáticamente esa pantalla, usar su control de actualización; no prometer que toda vista se actualiza en tiempo real.

### Saúl: cierre de la adopción, 45 segundos

Pulsar Registrar adopción concretada y confirmar. Mostrar la salida de Luna del catálogo y el cierre de la solicitud pendiente de Bruno. Yubidsa muestra el estado final en su celular. Explicar que “No se concretó” sirve para una solicitud aprobada que no termina en adopción; no ejecutar esa alternativa después de concretar.

### Saúl: administración, 2 minutos

Entrar con Admin. Mostrar que los contadores representan pendientes, denuncias, publicaciones y adopciones. Abrir Refugio Segunda Huella de Quillacollo, revisar su ficha y verificarlo. Después entrar a Refugios y usar Gestionar en Refugio Colitas del Valle para suspender temporalmente su responsable. Escribir un motivo de ejemplo de al menos diez caracteres. Mostrar que desaparecen el refugio y sus mascotas del listado público. Localizarlo con el filtro de cuenta suspendida y reactivarlo.

No repetir el ciclo de solicitudes desde Admin: la administración supervisa, no decide por el refugio. El servicio pendiente permite repetir el concepto de verificación en un ensayo, pero no hace falta exponerlo otra vez en la defensa.

### Yubidsa: cierre, 30 segundos

“Mostramos la consulta pública, la solicitud desde el celular, la evaluación del refugio y la supervisión administrativa. El sistema reúne esos pasos y conserva el estado de cada solicitud. Gracias, ingeniero. Estamos listos para sus preguntas”.

## Preguntas breves para ensayar

| Pregunta | Respuesta |
|---|---|
| ¿Página o sistema web? | Sistema web: usa autenticación, roles, datos persistentes y procesos de adopción y moderación. |
| ¿Dónde están las contraseñas? | En Firebase Authentication; los documentos de users guardan el perfil y el rol. |
| ¿Por qué Firestore? | Integra autenticación, datos y hosting en el entorno utilizado. El modelo es documental y las relaciones las manejan servicios y reglas. |
| ¿Qué pasa si se suspende una sesión abierta? | La web escucha el perfil y cierra la sesión. Las reglas protegen las escrituras; la versión candidata también cierra las excepciones de favoritos y avisos. |
| ¿Hay verificación real de estos refugios? | No. Son registros ficticios para demostrar el flujo de verificación del sistema. |
| ¿Se probó todo en Android? | No afirmar eso sin ejecutar el APK que se presentará. La PWA y la aplicación Android son clientes diferentes. |
| ¿Cómo evitan dos aprobaciones simultáneas? | En la versión candidata se usa una transacción y el vínculo solicitudAprobadaId, comprobado también por las reglas candidatas. |

## Respaldo y siguiente ensayo

Probar la conexión y el teléfono antes de entrar. Grabar un video completo con voces de ambos durante un ensayo real. Si falla internet, explicar que se mostrará esa grabación; no presentarla como una sesión en vivo. No existe un video final creado por esta revisión.

Para 10 minutos, reducir la exploración pública y no mostrar los contadores. No volver a usar Luna después de concretarla sin restablecer el escenario mediante el mantenimiento de demostración. Para ensayar sin tocarla, utilizar Coco o Sol.

## Recorrido para el manual de usuario en video

El video debe cubrir el sistema completo, aunque la defensa sea más corta. Saúl graba navegación pública, registro e inicio de sesión web, recuperación de contraseña sin enviar a correos ficticios, perfil, refugio, publicación y edición de mascotas, solicitudes recibidas, establecimientos, verificación, moderación, especies y reportes. Yubidsa graba toda la parte móvil: instalación y apertura de PWA, inicio de sesión, catálogo, búsqueda, ficha, solicitud y seguimiento. Añadir favoritos, notificaciones y alertas desde el cliente que realmente los soporte. Mostrar tanto un resultado correcto como una validación. No atribuir funciones web a Android si esa aplicación no las implementa.
