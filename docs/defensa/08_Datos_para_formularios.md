# Red Huella — Datos para llenar cada formulario en la demostración

Valores listos para copiar en cada pantalla donde se crea o se modifica
algo durante la defensa. El número de **tramo** es el del guion de
defensa y del teleprompter. Todos los datos son **ficticios**:

- Los correos usan el dominio reservado `redhuella.test`, que no recibe
  mensajes.
- Los teléfonos son números de ejemplo de ocho dígitos. No llamar.
- Las contraseñas no están aquí: se usa la de demostración, que está en el
  archivo privado de accesos.

Lo que se crea en vivo viene de "06 Datos para pruebas" de la carpeta de
entrega, con sus fotos en `06 Datos para pruebas/Fotos/` (créditos en
"Creditos de las fotos" de esa carpeta). Más datos para ensayar están en
ese mismo documento.

> **Cada ensayo deja datos creados.** Un correo ya registrado no se puede
> volver a usar, así que cada ensayo usa su propio sufijo: `ensayo1`,
> `ensayo2` y `defensa` el lunes. Al terminar cada ensayo se siguen los
> pasos de "Después de cada ensayo".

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

### 1.a Adoptante nueva: Lucía (tramo 12, Yubidsa, app Android)

| Campo | Valor |
|---|---|
| Tipo de cuenta | Adoptante |
| Nombre completo | Lucía Fernández Prueba |
| Correo electrónico | `lucia-defensa@redhuella.test` (en ensayos: `lucia-ensayo1@redhuella.test`, `lucia-ensayo2@…`) |
| Celular boliviano | 74913826 |
| Contraseña y confirmación | la de demostración |
| Términos | marcar la casilla |

