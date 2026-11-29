# Red Huella — Documento de base de datos

- Motor: Google Cloud Firestore, una base de datos NoSQL **documental**.
- Versión del documento: 28 de noviembre de 2026.
- Reemplaza al "Manual de Base de Datos" anterior. Este documento corrige
  su afirmación de que Firestore no puede contar (ver la sección 6).

---

## 1. Firestore como base documental

| Concepto relacional | En Firestore |
|---|---|
| Tabla | Colección |
| Fila | Documento (un objeto JSON con un ID) |
| Columna | Campo. Cada documento puede tener campos distintos |
| Clave foránea | **No existe.** Un documento guarda el ID de otro como texto, y nadie comprueba que ese documento exista |
| JOIN | No existe. Se lee una colección y luego la otra, o se copia el dato necesario (desnormalización) |
| `ON DELETE CASCADE` | No existe. Por eso el sistema nunca borra: usa borrado lógico |
| Restricciones y permisos | Reglas de seguridad (`firestore.rules`), evaluadas en el servidor en cada lectura y escritura |

Las relaciones de este documento son **lógicas**: las mantiene la
aplicación y las comprueban las reglas, no el motor.

---

## 2. Diagrama

![Colecciones y referencias](diagrama-relaciones.svg)

---

## 3. Colecciones y campos

Convenciones de esta sección:

- `?` marca un campo opcional (puede no existir en documentos antiguos).
- Las fechas son `Timestamp` de Firestore (`serverTimestamp()` o `Date`).
- Los ID son cadenas.

### `users` (ID = UID de Firebase Authentication)

| Campo | Tipo | Notas |
|---|---|---|
| `uid` | string | Igual al ID del documento |
| `nombreCompleto`, `email`, `telefono` | string | — |
| `rol` | string | `Adoptante`, `Albergue/Refugio`, `Servicio`, `Admin` o `Superusuario` |
| `estadoCuenta` | string | `Activo` o `Suspendido`. Sin el campo se considera `Activo` |
| `departamentoId`, `municipioId` | string | Referencias a los catálogos (pueden estar vacías en las cuentas creadas desde Android) |
| `fechaRegistro` | Timestamp | — |
| `fotoPerfilUrl?` | string | — |
| `motivoSuspension?`, `fechaSuspension?`, `fechaReactivacion?` | string, Timestamp | Historial de la última suspensión |

No hay contraseñas: las administra Firebase Authentication.

### `albergues`

| Campo | Tipo | Notas |
|---|---|---|
| `userId` | string | → `users` (responsable) |
| `nombreRefugio`, `descripcion`, `direccion`, `telefonoContacto`, `horariosAtencion` | string | — |
| `departamentoId`, `municipioId` | string | → catálogos |
| `latitud`, `longitud` | number | Mapa |
| `logoUrl?` | string | Cloudinary o enlace |
| `estadoVerificacion` | string | `Pendiente_Verificacion`, `Verificado` o `Rechazado` |
| `motivoRechazo` | string | Obligatorio al rechazar o al retirar la verificación |
| `activo?` | boolean | Copia del estado de la cuenta responsable. `false` = suspendida |
| `motivoSuspension?`, `fechaSuspension?` | string, Timestamp | — |
| `fechaSolicitud` | Timestamp | — |

### `servicios` (veterinarias, tiendas y peluquerías)

Igual patrón que `albergues`. Además: `categoria`, `nombreComercio`,
`serviciosOfrecidos` (array de string), `horarioAtencion`, `telefono`,
`telefonoEmergencias?` y `fotoUrl?`.

### `mascotas`

