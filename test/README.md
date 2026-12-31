# Aula de test

Desde la raíz del repositorio ejecuta `python3 -m http.server 8000` y abre http://localhost:8000/test.html. La aplicación carga módulos y JSON por HTTP. GitHub Pages los sirve directamente.

## Contenido

Edita los archivos de datos en `datos/`. Cada pregunta tiene id único, unidad (cadena), tema, pregunta, cuatro respuestas, correcta (índice de 0 a 3) y explicacion. Conserva el orden si la explicación cita letras. Cada examen elige una variante por enunciado.

Para añadir una asignatura crea su JSON siguiendo el modelo existente y añade al final de asignaturas.json su nombre, archivo, unidades y total. Actualiza los recuentos al modificar el banco. Conserva el orden del catálogo porque el historial usa la posición de cada asignatura en localStorage.uaxTests.

## Mantenimiento

El diseño está en css/estilos.css. En js/ encontrarás la navegación y las vistas en app.js, las ilustraciones en interfaz.js, la carga en preguntas.js, la selección aleatoria en examen.js y la persistencia en historial.js.

Prueba en móvil y escritorio la selección de unidades, una respuesta errónea, la repetición de fallos y el historial tras recargar.
