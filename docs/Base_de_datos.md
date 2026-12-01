# Red Huella — Documento de base de datos

- Proyecto de Sistemas I, Universidad Privada del Valle.
- Equipo: Saúl Álvarez Alanes y Yubidsa Gabriela Bueno Cocarico.
- Motor: Google Cloud Firestore (proyecto `sistema-de-adopciones-e8cf4`).
- Fecha: diciembre de 2026.

---

## 1. Tipo de base de datos

Firestore es una base de datos **NoSQL documental**. No tiene tablas con
columnas fijas: guarda **documentos** (objetos con campos) dentro de
**colecciones**.

| En una base relacional | En Firestore |
|---|---|
| Tabla | Colección |
| Fila | Documento, identificado por un ID |
| Columna | Campo del documento |
| Clave primaria | ID del documento |
| Clave foránea | Campo que guarda el ID de otro documento. Firestore **no comprueba** que ese documento exista |
| JOIN | No existe: se lee una colección y después la otra, o se copia el dato necesario |
| Restricciones y permisos | Reglas de seguridad (`firestore.rules`), que se evalúan en el servidor en cada lectura y escritura |

Por eso las relaciones de este documento son **lógicas**: las mantiene la
aplicación (capa `src/services/`) y las reglas de seguridad validan las más
importantes, por ejemplo que una solicitud indique el refugio de la mascota.

El sistema usa **13 colecciones**: 9 de operación y 4 catálogos.

---

## 2. Diagrama

![Colecciones de Firestore y sus relaciones](diagrama-base-de-datos.svg)

---

## 3. Colecciones y campos

Convenciones:

- **PK**: ID del documento. **FK**: guarda el ID de otro documento.
- Las fechas son `Timestamp` de Firestore, salvo que se indique otra cosa.
- `?` marca un campo opcional (puede faltar en documentos antiguos o solo
  aparece después de cierta acción).

### 3.1 `users` — cuentas

El ID del documento es el UID que asigna Firebase Authentication. Las
contraseñas no se guardan aquí: las administra Authentication.

| Campo | Tipo | Descripción |
|---|---|---|
| `uid` | texto | **PK.** Igual al ID del documento |
| `nombreCompleto`, `email`, `telefono` | texto | Datos de contacto |
| `rol` | texto | `Adoptante`, `Albergue/Refugio`, `Servicio`, `Admin` o `Superusuario` |
| `estadoCuenta` | texto | `Activo` o `Suspendido` |
| `departamentoId`, `municipioId` | texto | **FK** a `departamentos` y `municipios` |
| `fotoPerfilUrl?` | texto | Enlace a la foto de perfil |
| `fechaRegistro` | fecha | Alta de la cuenta |
| `motivoSuspension?`, `fechaSuspension?`, `fechaReactivacion?` | texto, fecha | Última suspensión o reactivación |
| `ultimaAlertaVista?` | fecha | Última visita al muro de alertas; las publicadas después cuentan como nuevas |

### 3.2 `albergues` — refugios

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users`: la cuenta responsable |
| `nombreRefugio`, `descripcion`, `direccion` | texto | Datos públicos |
| `telefonoContacto`, `horariosAtencion` | texto | Contacto |
| `departamentoId`, `municipioId` | texto | **FK** a los catálogos territoriales |
| `latitud`, `longitud` | número | Ubicación marcada en el mapa. No se muestran al usuario como texto |
| `logoUrl?` | texto | Logo o foto |
| `estadoVerificacion` | texto | `Pendiente_Verificacion`, `Verificado` o `Rechazado` |
| `motivoRechazo` | texto | Obligatorio al rechazar o retirar la verificación |
| `activo` | booleano | Copia del estado de la cuenta responsable (`false` si está suspendida) |
| `motivoSuspension?`, `fechaSuspension?` | texto, fecha | Copia del motivo y la fecha de la suspensión de la cuenta |
| `fechaSolicitud` | fecha | Cuándo pidió la verificación |

### 3.3 `servicios` — establecimientos

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users`: la cuenta responsable |
| `categoria` | texto | Nombre del tipo de establecimiento: uno de los tres tipos por defecto o uno agregado en `categorias_servicio` |
| `nombreComercio`, `descripcion`, `direccion` | texto | Datos públicos |
| `serviciosOfrecidos` | lista de texto | Por ejemplo: Consulta general, Vacunas |
| `horarioAtencion`, `telefono`, `telefonoEmergencias?` | texto | Contacto |
| `departamentoId`, `municipioId` | texto | **FK** a los catálogos territoriales |
| `latitud`, `longitud` | número | Ubicación en el mapa |
| `fotoUrl?` | texto | Foto del local |
| `estadoVerificacion`, `motivoRechazo`, `activo`, `motivoSuspension?`, `fechaSuspension?`, `fechaSolicitud` | — | Igual que en `albergues` |

