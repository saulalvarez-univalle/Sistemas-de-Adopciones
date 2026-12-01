# Red Huella para Android

Aplicación Android nativa en Kotlin y Jetpack Compose para personas que quieren adoptar. Conserva la identidad visual de Red Huella y usa las mismas colecciones de Cloud Firestore que la web.

## Funciones

- Explorar mascotas disponibles y en proceso, ver sus fichas y fotos.
- Consultar refugios verificados.
- Explorar tarjetas de refugios con el botón **Ver más**, que abre una ficha separada con descripción, imagen, dirección, municipio, departamento, horarios, contacto, ubicación y mascotas publicadas. Desde la ficha se puede llamar, abrir WhatsApp y usar **Ver ubicación** para consultar un mapa OpenStreetMap con un marcador dentro de la app.
- Consultar **Alertas → Mascotas perdidas**, con avisos activos de mascotas perdidas y encontradas, fotos, zona, fecha del suceso y un botón para llamar al contacto. Las alertas se publican desde la web.
- Recibir notificaciones que abren **Mascotas perdidas**. La primera lectura de Firestore fija la referencia inicial. Las publicaciones posteriores se detectan en tiempo real con la app abierta y mediante WorkManager en segundo plano, con un intervalo de 15 minutos sujeto a la programación de Android. Android 13 o superior requiere autorizar las notificaciones.
- Crear e iniciar sesión únicamente con una cuenta de adoptante.
- Enviar una solicitud con los datos que revisa el sistema web. En la app móvil solo se permite una solicitud pendiente o aprobada a la vez.
- Consultar el estado y la respuesta del refugio en tiempo real, y cancelar una solicitud pendiente.
- No incluye formularios de refugio/servicio ni funciones administrativas. Los botones de **Mi cuenta** abren el registro web para esos tipos de cuenta.
- En el registro web se elige el rol **Albergue/Refugio** o **Servicio**; la app móvil conserva el rol adoptante.
- El botón Atrás de Android vuelve a la pantalla anterior, regresa al catálogo o minimiza la app sin cerrar la sesión.

## Abrir y ejecutar

1. En Android Studio, selecciona **Open** y abre la carpeta `android/` del repositorio.
2. Selecciona JDK 17 o el JBR incluido en Android Studio como JDK de Gradle. Instala Android SDK 36 y espera a que termine la sincronización.
3. Selecciona un emulador o conecta un teléfono con depuración USB y pulsa **Run**. La app requiere Internet para sincronizar datos y cargar el mapa.

Desde `android/`, con `JAVA_HOME` apuntando al JDK, ejecuta:

```bash
./gradlew assembleDebug
```

El APK se genera en `app/build/outputs/apk/debug/app-debug.apk`.

## Firebase compartido con la web

La app usa el mismo proyecto de Firebase que la web (`sistema-de-adopciones-e8cf4`). Se inicializa con `FirebaseOptions` y los valores públicos del proyecto, por eso no necesita un archivo `google-services.json`. Lee `mascotas`, `albergues` y `alertas_perdidas`, crea perfiles en `users` con el rol `Adoptante` y guarda solicitudes en `solicitudes_adopcion` con los mismos campos que la web. La seguridad la imponen las reglas de Firestore del repositorio.

## Compatibilidad

- Paquete Android: `com.redhuella.android`
- Android mínimo: 6.0 / API 23
- SDK objetivo: API 36
- JDK: 17
- Firebase Authentication y Cloud Firestore
- Android Gradle Plugin: 8.13.2
- Gradle: 8.13
- Kotlin: 2.4.21
- Compose BOM: 2025.12.01
- Firebase BOM: 34.16.0
