# Red Huella — Datos para llenar cada formulario en la demostración

Valores listos para copiar en cada pantalla donde se crea o se modifica
algo. Todos son **ficticios**:

- Los correos usan el dominio reservado `redhuella.test`, que no recibe
  mensajes.
- Los teléfonos son números de ejemplo de ocho dígitos. No llamar.
- Las contraseñas no están aquí: se usa la de demostración, que está en el
  archivo privado de accesos.

Las fotos para subir en vivo están en `05 Datos de demostracion/Fotos para
subir en vivo/` de la carpeta de entrega (en el repositorio,
`pruebas/fotos-demo/en-vivo/`). Sus créditos están en
`pruebas/fotos-demo/CREDITOS.md`.

> **Cada ensayo deja datos creados.** Un correo ya registrado no se puede
> volver a usar, así que cada ensayo usa su propio sufijo: `ensayo1`,
> `ensayo2` y `defensa` el lunes. Al terminar cada ensayo, la mascota
> registrada se da de baja y el establecimiento nuevo se rechaza
> (ver "Después de cada ensayo").

---

## Cuentas que ya existen (no se crean)

| Uso en la demo | Cuenta | Quién la usa |
|---|---|---|
| Administración | `admin@redhuella.test` | Saúl |
| Refugio Colitas del Valle (Tiquipaya) | `refugio-tiquipaya@redhuella.test` | Saúl |
| Adoptante Ana | `ana@redhuella.test` | Yubidsa (app Android y PWA) |
| Superusuario | la del archivo privado de accesos | Solo si preguntan por roles |

---

## 1. Crear cuenta (pantalla "Crear cuenta")

### 1.a Adoptante nuevo (Yubidsa, en la app Android)

| Campo | Valor |
|---|---|
| Nombre completo | Camila Rojas Prueba |
| Correo electrónico | `camila-ensayo1@redhuella.test` (el lunes: `camila-defensa@redhuella.test`) |
| Celular boliviano | 74581236 |
| Contraseña y confirmación | la de demostración |
| Términos | marcar la casilla |

**Errores para mostrar antes del registro correcto:**

- correo `camila@redhuella` (formato inválido);
- celular `1234` (debe tener 8 dígitos y empezar con 5, 6 o 7);
- confirmación distinta de la contraseña.

### 1.b Establecimiento nuevo (Saúl, en la web)

| Campo | Valor |
|---|---|
| Nombre completo | Marcelo Vargas Prueba |
| Correo | `vet-sacaba-ensayo1@redhuella.test` (el lunes: `vet-sacaba-defensa@redhuella.test`) |
| Teléfono | 75392418 |
| Tipo de cuenta | Veterinaria / Tienda / Peluquería |
| Contraseña | la de demostración |

---

## 2. Mi establecimiento (Saúl, con la cuenta recién creada)

| Campo | Valor |
|---|---|
| Categoría | Veterinaria |
| Nombre del establecimiento | Veterinaria Huellitas Sacaba |
| Descripción | Clínica veterinaria de barrio con atención general para perros, gatos y mascotas pequeñas. Atiende desde 2019 y realiza campañas de vacunación en la zona. |
| Servicios ofrecidos | Consultas, vacunación, desparasitación, esterilización, laboratorio |
| Teléfono | 75392418 |
| Teléfono de emergencias | 76014527 |
| Horarios | Lunes a viernes de 9:00 a 19:00, sábados de 9:00 a 13:00 |
| Departamento / Municipio | Cochabamba / Sacaba |
| Dirección | Av. Villazón km 6, frente a la plaza principal |
| Ubicación en el mapa | tocar el mapa cerca de la plaza de Sacaba |
| Imagen | opcional; se puede dejar vacía |

**Resultado:** queda **Pendiente de verificación** y no aparece en el mapa
público hasta que la administración la verifica.

---

## 3. Mi refugio (Saúl, cuenta del Refugio Colitas del Valle)

En la defensa no se crea un refugio nuevo. Se **edita** el existente para
mostrar el formulario:

| Campo | Cambio |
|---|---|
| Horarios de atención | `Lunes a sábado de 09:00 a 17:00` (antes de terminar, devolverlo al valor original o dejarlo así) |