| Campo | Tipo | Notas |
|---|---|---|
| `albergueId` | string | → `albergues` |
| `nombre`, `descripcion`, `raza` | string | — |
| `especieId` | string | → `especies` |
| `edadAproximada` | number | Años |
| `edadCategoria` | string | Calculada: Cachorro, Joven, Adulto o Senior |
| `tamano`, `sexo` | string | — |
| `fotosUrls` | array de string | — |
| `departamentoId`, `municipioId` | string | **Copia** de los del refugio |
| `estadoAdopcion` | string | `Disponible`, `En proceso`, `Adoptada` o `No disponible` |
| `solicitudAprobadaId?` | string | ID de la solicitud aprobada o concretada; vacío si no hay. Lo escribe la misma transacción que cambia la solicitud |
| `activo` | boolean | `false` = publicación retirada (baja lógica) |
| `fechaRegistro` | Timestamp | — |

### `solicitudes_adopcion`

| Campo | Tipo | Notas |
|---|---|---|
| `adoptanteUserId` | string | → `users` |
| `mascotaId` | string | → `mascotas` |
| `albergueId` | string | → `albergues` (copia: tiene que ser el de la mascota, y las reglas lo verifican) |
| `datosSolicitante` | map | Nombre, teléfono, correo, vivienda, espacio, otras mascotas, personas, experiencia y motivación |
| `estado` | string | `Pendiente`, `Aprobada`, `Rechazada`, `Cancelada` o `Concretada` |
| `observacionesAlbergue` | string | Respuesta o motivo |
| `fechaSolicitud` | Timestamp | — |
| `fechaRespuesta?`, `fechaAdopcion?` | Timestamp | — |

### Otras colecciones

| Colección | Campos principales |
|---|---|
| `favoritos` | `userId`, `mascotaId`, `fechaAgregado` |
| `notificaciones` | `userId`, `titulo`, `mensaje`, `tipo` (Solicitud, Adopcion, Verificacion o Moderacion), `leido`, `fechaCreacion` |
| `denuncias` | `denuncianteUserId`, `tipoContenido` (Mascota, Albergue, Servicio o Alerta), `contenidoReferenciaId`, `contenidoUserId`, `contenidoTitulo`, `motivo`, `observaciones`, `estadoDenuncia` (Pendiente, Desestimada o Resuelta), `resolucion`, `fechaDenuncia` |
| `alertas_perdidas` | `userId`, `tipoAlerta` (Perdida o Encontrada), `nombreMascota`, `especieId`, `descripcion`, `departamentoId`, `municipioId`, `zonaExtravio`, `fechaSuceso`, `telefonoContacto`, `fotoUrl`, `estadoAlerta` (Activa o Resuelta), `activo?`, `fechaPublicacion` |
| `especies` | `nombre`, `activo` |
| `departamentos` | `nombre` (ID legible: `cochabamba`) |
| `municipios` | `nombre`, `departamentoId`, `activo` |

---

## 4. Desnormalización deliberada

| Dato copiado | Dónde | Por qué |
|---|---|---|
| `departamentoId`, `municipioId` del refugio | `mascotas` | Filtrar el catálogo por zona sin leer los refugios |
| `albergueId` de la mascota | `solicitudes_adopcion` | Que el refugio liste sus solicitudes con una sola consulta, y que las reglas comprueben la propiedad |
| Estado de la cuenta (`activo`) | `albergues`, `servicios`, `alertas_perdidas` | El visitante no puede leer `users`. Sin esta copia, ninguna consulta pública sabría si el responsable está suspendido |
| `datosSolicitante` | `solicitudes_adopcion` | La solicitud conserva lo que la persona declaró en ese momento, aunque después edite su perfil |

**Riesgo de una copia:** que quede desactualizada. Por eso `activo` lo
escribe un solo servicio (`moderacionService`), en el mismo lote atómico
que cambia la cuenta.

---

## 5. Roles, reglas, estados y borrado lógico

### Visibilidad pública

| Registro | Visible en público si… |
|---|---|
| Refugio o establecimiento | `estadoVerificacion == "Verificado"` y `activo != false` |
| Mascota | `activo != false`, `estadoAdopcion` es Disponible o En proceso, y su refugio es visible |
| Alerta | `estadoAlerta == "Activa"` y `activo != false` |

### Ciclo de una solicitud (lo exigen las reglas)

