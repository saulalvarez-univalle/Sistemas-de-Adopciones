# Red Huella — Datos para pruebas

Este documento reúne datos nuevos para probar el sistema: cuentas, refugios,
establecimientos, mascotas, solicitudes, alertas, denuncias y textos de la
administración. La defensa usa algunos de ellos para lo que se crea en
vivo (Lucía, Tofi, Bombón, la Clínica Veterinaria Pata Sana y el Refugio
Cola Feliz; ver "Datos para llenar cada formulario"). Los demás sirven
para ensayar, para el manual en video o para mostrar más ejemplos si el
docente lo pide.

Todo es **ficticio**:

- Los correos usan el dominio reservado `redhuella.test`, que no recibe
  mensajes.
- Los teléfonos son números de ejemplo de ocho dígitos, sin titular
  verificado. No llamar.
- Las contraseñas no están aquí: se usa la de demostración, del archivo
  privado de accesos.
- Los refugios y los establecimientos no existen. Las fotos son de otros
  lugares (Wikimedia Commons) y solo ilustran.

Las fotos están en la carpeta de entrega `06 Datos para pruebas/Fotos/`
(no se suben al repositorio). Cada
mascota tiene **dos fotos del mismo animal** (`-1` y `-2`). Los créditos
están en "Creditos de las fotos".

> **Si un correo ya se usó en una prueba,** cambia el sufijo: `-prueba1`,
> `-prueba2`, etc. Un correo registrado no se puede volver a usar.

---

## 1. Cuentas nuevas (pantalla "Crear cuenta")

| Tipo de cuenta | Nombre completo | Correo | Celular |
|---|---|---|---|
| Adoptante | Lucía Fernández Prueba | `lucia-prueba1@redhuella.test` | 74913826 |
| Adoptante | Diego Mamani Prueba | `diego-prueba1@redhuella.test` | 75628401 |
| Albergue/Refugio | Rosa Quispe Prueba | `cola-feliz-prueba1@redhuella.test` | 76284519 |
| Albergue/Refugio | Javier Suárez Prueba | `chiquitano-prueba1@redhuella.test` | 75193648 |
| Albergue/Refugio | Elena Rocha Prueba | `patas-barro-prueba1@redhuella.test` | 74736152 |
| Veterinaria / Tienda / Peluquería | Martín Choque Prueba | `pata-sana-prueba1@redhuella.test` | 76831904 |
| Veterinaria / Tienda / Peluquería | Paola Justiniano Prueba | `acuario-prueba1@redhuella.test` | 75460273 |
| Veterinaria / Tienda / Peluquería | Andrés Tapia Prueba | `bano-mimos-prueba1@redhuella.test` | 74305918 |

Contraseña: la de demostración, dos veces. Marcar los términos.

**Errores que se pueden probar** (el sistema debe rechazarlos):

| Campo | Valor que se escribe | Mensaje esperado |
|---|---|---|
| Nombre completo | `Lu` | El nombre completo debe tener al menos 3 caracteres. |
| Nombre completo | `Lucía 123` | El nombre solo puede contener letras y espacios. |
| Correo | `lucia@redhuella` | Ingresa un correo electrónico válido. |
| Celular | `4913826` | El celular debe tener 8 dígitos y comenzar con 5, 6 o 7. |
| Celular | `84913826` | El celular debe tener 8 dígitos y comenzar con 5, 6 o 7. |
| Contraseña | `abc12345` | La contraseña debe contener al menos una mayúscula. |
| Contraseña | `Abcdefgh` | La contraseña debe contener al menos un número. |
| Contraseña | `Abcdefg1` | La contraseña debe contener al menos un símbolo especial. |
| Confirmación | una distinta | Las contraseñas no coinciden. |
| Términos | sin marcar | Debes aceptar los términos y condiciones. |
| Correo | uno ya registrado | Este correo electrónico ya está registrado. |

---

## 2. Refugios (pantalla "Mi refugio", con cada cuenta de refugio)

Un refugio nuevo queda **Pendiente de verificación** hasta que la
administración lo verifica. Mientras tanto no aparece en público.

### 2.a Refugio Cola Feliz (El Alto)

Fotos: `Fotos/Refugios/cola-feliz-1.jpg` y `cola-feliz-2.jpg`.

