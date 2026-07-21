# Trazo

Cuestionario conductual estático, responsive e instalable como PWA. No envía ni almacena respuestas fuera del dispositivo.

## Ejecutar localmente

```powershell
python -m http.server 8080
```

Abre `http://localhost:8080`. Para comprobar el cálculo:

```powershell
node test.scoring.js
```

## Obtener una APK sin Android Studio

1. Publica esta carpeta en una URL HTTPS (GitHub Pages sirve para este repositorio).
2. Abre [PWABuilder](https://www.pwabuilder.com/), pega la URL publicada y elige **Package for stores → Android**.
3. Descarga el paquete Android generado. PWABuilder entrega el proyecto empaquetado y los artefactos de firma; guarda la clave en un lugar seguro para futuras actualizaciones.
4. Añade el archivo `.well-known/assetlinks.json` que PWABuilder genera al sitio publicado para que Android verifique la relación con la web.

También se puede generar por terminal con `@bubblewrap/cli`; toma `manifest.webmanifest` como entrada y descarga sus herramientas Android sin requerir Android Studio.