**Para el manual en video** (registro completo de un refugio nuevo con
otra cuenta):

| Campo | Valor |
|---|---|
| Nombre del refugio | Refugio Huellitas de Sacaba |
| Teléfono de contacto | 74263819 |
| Descripción | Hogar temporal para perros y gatos rescatados en Sacaba. Trabajamos con voluntarios, esterilizamos a cada animal y buscamos familias responsables. |
| Horarios de atención | Martes a domingo de 10:00 a 16:00 |
| Departamento / Municipio | Cochabamba / Sacaba |
| Dirección | Calle Bolívar n.º 345, a dos cuadras del mercado |
| Ubicación en el mapa | tocar el mapa en el centro de Sacaba |
| Imagen | opcional; se puede dejar vacía |

---

## 4. Registrar una mascota (Saúl, Refugio Colitas del Valle → "Mis mascotas")

### 4.a Mascota principal: Tobi

| Campo | Valor |
|---|---|
| Nombre | Tobi |
| Especie | Perro |
| Raza | Mestizo |
| Edad aproximada (años) | 2 |
| Tamaño | Mediano |
| Sexo | Macho |
| Descripción | Lo encontraron en la plaza de Tiquipaya con una pata lastimada. Ya está recuperado, vacunado y desparasitado. Es juguetón, se lleva bien con niños y aprende rápido. |
| Fotos | subir `tobi-1.jpg` y `tobi-2.jpg` |