| Campo | Valor |
|---|---|
| Nombre del refugio | Refugio Cola Feliz |
| Teléfono de contacto | 76284519 |
| Horarios de atención | Lunes a sábado de 09:00 a 16:00 |
| Departamento / Municipio | La Paz / El Alto |
| Dirección | Av. 6 de Marzo n.º 1520, zona Villa Bolívar A |
| Ubicación en el mapa | tocar el mapa cerca de la Ceja de El Alto |

Descripción:

> Refugio familiar para perros rescatados de la calle en El Alto. Tenemos
> patios cercados y casetas abrigadas para el frío. Cada perro se entrega
> vacunado, desparasitado y esterilizado, después de una entrevista con la
> familia.

### 2.b Hogar Rescate Chiquitano (Cotoca)

Fotos: `Fotos/Refugios/rescate-chiquitano-1.jpg` y `rescate-chiquitano-2.jpg`.

| Campo | Valor |
|---|---|
| Nombre del refugio | Hogar Rescate Chiquitano |
| Teléfono de contacto | 75193648 |
| Horarios de atención | Martes a domingo de 08:30 a 12:30 |
| Departamento / Municipio | Santa Cruz / Cotoca |
| Dirección | Carretera a Cotoca km 2, entrada por la calle Los Tajibos |
| Ubicación en el mapa | tocar el mapa cerca de la plaza principal de Cotoca |

Descripción:

> Hogar de rescate para animales pequeños y exóticos: cobayos, hámsters,
> tortugas y reptiles que fueron abandonados o entregados por sus dueños.
> Cada animal tiene su recinto, revisión veterinaria y una guía de cuidados
> para la familia que lo adopta.

### 2.c Refugio Patas de Barro (Punata)

Fotos: `Fotos/Refugios/patas-de-barro-1.jpg` y `patas-de-barro-2.jpg`.

| Campo | Valor |
|---|---|
| Nombre del refugio | Refugio Patas de Barro |
| Teléfono de contacto | 74736152 |
| Horarios de atención | Lunes a viernes de 14:00 a 18:00, sábados de 09:00 a 12:00 |
| Departamento / Municipio | Cochabamba / Punata |
| Dirección | Calle Sucre n.º 87, a media cuadra del mercado |
| Ubicación en el mapa | tocar el mapa cerca de la plaza de Punata |

Descripción:

> Refugio de gatos y conejos en Punata. Los animales viven en salas
> abiertas con camas y ventanas protegidas, y se socializan con
> voluntarios antes de ir a una casa. Pedimos una visita previa al hogar
> del adoptante.

