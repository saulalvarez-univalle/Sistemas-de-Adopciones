# Red Huella - Documento de base de datos

## Modelo y relaciones

El sistema utiliza Cloud Firestore como base documental. Una colección reúne documentos con campos y un identificador. La aplicación guarda referencias como cadenas. No son claves foráneas SQL: las reglas y los servicios comprueban relaciones en operaciones concretas.

![Relaciones principales](diagrama-relaciones.svg)

El diagrama muestra las referencias principales. La versión candidata agrega además el enlace inverso mascotas.solicitudAprobadaId hacia solicitudes_adopcion para identificar la solicitud ganadora.

## Colecciones y campos utilizados

### users

El ID del documento es el UID de Authentication. Campos: uid, nombreCompleto, email, telefono, rol, estadoCuenta, departamentoId, municipioId y fechaRegistro. fotoPerfilUrl es opcional. Los campos de moderación son motivoSuspension, fechaSuspension y fechaReactivacion. Las fechas son Timestamp. No contiene contraseñas.

### albergues

userId referencia al responsable en users. nombreRefugio, descripcion, direccion, telefonoContacto y horariosAtencion son textos. departamentoId y municipioId referencian catálogos; latitud y longitud son números. logoUrl contiene una URL. estadoVerificacion puede ser Pendiente_Verificacion, Verificado o Rechazado. activo es booleano. También se guardan fechaSolicitud, motivoRechazo y los últimos datos de suspensión.

### servicios

userId, nombreComercio, categoria, descripcion, serviciosOfrecidos, horarioAtencion, telefono, telefonoEmergencias, departamentoId, municipioId, direccion, latitud, longitud y fotoUrl. serviciosOfrecidos es un array de textos, no una cadena. Comparte con albergues los campos de verificación, actividad, fechas y motivos. Las categorías son Veterinaria, Tienda de mascotas y Peluquería canina y felina.

### mascotas

albergueId referencia al refugio; especieId referencia al catálogo de especies. Campos: nombre, descripcion, raza, edadAproximada (años, número), edadCategoria, tamano, sexo, fotosUrls (array de URL), departamentoId, municipioId, estadoAdopcion, activo y fechaRegistro. Los estados son Disponible, En proceso, Adoptada y No disponible. edadCategoria se calcula a partir de la edad. En la versión candidata solicitudAprobadaId identifica la solicitud aprobada o concretada; queda vacío cuando se libera la reserva.

### solicitudes_adopcion

adoptanteUserId, mascotaId y albergueId son referencias. datosSolicitante es un mapa con nombre, correo, teléfono, ubicación y respuestas sobre vivienda, cuidados y motivación. Se conserva la información declarada al solicitar aunque después cambie el perfil. estado es Pendiente, Aprobada, Rechazada, Cancelada o Concretada. Se guardan observacionesAlbergue, fechaSolicitud y, cuando corresponde, fechaRespuesta y fechaAdopcion.

### Otras colecciones

| Colección | Campos principales |
|---|---|
| favoritos | userId, mascotaId, fechaAgregado |
| notificaciones | userId, titulo, mensaje, tipo, leido, fechaCreacion |
| denuncias | denuncianteUserId, tipoContenido, contenidoReferenciaId, contenidoUserId, contenidoTitulo, motivo, observaciones, estadoDenuncia, resolucion, fechaDenuncia y fechaResolucion opcional |
| alertas_perdidas | userId, tipoAlerta, nombreMascota, especieId, descripcion, departamentoId, municipioId, zonaExtravio, fechaSuceso, telefonoContacto, fotoUrl, estadoAlerta, activo y fechaPublicacion |
| especies | nombre y activo |
| departamentos | nombre |
| municipios | nombre, departamentoId y activo |

fechaSuceso de una alerta es una cadena de fecha YYYY-MM-DD, procedente del formulario. No debe confundirse con fechaPublicacion, que es Timestamp. Los documentos sembrados incluyen esDemostracion y loteDemo, únicamente para identificar el conjunto ficticio.

## Desnormalización

La mascota copia departamentoId y municipioId para filtrar. La solicitud copia albergueId para consultar por refugio. activo en las organizaciones copia el estado del responsable para que el listado público no necesite leer perfiles privados. moderacionService modifica cuenta y publicaciones relacionadas en un mismo lote.

El vínculo solicitudAprobadaId permite que las reglas candidatas validen la decisión y la mascota como una unidad. Una transacción reintenta si otra sesión modifica un documento leído antes de confirmar.

## Estados y responsabilidades

| Estado inicial | Acción | Responsable | Estado final y efecto |
|---|---|---|---|
| Pendiente | Aprobar | Refugio propietario | Aprobada; mascota En proceso |
| Pendiente | Rechazar | Refugio propietario | Rechazada, con motivo |
| Pendiente | Cancelar | Adoptante propietario | Cancelada |
| Aprobada | Concretar | Refugio propietario | Concretada; mascota Adoptada; cierre de otras pendientes |
| Aprobada | No se concretó | Refugio propietario | Rechazada; mascota Disponible; reserva vacía |

La administración supervisa las solicitudes y modera cuentas. La interfaz habitual usa baja lógica. La sustitución de la semilla de demostración se realizó como mantenimiento excepcional con respaldo, no como una función de borrado ofrecida a los usuarios.

## Permisos y visibilidad

Los perfiles son privados para su dueño y la administración. Solicitudes: adoptante, refugio destinatario y administración. Favoritos son personales; avisos los consulta el destinatario y la administración. Denuncias las consulta el denunciante y la administración.

Refugios, servicios y mascotas son de lectura pública a nivel de reglas. La interfaz muestra organizaciones verificadas y activas; mascotas activas de refugios visibles que estén Disponibles o En proceso; y alertas Activas con activo distinto de false. Una ficha oculta no equivale a que su documento sea secreto por API.

## Consultas e índices

El sistema suele filtrar y contar en memoria por su volumen pequeño. Algunas consultas usan varios where de igualdad. No toda consulta con dos filtros necesita un índice compuesto: Firestore puede combinar índices de igualdad. El índice necesario depende de filtros y ordenación. Firestore también ofrece agregaciones count, sum y average; no debe afirmarse que no puede contar.

## Conjunto de demostración publicado

| Colección | Documentos |
|---|---:|
| users | 32 |
| albergues | 12 |
| servicios | 12 |
| mascotas | 30 |
| solicitudes_adopcion | 8 |
| favoritos | 6 |
| notificaciones | 8 |
| alertas_perdidas | 6 |
| denuncias | 1 |
| departamentos | 9 |
| municipios | 56 |
| especies | 9, de las que 8 están activas |

Hay 189 documentos y 32 cuentas de Authentication. Los números cambian al usar el sistema. Inicialmente se muestran 10 refugios, 10 establecimientos, 23 mascotas y 5 alertas activas. Las entidades y personas son ficticias; los puntos del mapa son aproximaciones municipales y los teléfonos de ejemplo son aleatorios y no se verificó su titularidad; no deben contactarse.

## Fuentes técnicas

https://firebase.google.com/docs/firestore/manage-data/transactions

https://firebase.google.com/docs/firestore/query-data/index-overview
