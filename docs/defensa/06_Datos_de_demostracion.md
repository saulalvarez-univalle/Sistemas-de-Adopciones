# Red Huella — Datos de demostración

Registro de los datos ficticios cargados en el proyecto publicado para la
defensa y el manual en video. Ninguna organización, persona, teléfono o
correo corresponde a una entidad real.

## Conjunto cargado

La carga anterior se respaldó antes de sustituirla. Se retiraron 59 documentos operativos y 18 cuentas de acceso anteriores. Se conservaron los catálogos territoriales y de especies. La especie duplicada Hamster quedó inactiva, conservando Hámster y sus referencias.

El nuevo conjunto contiene 32 cuentas, 12 refugios, 30 mascotas, 12 establecimientos, 8 solicitudes, 6 favoritos, 8 avisos, 6 alertas y 1 denuncia ficticia. Cubre 12 municipios de los nueve departamentos. Hay 67 fotografías distintas alojadas en Cloudinary, seleccionadas de Pexels y Unsplash y revisadas visualmente. Tras la corrección descrita más abajo, cada mascota muestra solo fotos del mismo animal (o de uno casi idéntico) y ninguna foto se repite entre mascotas.

No son entidades reales. Los teléfonos son aleatorios de ocho dígitos con prefijos 74, 75 o 76, sin titularidad verificada; no deben contactarse. Los puntos representan referencias públicas urbanas para la demostración. Los correos reservados redhuella.test no reciben mensajes. Los accesos y el respaldo están separados de los materiales entregables y del repositorio.

## Contactos, ubicaciones y fotografías

Las 32 cuentas de demostración usan la contraseña definida por el responsable. La contraseña y el listado de cuentas solo están en el archivo privado de accesos; no se incluyen en Git.

Los contactos tienen ocho dígitos y empiezan por 74, 75 o 76. Son valores aleatorios de ejemplo, sin verificar titularidad. No llamar ni contactar esos números.

Las ubicaciones usan puntos de referencia públicos de las ciudades. Los refugios y servicios siguen siendo ficticios y los horarios son propuestos para la demostración, no horarios verificados de entidades reales.

Son imágenes ilustrativas. Cuando no había otra foto del mismo animal, la mascota quedó con una sola foto en vez de mezclar animales distintos. Las fuentes y licencias están en el manifiesto de fotografías.

## Mascotas de las especies que faltaban

Las 30 mascotas cargadas son perros (19), gatos (9) y conejos (2). Para
que el catálogo muestre las siete especies activas se preparó un segundo
lote de 10 mascotas ficticias (`pruebas/mascotas-demo.json`):

| Nombre | Especie | Refugio |
|---|---|---|
| Nieve | Conejo | Colitas del Valle (Tiquipaya) |
| Pimienta | Gato | Colitas del Valle (Tiquipaya) |
| Pico | Ave doméstica | Huellas del Illimani (La Paz) |
| Lima | Ave doméstica | Bajo el Tajibo (Santa Cruz) |
| Peluche | Cobayo | Patitas de la Llajta (Cochabamba) |
| Galleta | Cobayo | Abrigo de Plata (Potosí) |
| Maní | Hámster | Huellas de la Ciudad Blanca (Sucre) |
| Bolita | Hámster | Patitas del Sajama (Oruro) |
| Jade | Reptiles | Colitas del Guadalquivir (Tarija) |
| Draco | Reptiles | Huellas del Mamoré (Trinidad) |

Cada una tiene una o dos fotografías de Wikimedia Commons con licencia libre (Jade quedó con una),
revisadas una por una (créditos en `pruebas/fotos-demo/CREDITOS.md`). Se
publican con `npm run publicar:demo`, que entra con la cuenta de cada
refugio y crea la mascota igual que la pantalla "Mis mascotas": las reglas
de Firestore se aplican como a cualquier usuario. Si se ejecuta dos
veces, no duplica.

Las fotos para registrar mascotas y alertas **en vivo** durante la
defensa (Tobi, Michi, Rayo y un gato encontrado) están en
`pruebas/fotos-demo/en-vivo/`, y los valores de cada formulario en el
documento 08.

## Corrección de fotos y razas

Una auditoría de las fotos publicadas (revisada mascota por mascota, y
contrastada con una revisión independiente hecha con Codex) encontró que
29 de las 30 mascotas del primer lote (todas menos Kiwi) mezclaban fotos de animales
distintos, y que muchas fotos estaban repetidas en varias mascotas. Las
30 tenían, además, raza "Sin especificar".

`pruebas/correcciones-demo.json` deja en cada mascota solo las fotos del
mismo animal:

- Mochi y Nala conservan dos fotos del mismo perro (se quitó la primera,
  que era de otro).
- Sol conserva la primera y la tercera, que muestran al mismo tipo de
  perro.
- Kiwi y las mascotas del segundo lote quedan como estaban, salvo Jade,
  que pierde la segunda foto (era otra tortuga).
- Pipa pasa a Hembra: su pelaje tricolor es casi siempre de hembra.
- Las demás quedan con una sola foto, la principal.

La raza es simple: el nombre de la raza solo cuando se ve claramente
(Golden retriever, Labrador retriever, Bóxer, Belier, Abisinio, etc.);
en los demás casos, Mestizo o Mestiza, sin detallar cruces.

Se aplica con `npm run corregir:demo`, que entra con la cuenta de
administración: según las reglas, el administrador puede editar
cualquier mascota, incluidas las del refugio suspendido de Montero. Solo
toca los campos `raza` y `fotosUrls`.

## Estado de publicación

- El primer lote (30 mascotas) está en el proyecto publicado.
- El segundo lote (10 mascotas) se publicó con `npm run publicar:demo`
  el 29-11-2026.
- Fotos y razas se corrigen con `npm run corregir:demo`.
- El código de `main` (Pull Request #6) está desplegado.

## Referencias consultadas

- Petfinder, directorio de refugios por ubicación y nombre: https://www.petfinder.com/animal-shelters-and-rescues/search/
- Adopt a Pet, búsqueda, filtros y contacto con el refugio: https://www.adoptapet.com/using-our-site
- PetRescue, perfil del adoptante y envío de consultas: https://support.petrescue.com.au/article/128-how-to-send-an-enquiry-for-a-pet
- RescueGroups, roles y permisos: https://rescuegroups.org/services/services-comparison/
- Firebase, transacciones: https://firebase.google.com/docs/firestore/manage-data/transactions
- Firebase, pruebas de reglas sin publicación: https://firebase.google.com/docs/reference/rules/rest/v1/projects/test
- Fotografías y licencia: https://www.pexels.com/license/

Se consultaron páginas y documentación públicas. No se inspeccionaron paneles privados de las plataformas de referencia. Las propuestas administrativas son decisiones adaptadas a Red Huella.