```
Pendiente ──(refugio aprueba; la mascota debe estar Disponible)──► Aprobada ──(refugio concreta)──► Concretada
    │                                                               │
    ├──(refugio rechaza, con motivo)──► Rechazada ◄─(no se concretó)─┘
    └──(adoptante cancela)──► Cancelada
```

Cada paso se guarda en una **transacción** de Firestore: la solicitud, la
mascota y las demás solicitudes afectadas cambian juntas o no cambia
ninguna. Las reglas comparan el estado final de ambos documentos
(`getAfter`).

Efectos sobre la mascota:

- **Aprobar** → la mascota pasa a En proceso.
- **No se concretó** → la mascota vuelve a Disponible.
- **Concretar** → la mascota pasa a Adoptada, y las demás solicitudes
  pendientes sobre ella se cierran con un aviso.

### Quién puede qué (resumen de `firestore.rules`)

| Colección | Leer | Crear | Modificar |
|---|---|---|---|
| `users` | El dueño o la administración | El dueño, solo con un rol común | El dueño, solo sus datos de contacto. El Admin, la suspensión de cuentas comunes. El Superusuario, los roles |
| `albergues` / `servicios` | Público | Su rol, en estado Pendiente | El dueño sin tocar campos administrativos. La administración |
| `mascotas` | Público | Refugio verificado y activo, en sus propios registros | El refugio dueño o la administración |
| `solicitudes_adopcion` | El adoptante, el refugio destinatario y la administración | Adoptante activo, sobre una mascota Disponible | Adoptante (cancelar) y refugio (transiciones válidas) |
| `favoritos` / `notificaciones` | El dueño (y la administración en notificaciones) | Cuenta activa | Notificaciones: solo `leido` |
| `denuncias` | La administración y el denunciante | Cuenta activa | La administración, solo la resolución |

En todas las escrituras protegidas, una **cuenta suspendida** queda
rechazada.

### Borrado lógico (RNF-08)

`delete` está prohibido en usuarios, mascotas, solicitudes, alertas,
notificaciones, denuncias y especies. Se usan `activo: false`, un cambio de
estado o una suspensión. Los refugios y servicios solo los podría borrar el
Superusuario, y la aplicación no lo hace.

---

## 6. Consultas: decisiones y la verdad sobre los conteos

- **Un solo `where()` por consulta, y el resto en memoria.** Combinar
  filtros obliga a crear índices compuestos. Con el volumen actual, filtrar
  en el navegador es más simple y no requiere desplegar índices.
- **Las listas privadas filtran por el dueño** (por ejemplo,
  `where("albergueId", "==", miAlbergue)`), porque las reglas rechazan una
  consulta que podría devolver documentos ajenos.
- **Conteos.** Firestore **sí ofrece consultas de agregación**: `count()`,
  `sum()` y `average()`, con `getCountFromServer` y `getAggregateFromServer`
  en el SDK web. El documento anterior decía lo contrario, y era un error.
  Red Huella cuenta en memoria porque el panel ya necesita leer los datos
  para otros indicadores y el volumen es pequeño. Si el volumen creciera,
  lo correcto sería usar `count()` en el servidor.

---

## 7. Ejemplos anónimos

> Todos los ejemplos son **ficticios**, tomados de los datos de prueba de
> `pruebas/sembrar-emulador.mjs`. Ningún dato corresponde a una persona ni
> a una organización real.

**Refugio** (`albergues/alb-patitas`):

```json
{
  "userId": "uid-ficticio-refugio",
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

**Solicitud** (`solicitudes_adopcion/sol-bruno-toby`):

```json
{
  "adoptanteUserId": "uid-ficticio-adoptante",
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

**Cuenta suspendida** (`users/uid-ficticio-refugio3`, campos relevantes):

```json
{
  "rol": "Albergue/Refugio",
  "estadoCuenta": "Suspendido",
  "motivoSuspension": "Prueba: denuncia verificada sobre datos falsos.",
  "fechaSuspension": "2026-11-28T23:50:00Z"
}
```