**Errores que se pueden probar:** nombre `Re` (al menos 3 caracteres),
descripción `Gatos` (al menos 10), teléfono `2284519` (8 dígitos que
empiezan con 5, 6 o 7), guardar sin tocar el mapa ("Selecciona la
ubicación del refugio en el mapa").

---

## 3. Establecimientos (pantalla "Mi establecimiento")

También quedan **Pendientes de verificación** hasta que la administración
los verifica.

### 3.a Clínica Veterinaria Pata Sana (El Alto)

Fotos: `Fotos/Servicios/veterinaria-1.jpg` y `veterinaria-2.jpg`.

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

Descripción:

> Clínica veterinaria con atención de consultas, vacunas y cirugías para
> perros y gatos. Contamos con sala de internación y ecografía, y
> atendemos emergencias por teléfono fuera del horario.

### 3.b Tienda Acuario y Croquetas (Warnes)

Fotos: `Fotos/Servicios/tienda-1.jpg` y `tienda-2.jpg`.

| Campo | Valor |
|---|---|
| Categoría | Tienda de mascotas |
| Nombre del establecimiento | Tienda Acuario y Croquetas |
| Servicios ofrecidos | Alimento balanceado, peceras y accesorios, jaulas, juguetes, arena para gatos |
| Teléfono | 75460273 |
| Teléfono de emergencias | dejar vacío |
| Horarios | Lunes a sábado de 09:00 a 19:30 |
| Departamento / Municipio | Santa Cruz / Warnes |
| Dirección | Av. Santa Cruz n.º 233, frente al mercado central |
| Ubicación en el mapa | tocar el mapa cerca de la plaza de Warnes |

Descripción:

> Tienda de mascotas con alimento para perros, gatos y animales pequeños,
> y una sección de acuarios con peces, peceras y filtros. Asesoramos sobre
> el cuidado de cada especie.

### 3.c Peluquería Baño y Mimos (Cobija)

Fotos: `Fotos/Servicios/peluqueria-1.jpg` y `peluqueria-2.jpg`.

| Campo | Valor |
|---|---|
| Categoría | Peluquería canina y felina |
| Nombre del establecimiento | Peluquería Baño y Mimos |
| Servicios ofrecidos | Baño, corte de pelo, corte de uñas, limpieza de oídos |
| Teléfono | 74305918 |
| Teléfono de emergencias | dejar vacío |
| Horarios | Martes a sábado de 09:00 a 18:00 |
| Departamento / Municipio | Pando / Cobija |
| Dirección | Av. 9 de Febrero n.º 75, cerca del puente de la Amistad |
| Ubicación en el mapa | tocar el mapa cerca de la plaza principal de Cobija |

Descripción:

> Peluquería para perros y gatos con baño, corte de pelo y de uñas. Usamos
> productos suaves y trabajamos con cita previa para que cada mascota se
> atienda sin esperas ni estrés.

**Errores que se pueden probar:** guardar sin categoría, nombre `Pa` (al
menos 3 caracteres), descripción `Veterinaria` (al menos 20), servicios
vacíos ("Indica al menos un servicio que ofreces").

---

## 4. Mascotas (pantalla "Mis mascotas" → "Registrar una mascota")

Cada mascota va con su refugio (sección 2) y sus **dos fotos** de
`Fotos/Mascotas/`. La raza lleva el nombre solo cuando se ve claramente;
si no, Mestizo o Mestiza. La categoría de edad la calcula el sistema.

| Nombre | Especie | Raza | Edad | Tamaño | Sexo | Categoría que debe salir | Refugio |
|---|---|---|---|---|---|---|---|
| Ramón | Perro | Labrador retriever | 9 | Grande | Macho | Senior | Cola Feliz |
| Frida | Perro | Jack Russell terrier | 4 | Pequeño | Hembra | Adulto | Cola Feliz |
| Mango | Ave doméstica | Periquito australiano | 1 | Pequeño | Macho | Joven | Cola Feliz |
| Perla | Ave doméstica | Cacatúa ninfa | 2 | Pequeño | Hembra | Joven | Cola Feliz |
| Gaspar | Gato | Mestizo | 6 | Mediano | Macho | Adulto | Patas de Barro |
| Greta | Gato | Mestiza | 3 | Mediano | Hembra | Adulto | Patas de Barro |
| Algodón | Conejo | Mestizo | 1 | Mediano | Macho | Joven | Patas de Barro |
| Pelusa | Conejo | Mestiza | 2 | Pequeño | Hembra | Joven | Patas de Barro |
| Avellana | Cobayo | Mestiza | 1 | Pequeño | Hembra | Joven | Rescate Chiquitano |
| Tofi | Cobayo | Mestizo | 2 | Pequeño | Macho | Joven | Rescate Chiquitano |
| Nuez | Hámster | Mestiza | 1 | Pequeño | Hembra | Joven | Rescate Chiquitano |
| Fresa | Hámster | Mestiza | 0 | Pequeño | Hembra | Cachorro | Rescate Chiquitano |
| Tito | Reptiles | Tortuga de orejas rojas | 0 | Pequeño | Macho | Cachorro | Rescate Chiquitano |
| Zafiro | Reptiles | Gecko leopardo | 3 | Pequeño | Hembra | Adulto | Rescate Chiquitano |

Fotos: `<nombre>-1.jpg` y `<nombre>-2.jpg`, sin tilde (por ejemplo
`ramon-1.jpg`, `algodon-2.jpg`).

**Descripciones** (cada una entre 20 y 600 caracteres):

**Ramón**

> Labrador chocolate de nueve años, tranquilo y muy cariñoso. Lo entregó
> una familia que se mudó al exterior. Camina bien con correa, está
> vacunado y busca un hogar sin escaleras donde pasar sus años de
> descanso.

**Frida**

> Perrita Jack Russell blanca con manchas marrones en las orejas. Es
> activa, curiosa y le encanta correr en la playa o en el parque. Necesita
> una familia que la saque a pasear todos los días.

**Mango**

> Periquito amarillo verdoso, alegre y conversador. Vive en jaula grande y
> sale a volar dentro de casa con supervisión. Come semillas, frutas y
> verduras frescas.

**Perla**

> Cacatúa ninfa gris de cara blanca. Es tranquila, se deja acariciar la
> cabeza y silba cuando escucha música. Se entrega con su percha y una
> guía de alimentación.

**Gaspar**

> Gato naranja de pelo largo, muy sereno. Pasa el día descansando al sol y
> se lleva bien con otros gatos. Necesita cepillado dos veces por semana.
> Está esterilizado y vacunado.

**Greta**

> Gata de pelo largo plateado y ojos verdes. Es tímida al principio y
> después muy cariñosa. Ideal para un hogar tranquilo, sin niños pequeños.
> Está esterilizada.

**Algodón**

> Conejo blanco con orejas y antifaz negros. Es juguetón y usa su arenero.
> Necesita espacio para correr dentro de casa y una dieta de heno,
> verduras y agua fresca.

**Pelusa**

> Coneja gris pequeña, tranquila y limpia. Le gusta explorar el piso de la
> casa y esconderse en cajas de cartón. Se entrega esterilizada y con su
> jaula.

**Avellana**

> Cobaya blanca con la cabeza castaña. Es sociable y emite sonidos cuando
> escucha que abren la bolsa de verduras. Conviene adoptarla junto con
> otro cobayo para que no esté sola.

**Tofi**

> Cobayo dorado con una mancha blanca en la frente. Es tranquilo y se deja
> cargar. Necesita verduras frescas todos los días y vitamina C en su
> alimento.

**Nuez**

> Hámster enana de lomo gris pardo y vientre claro. Es muy rápida y
> nocturna: de día duerme en su casita. Se entrega con jaula, rueda y
> viruta.

**Fresa**

> Hámster enana color beige, muy joven y curiosa. Se acostumbra rápido a
> la mano. Ideal para una familia que quiera su primera mascota pequeña.

**Tito**

> Tortuga de orejas rojas recién nacida. Necesita un acuario con agua
> limpia, una zona seca para asolearse y una lámpara de calor. Crece
> durante muchos años, así que buscamos un compromiso largo.

**Zafiro**

> Gecko leopardo adulto, manso y fácil de manejar. Vive en un terrario con
> fuente de calor y come insectos vivos. Se entrega con su terrario y una
> guía de cuidados.

**Errores que se pueden probar:** nombre `R` (al menos 2 caracteres),
descripción `Perro bueno` (al menos 20), edad `30` (entre 0 y 25), guardar
sin especie, sin tamaño, sin sexo o sin fotos ("Agrega al menos una
fotografía de la mascota"), subir la misma foto dos veces ("Esa imagen ya
está en la lista") y más de 5 fotos.

**Edición:** cambiar la edad de Fresa de `0` a `1` y comprobar que la
categoría pasa de Cachorro a Joven. Agregar al final de la descripción de
Ramón:

> Ya conoce a gatos y convive bien con ellos.

---

## 5. Solicitudes de adopción (cuenta de adoptante)

Las opciones del formulario son: vivienda (Casa, Departamento, Casa
compartida), espacio exterior (Sí, No), otras mascotas (No, Sí, perros;
Sí, gatos; Sí, otras especies) y experiencia (Es mi primera mascota, He
tenido mascotas antes, Tengo mascotas actualmente). La motivación lleva
entre 30 y 600 caracteres.

### 5.a Lucía solicita a Frida (para aprobar)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa |
| Espacio exterior | Sí |
| Otras mascotas | No |
| Personas en el hogar | 4 |
| Experiencia | He tenido mascotas antes |
| Compromiso | marcar la casilla |

Motivación:

> Vivimos en una casa con patio en El Alto y salimos a caminar todas las
> mañanas. Tuvimos un terrier por diez años y sabemos que son perros con
> mucha energía. Mis hijos de 12 y 15 años la sacarían a pasear por las
> tardes.

### 5.b Diego solicita a Gaspar (para rechazar)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Departamento |
| Espacio exterior | No |
| Otras mascotas | Sí, perros |
| Personas en el hogar | 2 |
| Experiencia | Tengo mascotas actualmente |
| Compromiso | marcar la casilla |

Motivación:

> Tengo un perro pastor de tres años y me gustaría sumar un gato tranquilo
> a la familia. Vivo en un departamento amplio y trabajo medio tiempo, así
> que paso la mayor parte de la tarde en casa.

### 5.c Lucía solicita a Avellana (para cancelar ella misma)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa compartida |
| Espacio exterior | No |
| Otras mascotas | Sí, otras especies |
| Personas en el hogar | 5 |
| Experiencia | Es mi primera mascota |
| Compromiso | marcar la casilla |

Motivación:

> Mi sobrina quiere aprender a cuidar un animal pequeño y en casa ya
> tenemos un cobayo macho. Leímos que los cobayos viven mejor en pareja y
> tenemos espacio para una jaula grande en la sala.

Después, en "Mis solicitudes", Lucía la **cancela** (solo se puede
mientras está Pendiente).

### 5.d Diego solicita a Tito (para dejar pendiente)

| Campo | Valor |
|---|---|
| Tipo de vivienda | Casa |
| Espacio exterior | Sí |
| Otras mascotas | No |
| Personas en el hogar | 3 |
| Experiencia | Es mi primera mascota |
| Compromiso | marcar la casilla |

Motivación:

> Siempre quise tener una tortuga. Ya preparé un acuario de 80 litros con
> filtro, una zona seca y lámpara de calor, y me informé sobre su
> alimentación y la limpieza del agua.

**Errores que se pueden probar:** motivación `Quiero un gato` (al menos
30 caracteres), enviar sin marcar el compromiso, y volver a solicitar una
mascota que ya tiene una solicitud activa ("Ya tienes una solicitud activa
para esta mascota.").

---

## 6. Respuestas del refugio (pantalla "Solicitudes recibidas")

### 6.a Aprobar a Lucía por Frida (Refugio Cola Feliz)

Observaciones:

> Hola, Lucía. Tu experiencia con terriers y el patio de tu casa son
> justo lo que Frida necesita. Te esperamos el sábado a las 10:00 en el
> refugio para que la conozcan con tus hijos.

Después, en "Aprobadas · pendientes de concretar", **registrar la adopción
concretada**. Para probar la otra salida, en otra aprobación, pulsar
"La adopción no se concretó" (la mascota vuelve a Disponible) con este
motivo:

> La familia nos avisó que por ahora no puede recibir a la mascota por un
> viaje de trabajo. La publicamos de nuevo.

### 6.b Rechazar a Diego por Gaspar (Refugio Patas de Barro; el motivo es obligatorio)

> Gracias por tu interés en Gaspar. Él nunca convivió con perros y se
> estresa con facilidad, por eso buscamos una familia sin perros. Te
> invitamos a conocer a otros gatos del refugio que ya viven con perros.

---

## 7. Alertas de mascotas (pantalla "Mascotas perdidas" → "Publicar una alerta")

### 7.a Mascota perdida: Bombón

Fotos: `Fotos/Alertas/bombon-1.jpg` (y `bombon-2.jpg` si se quiere probar
otra foto).

| Campo | Valor |
|---|---|
| Tipo | Perdida |
| Especie | Perro |
| Nombre de la mascota | Bombón |
| Departamento / Municipio | Cochabamba / Sacaba |
| Zona | Plaza 6 de Agosto de Sacaba, calle Comercio |
| Fecha | la de ayer |
| Teléfono de contacto | 75820137 |

Descripción:

> Perro shiba inu color rojizo con pecho y patas blancas, collar negro con
> placa azul. Se asustó con unos petardos y salió corriendo. Es amigable,
> pero no se deja agarrar por desconocidos: si lo ven, avisen al número.

Después: **"Marcar como resuelta"** (Bombón volvió a casa).

### 7.b Mascota encontrada: gato

Fotos: `Fotos/Alertas/gato-encontrado-1.jpg` y `gato-encontrado-2.jpg`.

| Campo | Valor |
|---|---|
| Tipo | Encontrada |
| Especie | Gato |
| Nombre de la mascota | Sin nombre |
| Departamento / Municipio | Tarija / Tarija |
| Zona | Barrio Las Panosas, cerca del mercado Campesino |
| Fecha | la de hoy |
| Teléfono de contacto | 76407251 |

Descripción:

> Gato crema atigrado de pelo corto, adulto y muy manso. Apareció en la
> puerta de nuestra casa sin collar y parece acostumbrado a vivir con
> personas. Lo estamos cuidando mientras buscamos a su familia.

**Errores que se pueden probar:** descripción `Perro perdido` (al menos 20
caracteres), sin zona, sin fecha, teléfono `4407251`.

---

## 8. Denuncias (botón "Reportar contenido")

Los motivos posibles son: Información falsa o engañosa, Refugio o
establecimiento inexistente, Indicios de maltrato animal, Contenido
inapropiado, Posible estafa y Otro. La observación lleva al menos 15
caracteres.

| Qué se denuncia | Motivo | Observación |
|---|---|---|
| Tienda Acuario y Croquetas | Posible estafa | Ver 8.a |
| Refugio Patas de Barro | Indicios de maltrato animal | Ver 8.b |
| Mascota Tito | Contenido inapropiado | Ver 8.c (para desestimar) |

**8.a**

> Me pidieron un adelanto por transferencia para reservar una pecera y
> después dejaron de responder los mensajes. En la dirección publicada no
> encontré la tienda.

**8.b**

> Pasé por el refugio y vi varios gatos en una sala sin ventilación y con
> los platos de agua vacíos. Pido que alguien revise las condiciones.

**8.c**

> La foto de la tortuga parece sacada de internet y no de un animal real
> del refugio.

---

## 9. Administración (cuenta Admin)

| Acción | Dónde | Texto |
|---|---|---|
| Verificar los tres refugios nuevos | Pendientes de verificar → cada refugio → "Verificar refugio" | — |
| Rechazar un refugio | Refugios → ficha pendiente → "Rechazar solicitud" | Ver 9.a |
| Verificar un establecimiento | Pendientes de verificar → "Verificar establecimiento" | — |
| Rechazar un establecimiento | Establecimientos → "Rechazar solicitud" | Ver 9.b |
| Atender la denuncia 8.a | Denuncias → "Marcar como atendida" | Ver 9.c |
| Atender la denuncia 8.b | Denuncias → "Marcar como atendida" | Ver 9.d |
| Desestimar la denuncia 8.c | Denuncias → "Desestimar" | Ver 9.e |
| Suspender una cuenta | Refugios o Establecimientos → "Gestionar" → "Suspender cuenta…" | Ver 9.f |
| Reactivar la cuenta | Filtro Visibilidad = "Cuenta suspendida" → "Reactivar" | — |
| Retirar una publicación | Mascotas → Zafiro → "Retirar publicación" | confirmar, luego "Reactivar" |
| Agregar una especie | Especies → Nombre: `Hurón` → "Agregar especie" | luego "Deshabilitar" |
| Especie inválida | Especies → Nombre: `Pe` | Debe pedir al menos 3 caracteres |
| Reporte | Reportes → desde el primer día del mes hasta hoy → "Actualizar datos" → "Descargar CSV" | — |

**9.a Rechazo de refugio**

> La foto y la dirección no permiten confirmar que el refugio funciona en
> ese lugar. Agrega una referencia cercana y un teléfono fijo, y vuelve a
> enviar la solicitud.

**9.b Rechazo de establecimiento**

> Falta el horario completo y la dirección no coincide con la ubicación
> marcada en el mapa. Corrige los datos y vuelve a enviar.

**9.c Resolución de la denuncia 8.a**

> Se comprobó que la dirección publicada no corresponde a una tienda. Se
> suspendió la cuenta del establecimiento hasta que presente datos
> verificables.

**9.d Resolución de la denuncia 8.b**

> Se pidió al refugio fotos actuales de las salas y se coordinó una visita.
> Se mantiene la publicación mientras se revisa el caso.

**9.e Desestimación de la denuncia 8.c**

> Se verificó con el refugio que la tortuga está en sus instalaciones. No
> corresponde ninguna medida.

**9.f Motivo de suspensión**

> Cobro de adelantos sin entregar los productos, comprobado a partir de
> una denuncia.

---

## 10. Perfil y contraseña

| Pantalla | Cuenta | Cambio |
|---|---|---|
| Mi perfil | Lucía | Teléfono `74913827`; Departamento / Municipio La Paz / El Alto |
| Mi perfil | Diego | Teléfono `75628402`; Departamento / Municipio Santa Cruz / Warnes |
| Recuperar contraseña | sin sesión | `lucia-prueba1@redhuella.test` (no llega ningún correo: el dominio es de prueba; se comprueba solo el mensaje en pantalla) |

---

## 11. Después de probar

Para no dejar datos de prueba visibles en el sistema publicado:

- las mascotas registradas se **dan de baja** desde "Mis mascotas";
- los refugios y establecimientos nuevos se **rechazan** (o, si se
  verificaron, se suspende la cuenta);
- las alertas se marcan como **resueltas**;
- las especies agregadas se **deshabilitan**.

Nada se borra: el sistema usa borrado lógico, así que todo queda en el
historial y en los reportes.