### 3.4 `mascotas`

| Campo | Tipo | Descripción |
|---|---|---|
| `albergueId` | texto | **FK** a `albergues`: el refugio que la publica |
| `especieId` | texto | **FK** a `especies` |
| `nombre`, `raza`, `descripcion` | texto | Datos de la ficha |
| `edadAproximada` | número | En años |
| `edadCategoria` | texto | Calculada: Cachorro, Joven, Adulto o Senior |
| `tamano`, `sexo` | texto | Para los filtros del catálogo |
| `fotosUrls` | lista de texto | Hasta 5 fotos |
| `departamentoId`, `municipioId` | texto | **Copia** de los del refugio |
| `estadoAdopcion` | texto | `Disponible`, `En proceso`, `Adoptada` o `No disponible` |
| `solicitudAprobadaId?` | texto | **FK** a la solicitud aprobada o concretada; vacío si no hay |
| `activo` | booleano | `false` = publicación retirada |
| `fechaRegistro` | fecha | Alta de la publicación |

### 3.5 `solicitudes_adopcion`

| Campo | Tipo | Descripción |
|---|---|---|
| `adoptanteUserId` | texto | **FK** a `users`: quien solicita |
| `mascotaId` | texto | **FK** a `mascotas` |
| `albergueId` | texto | **FK** a `albergues`. Copia del refugio de la mascota; las reglas comprueban que coincida |
| `datosSolicitante` | mapa | Ficha de evaluación: nombre, teléfono, correo, departamento, municipio, tipo de vivienda, espacio exterior, otras mascotas, personas en casa, experiencia y motivación |
| `estado` | texto | `Pendiente`, `Aprobada`, `Rechazada`, `Cancelada` o `Concretada` |
| `observacionesAlbergue` | texto | Respuesta o motivo del refugio |
| `fechaSolicitud` | fecha | Envío |
| `fechaRespuesta?`, `fechaAdopcion?` | fecha | Respuesta del refugio y entrega de la mascota |

### 3.6 `alertas_perdidas` — mascotas perdidas y encontradas

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users`: autor de la alerta |
| `tipoAlerta` | texto | `Perdida` o `Encontrada` |
| `nombreMascota`, `descripcion` | texto | Datos de la mascota |
| `especieId` | texto | **FK** a `especies` |
| `departamentoId`, `municipioId` | texto | **FK** a los catálogos territoriales |
| `zonaExtravio` | texto | Zona o referencia del lugar |
| `fechaSuceso` | texto | Fecha en formato AAAA-MM-DD |
| `telefonoContacto`, `fotoUrl` | texto | Contacto y foto |
| `estadoAlerta` | texto | `Activa` o `Resuelta` |
| `activo?` | booleano | Copia del estado de la cuenta del autor |
| `motivoSuspension?`, `fechaSuspension?` | texto, fecha | Copia de la suspensión de la cuenta del autor |
| `fechaPublicacion` | fecha | Publicación |
| `fechaConfirmacion?` | fecha | Última vez que el autor confirmó que sigue buscando |
| `fechaRecordatorio?` | fecha | Último aviso de seguimiento enviado al autor |
| `fechaResolucion?` | fecha | Cierre de la alerta |

### 3.7 `notificaciones`

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users`: destinatario |
| `tipo` | texto | `Solicitud`, `Adopcion`, `Verificacion`, `Moderacion` o `Alerta` |
| `titulo`, `mensaje` | texto | Contenido del aviso |
| `enlace?` | texto | Ruta interna que se abre al tocar el aviso |
| `leido` | booleano | Si el destinatario ya lo vio |
| `fechaCreacion` | fecha | Envío |

