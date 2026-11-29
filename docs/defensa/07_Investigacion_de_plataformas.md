# Investigación de plataformas de adopción y gestión de refugios

Consulta del 28 de noviembre de 2026. Las secciones separan lo que se
observó en cada página de lo que se recomienda para Red Huella. No se
crearon cuentas ni se describen paneles privados.

## Páginas consultadas

| URL | Resultado de la consulta |
|---|---|
| https://www.petfinder.com/animal-shelters-and-rescues/search/ | **No accesible.** HTTP 403 desde Bolivia, tanto en el navegador como con la herramienta de lectura |
| https://www.adoptapet.com/using-our-site | **No accesible.** HTTP 403: el sitio declara que bloquea el acceso desde este país |
| https://rescuegroups.org/services/services-comparison/ | Leída |
| https://rescuegroups.org/partner-requirements-and-expectations/ | Leída |
| https://support.petrescue.com.au/article/92-updating-the-status-of-a-pet-listing | Leída (reemplazo público de Petfinder y Adopt-a-Pet) |
| https://support.petrescue.com.au/article/50-roles-of-group-admins-and-group-members | Leída (documentación pública de roles) |

Petfinder y Adopt-a-Pet no aparecen en el análisis porque no se pudo
verificar su contenido. No se completaron datos de memoria.

---

## Patrones observados y su adaptación

### 1. Requisitos para que una organización publique (RescueGroups, *Partner requirements*)

**Observado:**

- Exige operar sin fines de lucro, no promover la cría ni la venta, y
  tener reglas de esterilización.
- Pide documentos: una carta de referencia de un veterinario y un
  contrato de adopción.
- Pide un contacto público y otro privado, y un contacto secundario.
- Espera que la información de cada animal se mantenga al día, que se
  marque enseguida a los adoptados o no disponibles, y que se respondan
  las consultas.
- Si hay una queja, se investiga, y la cuenta se cierra cuando se
  incumplen los requisitos.
- Cada voluntario usa su propia cuenta; no se comparten contraseñas.

**Problema en Red Huella:** la verificación ya existe, pero su criterio no
está escrito para quien revisa.

**Adaptación razonable (recomendación propia):**

- Escribir en el manual de usuario una lista breve de qué revisa el
  administrador antes de verificar: teléfono que responde, dirección
  existente y descripción coherente.
- No pedir documentos legales: el sistema no tiene dónde almacenarlos de
  forma segura, porque el plan Spark no incluye Storage.
- La suspensión con motivo, implementada en esta revisión, cubre el "se
  investiga y se cierra la cuenta".

### 2. Estados de publicación y "en espera" (PetRescue, *Updating the status of a pet listing*)

**Observado:**

- Estados: borrador, disponible, en espera (*on hold*), adoptado y
  retirado.
- "En espera" saca a la mascota de la búsqueda pública mientras hay una
  solicitud en proceso, y puede volver a "disponible".
- Al marcarla como adoptada se avisa a todas las personas que
  consultaron.

**Problema en Red Huella:**

- Una mascota aprobada quedaba "En proceso" para siempre si la adopción
  no se concretaba.
- Las demás personas no sabían qué pasaba con su solicitud.

**Adaptación implementada:**

- "La adopción no se concretó" devuelve la mascota a Disponible y le
  avisa al adoptante.
- Concretar cierra las demás solicitudes pendientes y le avisa a cada
  adoptante.
- No se agregó un estado "borrador": el alcance no lo pide.

### 3. Roles dentro de la organización (PetRescue, *Roles of Group Admins and Group Members*)

**Observado:** dos niveles dentro de un grupo.

- El Admin ve y edita todas las publicaciones y el perfil del grupo, y
  gestiona las cuentas, incluidos otros Admin.
- El Miembro solo maneja lo que él mismo creó.
- Se recomienda una cuenta por persona para saber quién hizo cada cambio.

**Problema en Red Huella:**

- Un refugio tiene una sola cuenta responsable.
- Había administradores con poder ilimitado sobre otras cuentas.

**Adaptación:**

- **Implementado:** separación de niveles en las reglas. El Admin solo
  modera cuentas comunes; el Superusuario administra roles.
- **No se agregaron** miembros por refugio: sería un módulo nuevo, fuera
  del alcance del semestre. Queda como mejora futura documentada.

### 4. Funciones de un sistema de gestión de refugios (RescueGroups, *Services comparison*)

**Observado:** su lista de funciones incluye:

- roles y permisos de seguridad, varias cuentas por organización y
  registro de seguridad;
- seguimiento de adopciones, listas de espera y solicitudes de visita
  (*meet requests*);
- solicitudes en línea, favoritos y alertas personalizadas;
- exportación de datos e informes.

La tabla marca cada plan con íconos que el texto de la página no
transcribe, así que no se afirma qué plan incluye qué función.

**Problema en Red Huella:** ninguno nuevo. Sirve para confirmar que lo que
ya hace el sistema es lo esencial: solicitudes, seguimiento, favoritos,
notificaciones y reportes con CSV.

**Adaptación:** ninguna funcionalidad nueva. No se agregan donaciones,
voluntarios ni inventario solo porque otro sistema los tenga.

---

## Conclusión

Lo que los sistemas reales comparten, y que Red Huella necesitaba
reforzar, es la **confianza**:

- verificar antes de publicar;
- poder retirar a quien incumple, dejando constancia del motivo;
- mantener los estados al día;
- avisar a cada persona en qué terminó su solicitud.

Esta revisión implementó lo que faltaba de eso sin crear módulos nuevos.
