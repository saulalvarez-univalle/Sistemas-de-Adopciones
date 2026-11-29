# Red Huella - Revisión integrada y datos de presentación

## Resultado comprobado

Se contrastaron el código de main, los entregables previos, el chat de trabajo y el sitio publicado. La carga anterior se respaldó antes de sustituirla. Se retiraron 59 documentos operativos y 18 cuentas de acceso anteriores. Se conservaron los catálogos territoriales y de especies. La especie duplicada Hamster quedó inactiva, conservando Hámster y sus referencias.

El nuevo conjunto contiene 32 cuentas, 12 refugios, 30 mascotas, 12 establecimientos, 8 solicitudes, 6 favoritos, 8 avisos, 6 alertas y 1 denuncia ficticia. Cubre 12 municipios de los nueve departamentos. Hay 67 fotografías distintas alojadas en Cloudinary, seleccionadas de Pexels y Unsplash y revisadas visualmente. Las 30 mascotas tienen al menos dos fotografías distintas; se utilizan ejemplares parecidos cuando no se pudo confirmar el mismo animal. Algunas imágenes se comparten entre fichas ilustrativas.

No son entidades reales. Los teléfonos son aleatorios de ocho dígitos con prefijos 74, 75 o 76, sin titularidad verificada; no deben contactarse. Los puntos representan referencias públicas urbanas para la demostración. Los correos reservados redhuella.test no reciben mensajes. Los accesos y el respaldo están separados de los materiales entregables y del repositorio.

## Hallazgos adicionales y preparación de código

| Hallazgo | Cambio candidato |
|---|---|
| Solicitud y mascota se aprobaban mediante escrituras separadas | Transacción con reserva y solicitudAprobadaId |
| El cierre podía quedar a medias entre mascota, solicitudes y avisos | Cierre de las pendientes y avisos en la misma transacción |
| Cuenta suspendida aún podía marcar avisos o eliminar favoritos por API | cuentaActiva en esas reglas |
| Los filtros de refugios mostraban códigos de municipio | Etiquetas de los catálogos |
| El inicio no llevaba directamente a perros o gatos disponibles | Accesos al catálogo con filtro por especie |
| El mapa no reajustaba su vista al cambiar filtros | fitBounds o setView según los resultados |
| Se ofrecía retirar o reactivar animales ligados a adopciones | Validación y acciones deshabilitadas |
| Hamster y Hámster podían duplicarse | Comparación sin tildes ni espacios accidentales |
| Android ignoraba refugios suspendidos y mostraba IDs como especies | Filtrado y nombres de catálogo en la copia candidata |

## Evidencia y límites

- Compilación web ejecutada correctamente.
- Lint: 27 errores y 1 advertencia, iguales a la línea base. No se desactivaron reglas para ocultarlos.
- 32 de 32 cuentas nuevas autenticaron correctamente. Una cuenta tiene perfil suspendido para demostrar la moderación.
- 8 comprobaciones del servicio real ejecutadas con las cuentas ficticias: solicitud, duplicado, concurrencia, reserva, desistimiento, concreción, cierre de otra pendiente y aviso al destinatario. Los datos de esas pruebas se retiraron y Luna volvió a Disponible.
- 43 de 43 casos de las reglas candidatas aprobados en el simulador oficial, sin publicarlas.
- La suite local quedó actualizada a 58 casos, pero no se volvió a ejecutar por la restricción del servidor local de este entorno.
- El navegador mostró el nuevo directorio, el acceso Admin y contadores de 2 pendientes, 1 denuncia, 23 mascotas públicas y 1 adopción.
- No se generó un APK nuevo ni se ejecutó en un teléfono. No se grabó el manual de usuario.

## Estado de publicación

Los nuevos datos ya están en el sitio existente. La nueva web y las reglas de esta revisión siguen pendientes de publicación. La revisión automática bloqueó el intento de desplegar porque existía una instrucción anterior de no publicar durante la auditoría. Se necesita autorización específica para subir la rama, integrar el Pull Request y desplegar cliente y reglas.

## Referencias consultadas

- Petfinder, directorio de refugios por ubicación y nombre: https://www.petfinder.com/animal-shelters-and-rescues/search/
- Adopt a Pet, búsqueda, filtros y contacto con el refugio: https://www.adoptapet.com/using-our-site
- PetRescue, perfil del adoptante y envío de consultas: https://support.petrescue.com.au/article/128-how-to-send-an-enquiry-for-a-pet
- RescueGroups, roles y permisos: https://rescuegroups.org/services/services-comparison/
- Firebase, transacciones: https://firebase.google.com/docs/firestore/manage-data/transactions
- Firebase, pruebas de reglas sin publicación: https://firebase.google.com/docs/reference/rules/rest/v1/projects/test
- Fotografías y licencia: https://www.pexels.com/license/

Se consultaron páginas y documentación públicas. No se inspeccionaron paneles privados de las plataformas de referencia. Las propuestas administrativas son decisiones adaptadas a Red Huella.