### 3.8 `favoritos`

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users` |
| `mascotaId` | texto | **FK** a `mascotas` |
| `fechaAgregado` | fecha | Cuándo se guardó |

### 3.9 `denuncias`

| Campo | Tipo | Descripción |
|---|---|---|
| `denuncianteUserId` | texto | **FK** a `users`: quien denuncia |
| `tipoContenido` | texto | `Mascota`, `Albergue`, `Servicio` o `Alerta` |
| `contenidoReferenciaId` | texto | **FK** al documento denunciado, en la colección que indica `tipoContenido` |
| `contenidoUserId` | texto | **FK** a `users`: responsable del contenido |
| `contenidoTitulo` | texto | Nombre del contenido al momento de denunciar |
| `motivo` | texto | Información falsa, refugio inexistente, maltrato, contenido inapropiado, posible estafa u otro |
| `observaciones` | texto | Detalle de quien denuncia |
| `estadoDenuncia` | texto | `Pendiente`, `Desestimada` o `Resuelta` |
| `resolucion` | texto | Decisión de la administración |
| `fechaDenuncia` | fecha | Envío |

### 3.10 Catálogos

| Colección | Campos | Descripción |
|---|---|---|
| `departamentos` | `nombre` | Los nueve departamentos. ID legible, por ejemplo `cochabamba` |
| `municipios` | `nombre`, `departamentoId` (**FK**), `activo` | Municipios de cada departamento |
| `especies` | `nombre`, `activo` | Perro, Gato, Conejo, etc. La administración agrega o desactiva |
| `categorias_servicio` | `nombre`, `activo` | Tipos de establecimiento que agrega la administración (por ejemplo, Hotel para mascotas). Veterinaria, Tienda de mascotas y Peluquería canina y felina vienen definidos en el código; un documento con su nombre y `activo: false` los oculta |

Los datos iniciales de departamentos, municipios y especies están en
`datos-semilla/`.

---

## 4. Relaciones

| Relación | Cardinalidad | Campo | Cómo se mantiene |
|---|---|---|---|
| Departamento → municipios | 1 a N | `municipios.departamentoId` | Catálogo fijo |
| Usuario → refugios | 1 a N (en la práctica, 1) | `albergues.userId` | Las reglas exigen que `userId` sea quien crea |
| Usuario → establecimientos | 1 a N (en la práctica, 1) | `servicios.userId` | Igual que refugios |
| Tipo de servicio → establecimientos | 1 a N | `servicios.categoria` (por nombre) | La aplicación ofrece solo tipos activos; los tres tipos por defecto no tienen documento |
| Refugio → mascotas | 1 a N | `mascotas.albergueId` | Las reglas solo dejan publicar en el refugio propio y verificado |
| Especie → mascotas | 1 a N | `mascotas.especieId` | Lista desplegable de especies activas |
| Usuario → solicitudes | 1 a N | `solicitudes_adopcion.adoptanteUserId` | Las reglas exigen que sea quien solicita |
| Mascota → solicitudes | 1 a N | `solicitudes_adopcion.mascotaId` | Solo se solicita una mascota Disponible |
| Refugio → solicitudes | 1 a N | `solicitudes_adopcion.albergueId` | Copia; las reglas comprueban que sea el refugio de la mascota |
| Mascota → solicitud aprobada | 1 a 0..1 | `mascotas.solicitudAprobadaId` | Se escribe en la misma transacción que aprueba la solicitud |
| Usuario → favoritos ← Mascota | N a N | `favoritos.userId`, `favoritos.mascotaId` | `favoritos` es la colección intermedia |
| Usuario → alertas | 1 a N | `alertas_perdidas.userId` | Las reglas exigen que sea el autor |
| Especie → alertas | 1 a N | `alertas_perdidas.especieId` | Lista de especies activas |
| Usuario → notificaciones | 1 a N | `notificaciones.userId` | Cada usuario lee solo las suyas |
| Usuario → denuncias | 1 a N | `denuncias.denuncianteUserId` | Las reglas exigen que sea quien denuncia |

Además, `users`, `albergues`, `servicios`, `mascotas` y `alertas_perdidas`
guardan `departamentoId` y `municipioId`, que apuntan a los catálogos
territoriales.

---

## 5. Datos copiados a propósito (desnormalización)

| Dato | Copiado en | Por qué |
|---|---|---|
| Departamento y municipio del refugio | `mascotas` | Filtrar el catálogo por zona sin leer los refugios |
| Refugio de la mascota | `solicitudes_adopcion.albergueId` | Que el refugio liste sus solicitudes con una sola consulta y que las reglas comprueben que le pertenecen |
| Estado de la cuenta (`activo`) | `albergues`, `servicios`, `alertas_perdidas` | El visitante no puede leer `users`; sin esta copia no se sabría si el responsable está suspendido |
| Ficha del solicitante | `solicitudes_adopcion.datosSolicitante` | La solicitud conserva lo que la persona declaró, aunque después edite su perfil |

El riesgo de copiar un dato es que quede desactualizado. Los refugios y
establecimientos se crean con `activo: true`, y al suspender o reactivar una
cuenta `moderacionService` actualiza el perfil y sus registros públicos en
un mismo lote atómico. La baja de una mascota es otra operación: la hace su
refugio o la administración.

---

## 6. Estados y visibilidad

| Registro | Aparece en los listados públicos si… |
|---|---|
| Refugio o establecimiento | `estadoVerificacion` es `Verificado` y `activo` no es `false` |
| Mascota | `activo` no es `false`, está Disponible o En proceso, y su refugio es visible |
| Alerta | `estadoAlerta` es `Activa` y `activo` no es `false` |

La ficha de una mascota abierta por su enlace también se muestra si está
Adoptada o No disponible, siempre que no esté dada de baja y su refugio sea
visible.

### Ciclo de una solicitud

```
Pendiente ──(el refugio aprueba)──► Aprobada ──(el refugio concreta)──► Concretada
    │                                   │
    ├──(el refugio rechaza)──► Rechazada ◄──(la adopción no se concretó)
    └──(el adoptante cancela)──► Cancelada
