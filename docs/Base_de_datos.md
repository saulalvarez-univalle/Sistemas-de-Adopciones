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
| `fechaSolicitud` | fecha | Cuándo pidió la verificación |

### 3.3 `servicios` — establecimientos

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | texto | **FK** a `users`: la cuenta responsable |
| `categoria` | texto | Tipo de establecimiento; **FK por nombre** a `categorias_servicio` |
| `nombreComercio`, `descripcion`, `direccion` | texto | Datos públicos |
| `serviciosOfrecidos` | lista de texto | Por ejemplo: Consulta general, Vacunas |
| `horarioAtencion`, `telefono`, `telefonoEmergencias?` | texto | Contacto |
| `departamentoId`, `municipioId` | texto | **FK** a los catálogos territoriales |
| `latitud`, `longitud` | número | Ubicación en el mapa |
| `fotoUrl?` | texto | Foto del local |
| `estadoVerificacion`, `motivoRechazo`, `activo`, `fechaSolicitud` | — | Igual que en `albergues` |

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
| `fechaPublicacion` | fecha | Publicación |
| `fechaConfirmacion?` | fecha | Última vez que el autor confirmó que sigue buscando |
| `fechaRecordatorio?` | fecha | Último recordatorio mensual enviado al autor |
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
| `categorias_servicio` | `nombre`, `activo` | Tipos de establecimiento que agrega la administración (por ejemplo, Hotel para mascotas). Veterinaria, Tienda de mascotas y Peluquería existen por defecto |

Los datos iniciales de los catálogos están en `datos-semilla/`.

---

## 4. Relaciones

| Relación | Cardinalidad | Campo | Cómo se mantiene |
|---|---|---|---|
| Departamento → municipios | 1 a N | `municipios.departamentoId` | Catálogo fijo |
| Usuario → refugios | 1 a N (en la práctica, 1) | `albergues.userId` | Las reglas exigen que `userId` sea quien crea |
| Usuario → establecimientos | 1 a N (en la práctica, 1) | `servicios.userId` | Igual que refugios |
| Tipo de servicio → establecimientos | 1 a N | `servicios.categoria` | La aplicación ofrece solo tipos activos |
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

El riesgo de copiar un dato es que quede desactualizado. Por eso `activo`
lo escribe un solo servicio (`moderacionService`), en el mismo lote que
suspende o reactiva la cuenta.

---

## 6. Estados y visibilidad

| Registro | Se ve en público si… |
|---|---|
| Refugio o establecimiento | `estadoVerificacion` es `Verificado` y `activo` no es `false` |
| Mascota | `activo` no es `false`, está Disponible o En proceso, y su refugio es visible |
| Alerta | `estadoAlerta` es `Activa` y `activo` no es `false` |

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

Cada paso cambia la solicitud y la mascota en una **transacción**: o
cambian las dos o no cambia ninguna.

### Ciclo de una alerta

- Se publica como `Activa` y avisa a los usuarios con sesión abierta.
- Pasado un mes, el sistema pregunta al autor si la mascota ya apareció.
  Si responde que todavía busca, se guarda `fechaConfirmacion` y el plazo
  empieza de nuevo.
- El autor la cierra (`Resuelta`) cuando se resuelve el caso.

---

## 7. Permisos (resumen de `firestore.rules`)

| Colección | Leer | Crear | Modificar |
|---|---|---|---|
| `users` | El dueño o la administración | El dueño, solo con un rol común | El dueño, sus datos de contacto; el Admin, la suspensión; el Superusuario, los roles |
| `albergues`, `servicios` | Público | Su rol, en estado Pendiente | El dueño, sin campos administrativos; la administración |
| `mascotas` | Público | Refugio verificado y activo, en su refugio | El refugio dueño o la administración |
| `solicitudes_adopcion` | El adoptante, el refugio destinatario y la administración | Adoptante activo, sobre una mascota Disponible | Adoptante (cancelar) y refugio (transiciones válidas) |
| `alertas_perdidas` | Público | Cuenta activa, como autor | El autor (cerrar o confirmar) y la administración |
| `notificaciones` | El destinatario y la administración | Cuenta activa | El destinatario, solo `leido` |
| `favoritos` | El dueño | Cuenta activa | No se modifica; el dueño lo quita |
| `denuncias` | El denunciante y la administración | Cuenta activa | La administración, la resolución |
| Catálogos | Público | La administración | La administración |

Ninguna escritura protegida se acepta desde una cuenta suspendida.

### Borrado lógico

Las reglas no permiten borrar documentos de `users`, `mascotas`,
`solicitudes_adopcion`, `alertas_perdidas`, `notificaciones`, `denuncias`,
`especies` ni `categorias_servicio`: se usa `activo: false` o un cambio de
estado. Así se conserva el historial y ninguna referencia queda apuntando a
un documento que ya no existe. Refugios y establecimientos solo los podría
borrar el Superusuario, y la aplicación no ofrece esa opción. Lo único que
se borra es un favorito, cuando su dueño lo quita de la lista.

---

## 8. Consultas

- **Un solo filtro `where` por consulta** y el resto en el navegador. Así
  no hacen falta índices compuestos; con el volumen actual es suficiente.
- Las **listas privadas** se consultan filtrando por su dueño (por ejemplo,
  `where("albergueId", "==", idDelRefugio)`), porque las reglas rechazan
  una consulta que podría devolver documentos ajenos.
- Los **conteos** del panel y de los reportes se hacen en memoria.
  Firestore tiene consultas de agregación (`count()`, `sum()`,
  `average()`); convendría usarlas si el volumen creciera.

---

## 9. Ejemplos de documentos

Los ejemplos son ficticios, tomados de los datos de prueba de
`pruebas/sembrar-emulador.mjs`.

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

**`alertas_perdidas/{id}`**

```json
{
  "userId": "uid-del-adoptante",
  "tipoAlerta": "Perdida",
  "nombreMascota": "Rocky",
  "zonaExtravio": "Plaza 14 de Septiembre",
  "fechaSuceso": "2026-11-30",
  "estadoAlerta": "Activa",
  "fechaPublicacion": "2026-11-30T14:05:00Z",
  "fechaConfirmacion": "2026-12-30T09:12:00Z"
}
```