**Error para mostrar:** una confirmación distinta de la contraseña ("Las
contraseñas no coinciden.").

### 1.b Establecimiento nuevo: Martín (tramo 27, Saúl, perfil "Nuevo")

| Campo | Valor |
|---|---|
| Tipo de cuenta | Veterinaria / Tienda / Peluquería |
| Nombre completo | Martín Choque Prueba |
| Correo | `pata-sana-defensa@redhuella.test` (en ensayos: `pata-sana-ensayo1@redhuella.test`) |
| Celular | 76831904 |
| Contraseña | la de demostración |

### 1.c Refugio nuevo: Rosa (tramo 39, Saúl, perfil "Nuevo")

| Campo | Valor |
|---|---|
| Tipo de cuenta | Albergue/Refugio |
| Nombre completo | Rosa Quispe Prueba |
| Correo | `cola-feliz-defensa@redhuella.test` (en ensayos: `cola-feliz-ensayo1@redhuella.test`) |
| Celular | 76284519 |
| Contraseña | la de demostración |

---

## 2. Mi establecimiento: Clínica Veterinaria Pata Sana (tramo 28)

| Campo | Valor |
|---|---|
| Categoría | Veterinaria |
| Nombre del establecimiento | Clínica Veterinaria Pata Sana |
| Servicios ofrecidos | Consultas, vacunación, cirugía, ecografía, internación |
| Teléfono | 76831904 |
| Teléfono de emergencias | 74598310 |
| Horarios | Lunes a sábado de 08:00 a 20:00, domingos de 09:00 a 13:00 |
| Departamento / Municipio | La Paz / El Alto |
| Dirección | Calle 3 n.º 410, zona 12 de Octubre |
| Ubicación en el mapa | tocar el mapa cerca de la plaza 12 de Octubre |
| Imagen | opcional: `veterinaria-1.jpg` |

Descripción:

> Clínica veterinaria con atención de consultas, vacunas y cirugías para
> perros y gatos. Contamos con sala de internación y ecografía, y
> atendemos emergencias por teléfono fuera del horario.

**Resultado:** queda **Pendiente de verificación** y no aparece en el mapa
público hasta que la administración la verifica (tramo 30).

---

## 3. Refugios

### 3.a Editar Mi refugio (tramo 16, cuenta del Refugio Colitas del Valle)

| Campo | Cambio |
|---|---|
| Horarios de atención | `Lunes a sábado de 09:00 a 17:00` |

### 3.b Registrar el Refugio Cola Feliz (tramo 39, cuenta de Rosa)

| Campo | Valor |
|---|---|
| Nombre del refugio | Refugio Cola Feliz |
| Teléfono de contacto | 76284519 |
| Horarios de atención | Lunes a sábado de 09:00 a 16:00 |
| Departamento / Municipio | La Paz / El Alto |
| Dirección | Av. 6 de Marzo n.º 1520, zona Villa Bolívar A |
| Ubicación en el mapa | tocar el mapa cerca de la Ceja de El Alto |
| Imagen | opcional: `cola-feliz-1.jpg` |

Descripción:

> Refugio familiar para perros rescatados de la calle en El Alto. Tenemos
> patios cercados y casetas abrigadas para el frío. Cada perro se entrega
> vacunado, desparasitado y esterilizado, después de una entrevista con la
> familia.

**Resultado:** queda **Pendiente de verificación**. En el tramo 40 solo se
señala "Rechazar solicitud", sin pulsarlo.

---

## 4. Registrar una mascota (Saúl, Refugio Colitas del Valle → "Mis mascotas")

### 4.a Mascota principal: Tofi (tramo 17)

| Campo | Valor |
|---|---|
| Nombre | Tofi |
| Especie | Cobayo |
| Raza | Mestizo |
| Edad aproximada (años) | primero `30` (error), luego `2` |
| Tamaño | Pequeño |
| Sexo | Macho |
| Fotos | `tofi-1.jpg` y `tofi-2.jpg` |

Descripción:

> Cobayo dorado con una mancha blanca en la frente. Es tranquilo y se deja
> cargar. Necesita verduras frescas todos los días y vitamina C en su
> alimento.

**Error para mostrar:** edad `30` ("Ingresa una edad aproximada entre 0 y
25 años").

**Resultado:** Tofi aparece en el catálogo público como **Disponible**,
con la categoría de edad "Joven" calculada por el sistema.

### 4.b Editar a Tofi (tramo 18)

Cambiar la edad a `3` y guardar. La categoría pasa sola a "Adulto".

### 4.c Mascotas de reserva

Si hace falta otra mascota en un ensayo, se usa una de estas, con sus
fotos de "05 Datos de demostracion/Fotos para subir en vivo":

| Nombre | Especie | Raza | Edad | Tamaño | Sexo | Fotos |
|---|---|---|---|---|---|---|
| Tobi | Perro | Mestizo | 2 | Mediano | Macho | `tobi-1.jpg`, `tobi-2.jpg` |
| Michi | Gato | Mestizo | 0 | Pequeño | Hembra | `michi-1.jpg`, `michi-2.jpg` |

Descripción de Tobi:

> Lo encontraron en la plaza de Tiquipaya con una pata lastimada. Ya está
> recuperado, vacunado y desparasitado. Es juguetón, se lleva bien con
> niños y aprende rápido.

Descripción de Michi:

> Gatita rescatada de un techo durante una lluvia. Es curiosa, usa su
> arenero y ya come sola. Se entrega con compromiso de esterilización.

---

## 5. Solicitudes de adopción (Yubidsa, con la cuenta de Ana)

### 5.a Sol, se **aprueba** (tramo 13, app Android)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa |
| Espacio exterior | Sí |
| Otras mascotas | No |
| Personas en el hogar | 3 |
| Experiencia | He tenido mascotas antes |
| Compromiso | marcar la casilla |

Motivación:

> Vivo con mi mamá y mi hermano en una casa con patio cerrado en
> Tiquipaya. Tuvimos una perrita durante doce años y queremos volver a
> darle un hogar a un perro adulto. Trabajo desde casa, así que Sol no
> pasaría el día sola.

**Error para mostrar:** motivación `Me gustan los perros` (al menos 30
caracteres).

### 5.b Pimienta, se **rechaza** (tramo 14, PWA)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Departamento |
| Espacio exterior | No |
| Otras mascotas | Sí, gatos |
| Personas en el hogar | 2 |
| Experiencia | Tengo mascotas actualmente |
| Compromiso | marcar la casilla |

Motivación:

> Tengo un gato de cinco años y me gustaría que tenga compañía. Vivo en un
> departamento con las ventanas protegidas con malla y paso las tardes en
> casa.

### 5.c Nieve, se **cancela** (tramo 38, PWA)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa |
| Espacio exterior | Sí |
| Otras mascotas | No |
| Personas en el hogar | 3 |
| Experiencia | He tenido mascotas antes |
| Compromiso | marcar la casilla |

Motivación:

> Tenemos un espacio cerrado en el patio y ya cuidamos un conejo durante
> cinco años. Queremos adoptar a una coneja tranquila como Nieve.

Después, en "Mis solicitudes", **"Cancelar solicitud"**.

---

## 6. Respuesta del refugio (Saúl, "Solicitudes recibidas")

### 6.a Aprobar a Ana por Sol (tramos 19 y 20)

Observaciones:

> Gracias por tu solicitud, Ana. Tu ficha cumple con lo que Sol necesita.
> Te esperamos el sábado a las 10:00 en el refugio para conocerla. Trae
> tu carnet de identidad.

### 6.b Rechazar a Ana por Pimienta (tramo 21; el motivo es obligatorio)

> Gracias por tu interés en Pimienta. Por ahora buscamos una familia sin
> otros gatos, porque necesita un periodo de adaptación tranquilo. Te
> invitamos a revisar a Michi y a otros gatos del catálogo.

**Error para mostrar:** pulsar "Rechazar" con el campo vacío.

### 6.c Registrar la adopción concretada (tramo 23)

Sección "Aprobadas · pendientes de concretar" → "Registrar adopción
concretada" → confirmar. No pide datos. Efecto: Sol pasa a **Adoptada**,
sale del catálogo y la solicitud pendiente de Bruno se cierra con un
aviso para él.

---

## 7. Favoritos y notificaciones (Yubidsa, PWA)

- Tramo 15: tocar ♡ en **Pico** (periquito, La Paz) y en **Nieve**
  (coneja, Tiquipaya). Abrir "Mis favoritos".
- Tramo 22: abrir la campana (avisos de Sol aprobada y Pimienta
  rechazada) → "Marcar todas como leídas".

---

## 8. Alerta de mascota perdida: Bombón (tramo 25, Yubidsa, PWA)

| Campo | Valor |
|---|---|
| Tipo | Perdida |
| Especie | Perro |
| Nombre de la mascota | Bombón |
| Departamento / Municipio | Cochabamba / Sacaba |
| Zona | Plaza 6 de Agosto de Sacaba, calle Comercio |
| Fecha | la del día anterior a la demo |
| Teléfono de contacto | 75820137 |
| Foto | `bombon-1.jpg` (en la galería del celular) |

Descripción:

> Perro shiba inu color rojizo con pecho y patas blancas, collar negro con
> placa azul. Se asustó con unos petardos y salió corriendo. Es amigable,
> pero no se deja agarrar por desconocidos: si lo ven, avisen al número.

**Después:** "Marcar como resuelta".

---

## 9. Reportar contenido (tramo 26, Yubidsa, PWA, cuenta de Ana)

Denuncia sobre el **Hogar Huellas del Mamoré** (Trinidad), desde su
tarjeta en "Refugios":

| Campo | Valor |
|---|---|
| Motivo | Información falsa o engañosa |
| Observación | El teléfono publicado no corresponde al refugio y la dirección no existe. Fui hasta el lugar y no hay ningún refugio. |

---

## 10. Administración (Saúl, cuenta Admin)

| Tramo | Acción | Dónde | Dato a escribir |
|---|---|---|---|
| 30 | Verificar establecimiento | Pendientes de verificar → Clínica Veterinaria Pata Sana → "Verificar establecimiento" | — |
| 30 | Verificar refugio (**solo el lunes**) | Pendientes de verificar → Refugio Segunda Huella (Quillacollo) → "Verificar refugio" | — |
| 31 | Atender la denuncia | Denuncias → la de Ana → "Marcar como atendida" | Resolución: `Se comprobó que el teléfono y la dirección no corresponden. Se suspendió la cuenta responsable hasta que actualice sus datos.` |
| 32 | Suspender la cuenta del refugio denunciado | Refugios → Hogar Huellas del Mamoré → "Gestionar" → "Suspender cuenta…" | Motivo: `Datos de contacto y dirección falsos, comprobados a partir de una denuncia.` |
| 33 | Reactivar la cuenta | Refugios, filtro Visibilidad = "Cuenta suspendida" → "Reactivar cuenta" | — |
| 34 | Retirar y devolver una publicación | Mascotas (Supervisión del catálogo) → Tofi → "Retirar publicación"; filtro "Retiradas" → "Reactivar" | — |
| 35 | Agregar y deshabilitar una especie | Especies → Nombre: `Hurón` → "Agregar especie"; luego "Deshabilitar" | — |
| 36 | Reporte | Reportes → desde el 1 de noviembre de 2026 hasta hoy → "Actualizar datos" → "Descargar CSV" | — |
| 40 | Opciones de verificación | Refugio Cola Feliz → señalar "Rechazar solicitud" sin pulsar; Denuncias → señalar "Desestimar"; panel → "Catálogos base" | — |

Textos para después de la defensa o para el manual en video:

| Acción | Texto |
|---|---|
| Rechazar el Refugio Cola Feliz | `La foto y la dirección no permiten confirmar que el refugio funciona en ese lugar. Agrega una referencia cercana y un teléfono fijo, y vuelve a enviar la solicitud.` |
| Rechazar o retirar la verificación de Pata Sana | `Falta el horario completo y la dirección no coincide con la ubicación marcada en el mapa. Corrige los datos y vuelve a enviar.` |
| Desestimar una denuncia | `Se verificaron los datos y son correctos. No corresponde ninguna medida.` |

---

## 11. Acceso, recuperación y perfil (tramo 37, Yubidsa)

| Prueba | Valor | Resultado |
|---|---|---|
| Enlace inexistente | `https://sistema-de-adopciones-e8cf4.web.app/no-existe` | "Esta página no existe" |
| Contraseña incorrecta | `ana@redhuella.test` con cualquier otra contraseña | "El correo o la contraseña son incorrectos." |
| Recuperar contraseña | `ana@redhuella.test` en "¿Olvidaste tu contraseña?" | Mensaje de confirmación. El correo no llega: el dominio `.test` no recibe mensajes |
| Mi perfil | cuenta de Ana | Se ven los datos de contacto, la ubicación y el campo de foto |

---

## Mascotas nuevas del catálogo (para mostrar todas las especies)

Se publicaron con `npm run publicar:demo` (ver "Preparación" en el guion
de defensa). Cada una tiene fotos propias (dos, salvo Jade, que tiene una).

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

1. **Refugio Colitas del Valle:** dar de baja a Tofi (o la mascota de
   reserva) en "Mis mascotas". Devolver el horario si se quiere.
2. **Admin:**
   - rechazar o retirar la verificación de la veterinaria creada en el
     ensayo (texto en la sección 10);
   - rechazar el refugio creado en el ensayo (texto en la sección 10);
   - reactivar el Hogar Huellas del Mamoré si quedó suspendido;
   - reactivar a Tofi si quedó retirado (o darlo de baja, punto 1);
   - deshabilitar la especie Hurón si quedó activa.
3. **Ana:** su alerta por Bombón queda resuelta; no hace falta nada más.
   La solicitud por Nieve queda cancelada.
4. **Sol y las solicitudes:** una adopción concretada no se puede
   deshacer desde la interfaz, a propósito (RNF-08); así quedaron Luna y
   Coco. Por eso **en los ensayos no se concreta**: en el tramo 23 se pulsa
   "La adopción no se concretó" con un motivo, y Sol vuelve a Disponible.
   Las solicitudes de Ana por Pimienta (rechazada) y Nieve (cancelada) ya
   no cuentan como activas, así que se pueden repetir.
5. **Refugio Segunda Huella (Quillacollo):** en los ensayos **no se
   verifica**. Una vez verificado no vuelve a Pendiente desde la interfaz
   (retirar la verificación lo deja Rechazado), y el lunes debe estar
   Pendiente.
6. **Al final, siempre:** `npm run preparar:defensa`. Deja a Sol
   Disponible, cancela lo pendiente de Ana, crea la solicitud de Bruno si
   falta, retira a Tofi y deshabilita Hurón si quedaron, e informa lo que
   hay que hacer a mano.