```

- **Aprobar**: la mascota pasa a En proceso.
- **No se concretó**: la mascota vuelve a Disponible.
- **Concretar**: la mascota pasa a Adoptada y las demás solicitudes
  pendientes sobre ella se rechazan con un aviso.

Aprobar, concretar o desistir de una solicitud aprobada cambia la solicitud
y la mascota en una **transacción**: o cambian las dos o no cambia ninguna.
Cancelar o rechazar una solicitud pendiente solo cambia la solicitud.

### Ciclo de una alerta

- Se publica como `Activa`. Los usuarios con sesión abierta reciben un
  aviso; los demás la ven en Notificaciones al volver, porque es posterior
  a su `ultimaAlertaVista`.
- Cuando el autor inicia sesión, la aplicación revisa si pasaron 30 días
  desde la publicación o desde la última confirmación. Si es así y no se le
  preguntó en ese plazo, le envía una notificación y guarda
  `fechaRecordatorio`. Si responde que todavía busca, se guarda
  `fechaConfirmacion` y el plazo empieza de nuevo. Si no responde, la
  alerta sigue publicada.
- El autor la cierra (`Resuelta`) cuando se resuelve el caso.

---

## 7. Permisos (resumen de `firestore.rules`)

| Colección | Leer | Crear | Modificar |
|---|---|---|---|
| `users` | El dueño o la administración | El dueño, solo con un rol común | El dueño, sus datos de contacto y `ultimaAlertaVista`; el Admin, la suspensión de cuentas comunes; el Superusuario, roles y suspensiones (no puede suspenderse a sí mismo) |
| `albergues`, `servicios` | Público | Su rol, en estado Pendiente | El dueño, sin campos administrativos (si fue rechazado, al corregirlo vuelve a Pendiente); la administración |
| `mascotas` | Público | Refugio verificado y activo, en su refugio | El refugio dueño (incluida la baja) o la administración |
| `solicitudes_adopcion` | El adoptante, el refugio destinatario y la administración | Adoptante activo, sobre una mascota Disponible | Adoptante (cancelar) y refugio (transiciones válidas) |
| `alertas_perdidas` | Público | Cuenta activa, como autor | El autor (cerrar o confirmar) y la administración |
| `notificaciones` | El destinatario y la administración | Cuenta activa, con `leido: false` y cualquier destinatario | El destinatario, solo `leido` |
| `favoritos` | El dueño | Cuenta activa, a su nombre | No se modifica; el dueño lo quita |
| `denuncias` | El denunciante y la administración | Cuenta activa, a su nombre y en estado Pendiente | La administración, la resolución |
| Catálogos | Público | La administración | La administración |

Ninguna escritura protegida se acepta desde una cuenta suspendida. Que
cualquier cuenta activa pueda crear una notificación para otro usuario es
una consecuencia del plan Spark: lo correcto sería crearlas en el servidor
con Cloud Functions.

### Borrado lógico

Las reglas no permiten borrar documentos de `users`, `mascotas`,
`solicitudes_adopcion`, `alertas_perdidas`, `notificaciones`, `denuncias`,
`especies` ni `categorias_servicio`: se usa `activo: false` o un cambio de
estado, y así se conserva el historial. Las reglas sí permiten que la
administración borre departamentos y municipios, y que el Superusuario
borre refugios y establecimientos, pero la aplicación no ofrece esas
opciones. Lo único que la aplicación borra es un favorito, cuando su dueño
lo quita de la lista.

---

## 8. Consultas

- La mayoría de las consultas usan **un solo filtro `where`** y el resto se
  filtra en el navegador; con el volumen actual es suficiente. Dos
  comprobaciones usan dos condiciones: si el adoptante ya pidió esa
  mascota (`adoptanteUserId` y `mascotaId`) y si el usuario ya denunció ese
  contenido (`denuncianteUserId` y `contenidoReferenciaId`).
  `firestore.indexes.json` declara los índices compuestos que se publican
  con las reglas.
- Las **listas privadas** se consultan filtrando por su dueño (por ejemplo,
  `where("albergueId", "==", idDelRefugio)`), porque las reglas rechazan
  una consulta que podría devolver documentos ajenos.
- Los **conteos** del panel y de los reportes se hacen en memoria.
  Firestore tiene consultas de agregación (`count()`, `sum()`,
  `average()`); convendría usarlas si el volumen creciera.

---

## 9. Ejemplos de documentos

Extractos de los datos de prueba de `pruebas/sembrar-emulador.mjs`. Los
UID son ilustrativos y las fechas se muestran como texto.

**`albergues/alb-patitas`**

```json
{
  "userId": "uid-del-refugio",
  "nombreRefugio": "Refugio Patitas (prueba)",
  "departamentoId": "cochabamba",
  "municipioId": "cochabamba",
  "latitud": -17.3895,
  "longitud": -66.1568,
  "estadoVerificacion": "Verificado",
  "activo": true,
  "motivoRechazo": ""
}
```

**`solicitudes_adopcion/sol-bruno-toby`**

```json
{
  "adoptanteUserId": "uid-del-adoptante",
  "mascotaId": "mas-toby",
  "albergueId": "alb-patitas",
  "estado": "Pendiente",
  "observacionesAlbergue": "",
  "datosSolicitante": {
    "nombreCompleto": "Bruno Prueba Adoptante",
    "tipoVivienda": "Casa",
    "personasEnCasa": 3
  }
}
```

**`alertas_perdidas/ale-perdida`**

```json
{
  "userId": "uid-del-adoptante",
  "tipoAlerta": "Perdida",
  "nombreMascota": "Firulais (prueba)",
  "especieId": "perro",
  "departamentoId": "cochabamba",
  "municipioId": "cochabamba",
  "zonaExtravio": "Zona de prueba",
  "fechaSuceso": "2026-11-20",
  "telefonoContacto": "70000003",
  "estadoAlerta": "Activa",
  "fechaPublicacion": "2026-11-20T15:00:00Z"
}
```
