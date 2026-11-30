# Guion del manual de usuario en video — Sistema web Red Huella

> **Estado:** guion preparado. **El video todavía no existe**: hay que
> grabarlo y editarlo siguiendo este documento.

- **Duración estimada:** 18 a 22 minutos, en 9 capítulos que también
  pueden subirse por separado.
- **Grabación:** pantalla de la laptop a 1920 × 1080 y pantalla del celular
  con su grabador nativo. Voz en off de quien graba cada capítulo.
- **Sistema que se graba:** el hosteado
  (`https://sistema-de-adopciones-e8cf4.web.app`), con cuentas de demo y
  datos ficticios. No deben verse correos, teléfonos ni nombres reales.
  Las notificaciones personales del celular, desactivadas.
- **Datos que se escriben:** los del documento 10, "Datos para pruebas"
  (en la entrega, carpeta `06 Datos para pruebas`, con sus fotos en
  `Fotos/`). Son distintos de los que se crean en la defensa (documento
  08), para no repetir correos ni nombres.
- **Diferencia con la defensa:** la defensa muestra cada función una vez y
  en poco tiempo. El video recorre además lo que en la defensa solo se
  menciona: recuperar contraseña, perfil, cancelar una solicitud, alerta de
  mascota encontrada, registro completo de un refugio, rechazos y
  desestimación de denuncias.

---

## Reparto

| Capítulo | Graba y narra | Dispositivo |
|---|---|---|
| 0. Presentación del sistema | Saúl | Laptop |
| 1. Visitante | Yubidsa | Laptop |
| 2. Crear cuenta e iniciar sesión | Yubidsa | Laptop |
| 3. Adoptante en la web | Yubidsa | Laptop |
| 4. Parte móvil: PWA y app Android | Yubidsa | Celular |
| 5. Refugio | Saúl | Laptop |
| 6. Establecimiento de servicios | Saúl | Laptop |
| 7. Administración | Saúl | Laptop |
| 8. Superusuario y cierre | Saúl | Laptop |

---

## Capítulo 0 · Presentación (Saúl, 1 min)

**Debe verse:** la página de inicio del sistema hosteado.

**Narración:**

- Qué es Red Huella.
- Para quién es.
- Los roles del sistema.
- Cómo está organizado el video.

---

## Capítulo 1 · Visitante (Yubidsa, 3 min)

1. **Inicio:** recorrer las secciones de la página y "Nosotros".
2. **Adoptar:**
   - aplicar cada filtro (departamento, municipio, especie, edad, tamaño y
     sexo) y luego "Limpiar filtros";
   - recorrer las siete especies: Perro, Gato, Conejo, Cobayo (Peluche,
     Galleta), Hámster (Maní, Bolita), Ave doméstica (Pico, Lima) y
     Reptiles (Jade, Draco);
   - mostrar el contador "coinciden con tu búsqueda".
3. **Ficha de una mascota** (Nieve, que tiene dos fotos): galería de fotos, datos, refugio, estado
   (Disponible o En proceso) y botón "Reportar contenido".
4. **Refugios:** filtro por zona, tarjeta con teléfono (se puede tocar
   para llamar), horario, "Ver ubicación" y mascotas del refugio.
5. **Servicios:** filtro por categoría, mapa con marcadores y "Cómo
   llegar".
6. **Perdidas:** muro de alertas y filtros.
7. **Acción protegida:** tocar "Solicitar adopción" o "♡" sin cuenta.
   Debe verse el mensaje que pide iniciar sesión.
8. **Página no encontrada:** escribir una dirección que no existe (por
   ejemplo `/mascotas-perdidas`) y mostrar la página con el enlace de
   regreso.

---

## Capítulo 2 · Cuenta (Yubidsa, 2 min)

1. **Crear una cuenta de Adoptante** (Diego, sección 1 del documento
   10, con el sufijo `video`):
   - completar el formulario y mostrar las validaciones (correo inválido,
     celular de 4 dígitos, contraseña corta);
   - el registro no pide ubicación: departamento y municipio se completan
     después en "Mi perfil" (mostrarlo en el punto 6 del capítulo 3).
2. **Iniciar sesión:** mostrar el error de una contraseña incorrecta y
   luego el ingreso correcto.
3. **Recuperar la contraseña:** con `ana@redhuella.test`, mostrar la
   pantalla y el mensaje. El correo no llega porque el dominio `.test` no
   recibe mensajes.
4. **Menú de usuario:** accesos del rol, notificaciones y cerrar sesión.

---

## Capítulo 3 · Adoptante en la web (Yubidsa, 3 min)

1. **Favoritos:** guardar a Pico y a Nieve, verlas en "Favoritos" y quitar
   una.
2. **Solicitar adopción:**
   - completar la ficha de evaluación y mostrar el error si falta el
     compromiso de tenencia responsable;
   - enviar.
3. **Mis solicitudes:**
   - estados posibles y respuesta del refugio;
   - "Cancelar solicitud" mientras está Pendiente (Ana solicita a Nieve y
     la cancela);
   - intentar solicitar otra vez la misma mascota, con el aviso y el
     enlace a Mis solicitudes.
4. **Notificaciones:** marcar como leída y "marcar todas".
5. **Mis adopciones:** historial de las adopciones concretadas (grabar
   esto después del capítulo 5).
6. **Perfil:** editar el teléfono, el departamento y el municipio (datos
   de la sección 10 del documento 10) y la foto.
7. **Alertas:** publicar la del gato encontrado y marcarla
   como resuelta (sección 7.b del documento 10).
8. **Reportar contenido** sobre un refugio (sección 8 del documento 10).

---