**Errores para mostrar antes de guardar:** edad `30` ("Ingresa una edad
aproximada entre 0 y 25 años"), y guardar sin nombre.

**Resultado:** Tobi aparece de inmediato en el catálogo público como
**Disponible**, con la categoría de edad "Joven" calculada por el sistema.

### 4.b Mascota de reserva: Michi

| Campo | Valor |
|---|---|
| Nombre | Michi |
| Especie | Gato |
| Raza | Mestizo |
| Edad aproximada (años) | 0 (se muestra como "Cachorro") |
| Tamaño | Pequeño |
| Sexo | Hembra |
| Descripción | Gatita rescatada de un techo durante una lluvia. Es curiosa, usa su arenero y ya come sola. Se entrega con compromiso de esterilización. |
| Fotos | `michi-1.jpg` y `michi-2.jpg` |

**Nombres alternativos** si en un ensayo ya se usó el mismo nombre: Max,
Fito o Bruno para el perro; Salem, Oreo o Nina para el gato.

### 4.c Editar una mascota (misma pantalla, botón "Editar")

Editar a Tobi: cambiar la edad a `3` y agregar a la descripción
`Ya sabe pasear con correa.` Guardar. La categoría pasa sola a "Adulto".

---

## 5. Solicitud de adopción (Yubidsa, con la cuenta de Ana)

### 5.a Solicitud que se **aprueba**: Luna (app Android)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa |
| Espacio exterior | Sí |
| Otras mascotas | No |
| Personas en el hogar | 3 |
| Experiencia | He tenido mascotas antes |
| Motivación | Vivo con mi mamá y mi hermano en una casa con patio cerrado en Tiquipaya. Tuvimos una perrita durante doce años y queremos volver a darle un hogar a un perro adulto. Trabajo desde casa, así que Luna no pasaría el día sola. |
| Compromiso | marcar la casilla |

**Error para mostrar:** motivación `Me gustan los perros` (la app pide al
menos 30 caracteres).

### 5.b Solicitud que se **rechaza**: Pimienta (PWA en el celular)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Departamento |
| Espacio exterior | No |
| Otras mascotas | Sí, gatos |
| Personas en el hogar | 2 |
| Experiencia | Tengo mascotas actualmente |
| Motivación | Tengo un gato de cinco años y me gustaría que tenga compañía. Vivo en un departamento con las ventanas protegidas con malla y paso las tardes en casa. |
| Compromiso | marcar la casilla |

---

## 6. Respuesta del refugio (Saúl, "Solicitudes recibidas")

### 6.a Aprobar a Ana por Luna

**Observaciones:**

> Gracias por tu solicitud, Ana. Tu ficha cumple con lo que Luna necesita.
> Te esperamos el sábado a las 10:00 en el refugio para conocerla. Trae
> tu carnet de identidad.

### 6.b Rechazar a Ana por Pimienta (el motivo es obligatorio)

> Gracias por tu interés en Pimienta. Por ahora buscamos una familia sin
> otros gatos, porque necesita un periodo de adaptación tranquilo. Te
> invitamos a revisar a Michi y a otros gatos del catálogo.

**Error para mostrar:** pulsar "Rechazar" con el campo vacío. El sistema
pide el motivo.

### 6.c Registrar la adopción concretada (Luna, sección "Aprobadas · pendientes de concretar")

No pide datos: solo confirmar. Efecto: Luna pasa a **Adoptada**, sale del
catálogo y la solicitud pendiente de Bruno por Luna se cierra con un aviso
para él.

### 6.d Cancelar una solicitud (lo hace el adoptante)

En "Mis solicitudes", Ana puede cancelar una solicitud **Pendiente**. Para
el manual en video: Ana solicita a Nieve y luego la cancela.

---

## 7. Favoritos y notificaciones (Yubidsa, PWA)

- Tocar ♡ en **Pico** (periquito, La Paz) y en **Nieve** (coneja,
  Tiquipaya). Abrir "Mis favoritos".
- Abrir la campana: avisos de la solicitud aprobada (Luna) y de la
  rechazada (Pimienta). "Marcar todas como leídas".

---

## 8. Muro de mascotas perdidas (Yubidsa, PWA)

### 8.a Alerta de mascota perdida

| Campo | Valor |
|---|---|
| Tipo | Perdida |
| Especie | Perro |
| Nombre de la mascota | Rayo |
| Descripción | Perro pequeño color canela con manchas blancas y collar oscuro. Es asustadizo: si lo ven, no lo persigan, avisen al número de contacto. |
| Departamento / Municipio | Cochabamba / Tiquipaya |
| Zona | Plaza principal de Tiquipaya, calle Cochabamba |
| Fecha | la del día anterior a la demo |
| Teléfono de contacto | 76548213 |
| Foto | `rayo-1.jpg` |

**Después:** "Marcar como resuelta" ("Rayo volvió a casa").

### 8.b Alerta de mascota encontrada (manual en video)

| Campo | Valor |
|---|---|
| Tipo | Encontrada |
| Especie | Gato |
| Nombre de la mascota | Sin nombre (no tiene collar) |
| Descripción | Gato naranja adulto, tranquilo y bien alimentado. Apareció en nuestro patio y lo estamos cuidando mientras buscamos a su familia. |
| Departamento / Municipio | Cochabamba / Cochabamba |
| Zona | Zona Queru Queru, cerca de la plaza Recoleta |
| Teléfono de contacto | 74129057 |
| Foto | `encontrado-1.jpg` |

---

## 9. Reportar contenido (Yubidsa, PWA, cuenta de Ana)

Denuncia sobre el **Hogar Huellas del Mamoré** (Trinidad), desde su
tarjeta en "Refugios":

| Campo | Valor |
|---|---|
| Motivo | Información falsa o engañosa |
| Observación | El teléfono publicado no corresponde al refugio y la dirección no existe. Fui hasta el lugar y no hay ningún refugio. |

---

## 10. Administración (Saúl, cuenta Admin)

| Acción | Dónde | Dato a escribir |
|---|---|---|
| Verificar establecimiento | Pendientes de verificar → Veterinaria Huellitas Sacaba → "Verificar establecimiento" | — |
| Rechazar establecimiento (solo después de cada ensayo, o en el video) | Establecimientos → "Rechazar solicitud" | `Falta un teléfono fijo y una fotografía de la fachada. Corrige los datos y vuelve a enviar.` |
| Verificar refugio | Pendientes de verificar → Refugio Segunda Huella (Quillacollo) → "Verificar refugio" | — |
| Rechazar refugio (manual en video) | Refugios → ficha del refugio pendiente → "Rechazar solicitud" | `La dirección registrada no permite ubicar el refugio. Indica una referencia o calle cercana y vuelve a enviar la solicitud.` |
| Atender la denuncia | Denuncias → la de Ana → "Marcar como atendida" | Resolución: `Se comprobó que el teléfono y la dirección no corresponden. Se suspendió la cuenta responsable hasta que actualice sus datos.` |
| Desestimar una denuncia (manual en video) | Denuncias → "Desestimar" | `Se verificaron los datos y son correctos. No corresponde ninguna medida.` |
| Suspender la cuenta del refugio denunciado | Refugios → Hogar Huellas del Mamoré → "Gestionar" → "Suspender cuenta…" | Motivo: `Datos de contacto y dirección falsos, comprobados a partir de una denuncia.` |
| Reactivar la cuenta | Refugios, filtro Visibilidad = "Cuenta suspendida" → "Reactivar" | — |
| Retirar una publicación | Mascotas → Toto (La Paz) → "Retirar publicación" | Confirmar |
| Devolver la publicación | Mascotas, filtro de estado → Toto → "Reactivar" | — |
| Agregar una especie | Especies → Nombre: `Pez` → "Agregar especie" | — |
| Deshabilitar la especie | Especies → Pez → "Deshabilitar" | — |
| Reporte | Reportes → desde el 1 de noviembre de 2026 hasta hoy → "Actualizar datos" → "Descargar CSV" | — |

---

## 11. Mi perfil (Yubidsa, cuenta de Ana, PWA)

| Campo | Cambio |
|---|---|
| Teléfono | 74581239 |
| Departamento / Municipio | Cochabamba / Tiquipaya |

---

## 12. Recuperar contraseña (Saúl o Yubidsa, sin sesión)

Correo: `ana@redhuella.test`. Se muestra el mensaje de confirmación. El
correo no llega porque el dominio `.test` no recibe mensajes.

---

## Mascotas nuevas del catálogo (para mostrar todas las especies)

Se publican con `npm run publicar:demo` (ver "Preparación" en el guion de
defensa). Cada una tiene fotos propias (dos, salvo Jade, que tiene una).

| Nombre | Especie | Raza | Refugio (ciudad) |
|---|---|---|---|
| Nieve | Conejo | Belier | Colitas del Valle (Tiquipaya) |
| Pimienta | Gato | Mestiza | Colitas del Valle (Tiquipaya) |
| Pico | Ave doméstica | Periquito australiano | Huellas del Illimani (La Paz) |
| Lima | Ave doméstica | Canario | Bajo el Tajibo (Santa Cruz) |
| Peluche | Cobayo | Abisinio | Patitas de la Llajta (Cochabamba) |
| Galleta | Cobayo | Mestiza | Abrigo de Plata (Potosí) |
| Maní | Hámster | Sirio | Huellas de la Ciudad Blanca (Sucre) |
| Bolita | Hámster | Ruso enano | Patitas del Sajama (Oruro) |
| Jade | Reptiles | Tortuga de orejas rojas | Colitas del Guadalquivir (Tarija) |
| Draco | Reptiles | Dragón barbudo | Huellas del Mamoré (Trinidad) |

Con estas, el catálogo publicado tiene 40 mascotas de las siete especies
activas.

---

## Después de cada ensayo (para dejar todo como al inicio)

1. **Refugio Colitas del Valle:** dar de baja a Tobi (o Michi) en "Mis
   mascotas".
2. **Admin:**
   - rechazar o retirar la verificación de la veterinaria creada en el
     ensayo;
   - reactivar el Hogar Huellas del Mamoré si quedó suspendido;
   - devolver a Toto si quedó retirado;
   - deshabilitar la especie Pez si se creó.
3. **Luna y las solicitudes:** una adopción concretada no se puede
   deshacer desde la interfaz, a propósito (RNF-08). Para volver a
   ensayar hay que dejar a Luna otra vez en Disponible, con la solicitud
   de Bruno pendiente y Ana sin solicitudes activas. Eso se hace desde la
   consola de Firebase con la cuenta del proyecto. Para no tener que
   hacerlo, **ensayar con otra mascota** del mismo refugio (Sol o Coco) y
   dejar a Luna intacta para el lunes.
4. **Refugio Segunda Huella (Quillacollo):** en los ensayos **no se
   verifica**; se verifica solo la veterinaria creada en el ensayo. Una vez
   verificado no vuelve a Pendiente desde la interfaz (retirar la
   verificación lo deja Rechazado), y el lunes debe estar Pendiente.
