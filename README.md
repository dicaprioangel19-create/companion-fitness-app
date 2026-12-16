# Impulso — Acompañante de entrenamiento

Primera versión funcional de la aplicación. Está construida como una PWA sencilla (HTML, CSS y JavaScript), sin instalación de dependencias.

## Qué incluye

- Panel de inicio con resumen de sesiones, racha y tiempo entrenado.
- Importación de rutinas desde texto, revisión y edición antes de guardar.
- Constructor de rutinas con días, ejercicios, series, repeticiones, tiempo, descanso e instrucciones.
- Entrenamiento guiado con temporizador, descanso, pausa/reanudación, navegación y registro antes/después.
- Historial de sesiones completas y parciales.
- Reportes exportables para copiar o descargar y compartir manualmente con ChatGPT.
- Programador de recordatorios con fecha, hora y repetición diaria, semanal, quincenal o mensual.
- Registro de medidas y fotografías de evolución.
- Persistencia local en el navegador y exportación de respaldo JSON.

## Cómo abrirlo en VS Code

1. Descomprime la carpeta del proyecto.
2. Abre VS Code y elige **File > Open Folder** (Archivo > Abrir carpeta).
3. Selecciona la carpeta `companion-fitness-app`.
4. Para probarlo, abre `index.html` en un navegador. Para probar la instalación PWA y el almacenamiento sin conexión, sirve la carpeta desde un servidor local. En VS Code puedes usar la extensión **Live Server**: clic derecho en `index.html` > **Open with Live Server**.

## Cómo subirlo a GitHub

1. Crea un repositorio nuevo en GitHub.
2. En VS Code abre la terminal integrada: **Terminal > New Terminal**.
3. Ejecuta estos comandos dentro de la carpeta del proyecto (sustituye la URL por la de tu repositorio):

```bash
git init
git add .
git commit -m "Primera versión de Impulso"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

## Importante: límites de esta primera versión

- Los datos se guardan en el navegador/dispositivo. Si borras los datos del navegador, puedes perderlos; usa **Exportar datos** para guardar un respaldo.
- Los recordatorios se comprueban mientras la aplicación está abierta. Las notificaciones del navegador pueden requerir permiso y no equivalen todavía a una alarma fiable del sistema operativo cuando la app está cerrada. Para eso se necesitará una fase posterior con notificaciones push o una app móvil nativa.
- La zona de demostración del ejercicio es un marcador visual; la biblioteca de videos/animaciones reales y sus recursos licenciados se incorporarán en la siguiente etapa.
- El reporte se comparte manualmente con ChatGPT; la aplicación no envía información automáticamente ni tiene conexión directa con la cuenta de ChatGPT.
- La importación acepta el formato de texto mostrado en la pantalla. Se puede ampliar el analizador según el formato exacto que usemos para exportar planes desde ChatGPT.

## Privacidad

No se usa una base de datos remota ni se suben registros o fotografías. Todo permanece en el almacenamiento local del navegador hasta que el usuario exporta un archivo.