## Capítulo 4 · Parte móvil (Yubidsa, 3 min)

1. **PWA:**
   - desde Chrome en Android, "Instalar aplicación";
   - mostrar el ícono en la pantalla de inicio;
   - abrirla a pantalla completa;
   - explicar que es el mismo sistema web, con todos sus roles.
2. **App Android para adoptantes:**
   - registro e inicio de sesión (solo para cuentas de adoptante; mostrar
     el mensaje que aparece si entra una cuenta de refugio);
   - catálogo con búsqueda por nombre o especie, y lista de refugios (la
     ficha de refugio con llamada, WhatsApp y mapa solo está en la rama de
     Yubidsa; grabarla después de integrarla);
   - enviar una solicitud;
   - ver cómo cambia el estado en tiempo real cuando el refugio responde
     (coordinar con Saúl, que responde desde la web);
   - cancelar una solicitud pendiente.
3. **Decir explícitamente:** la app Android no incluye funciones de
   refugio ni de administración; esas se usan en el sistema web.

---

## Capítulo 5 · Refugio (Saúl, 4 min)

1. **Registro del refugio** con una cuenta nueva de tipo Refugio
   (Refugio Patas de Barro, secciones 1 y 2.c del
   documento 10):
   - completar los datos y marcar la ubicación en el mapa;
   - la imagen es opcional: se sube a Cloudinary o se pega un enlace.
   - Mostrar el estado "Pendiente de verificación" y que todavía no
     aparece en público.
2. Después de la verificación (capítulo 7), **"Mis mascotas"**:
   - registrar una mascota con fotos (Gaspar o Greta, sección 4
     del documento 10);
   - editarla;
   - cambiar entre Disponible y No disponible;
   - mostrar que "En proceso" y "Adoptada" aparecen como "ver solicitud";
   - dar de baja con confirmación.
3. **Solicitudes recibidas:**
   - filtrar por mascota y ver los datos del solicitante;
   - rechazar con motivo (sin motivo, muestra error);
   - aprobar: la mascota pasa a En proceso y otra solicitud sobre ella
     queda en espera;
   - "La adopción no se concretó" con motivo: la mascota vuelve a
     Disponible;
   - aprobar y "Registrar adopción concretada": la mascota pasa a
     Adoptada y las demás solicitudes se cierran.
4. **Notificaciones** del refugio (verificación y respuestas).

---

## Capítulo 6 · Establecimiento de servicios (Saúl, 1 min 30 s)

1. Registrar el establecimiento (Tienda Acuario y Croquetas, secciones
   1 y 3.b del documento 10): categoría, servicios ofrecidos, horarios, teléfono de
   emergencias y ubicación.
2. Estado "Pendiente".
3. Una vez verificado, mostrarlo en el directorio y en el mapa.

---

## Capítulo 7 · Administración (Saúl, 4 min)

1. **Panel:** qué significa cada indicador y a dónde lleva.
   - "Pendientes de verificar" abre la bandeja conjunta de refugios y
     establecimientos.
   - "Mascotas publicadas" cuenta solo las visibles en el catálogo.
   - Las herramientas están agrupadas: Verificación y moderación,
     Supervisión, Catálogos del sistema.
   - Todas las pantallas internas tienen arriba el mismo enlace
     "← Panel administrativo" (o "← Mi panel" en las demás cuentas).
2. **Gestión de refugios:**
   - filtros por estado, visibilidad y departamento;
   - ficha completa con el responsable;
   - verificar;
   - rechazar o retirar la verificación con motivo (textos de la sección
     9 del documento 10);
   - "Ver sus mascotas en supervisión".
3. **Desde la tarjeta pública:** "Gestionar" abre la misma ficha.
4. **Suspender:**
   - leer en voz alta el efecto que explica la pantalla y escribir el
     motivo;
   - confirmar y mostrar la confirmación;
   - mostrar que el refugio desaparece del público y que el enlace
     directo a una de sus mascotas no se abre.
5. **Reactivar:** filtro "Cuenta suspendida", luego "Reactivar" y
   confirmar.
6. **Gestión de establecimientos:** mismo flujo, en breve.
7. **Moderación:** atender una denuncia con su resolución y suspender al
   responsable; desestimar otra con su fundamento (sección 9 del documento 10).
8. **Supervisión de solicitudes:** filtros por estado y por refugio.
   Aclarar que es solo lectura.
9. **Supervisión de mascotas:** retirar y devolver una publicación.
10. **Especies:** agregar una especie de prueba (por ejemplo "Pez"), ver que aparece al registrar una
    mascota, y deshabilitarla.
11. **Reportes:** rango de fechas y descarga en CSV.

---

## Capítulo 8 · Superusuario y cierre (Saúl, 1 min)

1. **Catálogos base:** carga inicial de departamentos, municipios y
   especies.
2. **Roles:** no hay pantalla para cambiarlos. El superusuario los cambia
   en la consola de Firebase, y las reglas impiden que un Admin lo haga.
   Mostrar la consola solo si no se ve ningún dato personal real.
3. **Cierre:**
   - resumen del ciclo;
   - enlace al sistema y al repositorio;
   - créditos del equipo.

---

## Lista de control antes de grabar

- [ ] La versión nueva está desplegada (las reglas también).
- [ ] Las cuentas de demo son ficticias, y no se ve ningún dato personal
      real.
- [ ] Las notificaciones del sistema operativo están silenciadas y las
      pestañas no relacionadas, cerradas.
- [ ] Zoom del navegador al 110 % para que se lea en el video.
- [ ] Cada capítulo empieza con un título en pantalla: "Rol: Adoptante",
      etc.
