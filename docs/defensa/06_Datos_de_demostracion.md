# Red Huella — Datos de demostración

Registro de los datos ficticios cargados en el proyecto publicado para la
defensa y el manual en video. Ninguna organización, persona, teléfono o
correo corresponde a una entidad real.

## Conjunto cargado

La carga anterior se respaldó antes de sustituirla. Se retiraron 59 documentos operativos y 18 cuentas de acceso anteriores. Se conservaron los catálogos territoriales y de especies. La especie duplicada Hamster quedó inactiva, conservando Hámster y sus referencias.

El nuevo conjunto contiene 32 cuentas, 12 refugios, 30 mascotas, 12 establecimientos, 8 solicitudes, 6 favoritos, 8 avisos, 6 alertas y 1 denuncia ficticia. Cubre 12 municipios de los nueve departamentos. Hay 67 fotografías distintas alojadas en Cloudinary, seleccionadas de Pexels y Unsplash y revisadas visualmente. Las 30 mascotas tienen al menos dos fotografías distintas; se utilizan ejemplares parecidos cuando no se pudo confirmar el mismo animal. Algunas imágenes se comparten entre fichas ilustrativas.

No son entidades reales. Los teléfonos son aleatorios de ocho dígitos con prefijos 74, 75 o 76, sin titularidad verificada; no deben contactarse. Los puntos representan referencias públicas urbanas para la demostración. Los correos reservados redhuella.test no reciben mensajes. Los accesos y el respaldo están separados de los materiales entregables y del repositorio.

## Contactos, ubicaciones y fotografías

Las 32 cuentas de demostración usan la contraseña definida por el responsable. La contraseña y el listado de cuentas solo están en el archivo privado de accesos; no se incluyen en Git.

Los contactos tienen ocho dígitos y empiezan por 74, 75 o 76. Son valores aleatorios de ejemplo, sin verificar titularidad. No llamar ni contactar esos números.

Las ubicaciones usan puntos de referencia públicos de las ciudades. Los refugios y servicios siguen siendo ficticios y los horarios son propuestos para la demostración, no horarios verificados de entidades reales.

Cada mascota dispone de una galería con al menos dos fotografías distintas. Son imágenes ilustrativas: se han usado ejemplares similares cuando no se pudo confirmar que fueran el mismo animal. Las fuentes y licencias están en el manifiesto de fotografías.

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

Cada una tiene dos fotografías de Wikimedia Commons con licencia libre,
revisadas una por una (créditos en `pruebas/fotos-demo/CREDITOS.md`). Se
publican con `npm run publicar:demo`, que entra con la cuenta de cada
refugio y crea la mascota igual que la pantalla "Mis mascotas": las reglas
de Firestore se aplican como a cualquier usuario. Si se ejecuta dos
veces, no duplica.

Las fotos para registrar mascotas y alertas **en vivo** durante la
defensa (Tobi, Michi, Rayo y un gato encontrado) están en
`pruebas/fotos-demo/en-vivo/`, y los valores de cada formulario en el
documento 08.

## Razas

Las 30 mascotas del primer lote se publicaron con raza "Sin
especificar". `pruebas/razas-demo.json` asigna a cada una una raza
elegida mirando su primera foto; casi todas son mestizas, con el cruce
que se nota en la imagen (por ejemplo, "Mestiza (cruce de pastor
alemán)" o "Mestizo siamés"), porque es lo habitual en un refugio.
Se aplican con `npm run razas:demo`, que entra con la cuenta de
administración: según las reglas, el administrador puede editar
cualquier mascota, incluidas las del refugio suspendido de Montero. Solo
cambia la raza, y solo si está vacía o dice "Sin especificar".

## Estado de publicación

- El primer lote (30 mascotas) está en el proyecto publicado.
- El segundo lote (10 mascotas) se publicó con `npm run publicar:demo`
  el 29-11-2026.
- Las razas del primer lote se completan con `npm run razas:demo`.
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
