# Cómo actualizar el sitio

Este sitio es estático: no usa base de datos ni tiene un panel de administración. Tú agregas el contenido desde VS Code y vuelves a publicar los archivos para que se actualice la versión que ella ve.

## Agregar un lugar visitado

Abre `content.js` y añade un objeto dentro de `visitedPlaces`:

```js
{ name: "Nombre del lugar", visitedOn: "2026-12-18", note: "Una anécdota bonita." }
```

La fecha es opcional; usa el formato `AAAA-MM-DD`.

## Agregar un lugar por conocer

Añade un objeto dentro de `wishlist`:

```js
{ name: "Un lugar por conocer", note: "Por qué les gustaría ir." }
```

Si el lugar ya se visitó pero quieres conservarlo en esta lista, agrega `visited: true`; aparecerá la casilla “Ya visitado” marcada. Como el sitio no usa base de datos, ese estado se cambia en `content.js`.

Para que una tarjeta de la lista tenga una foto de portada, añade la ruta en el mismo objeto:

```js
{ name: "Plan de la laguna", note: "Un paseo pendiente.", image: "imagenes/laguna-01.jpeg" }
```

## Agregar una foto

1. Crea una carpeta llamada `imagenes` dentro de la carpeta del sitio.
2. Copia ahí la foto, por ejemplo `paseo.jpg`.
3. Añade un objeto dentro de `photos` en `content.js`:

```js
{ src: "imagenes/paseo.jpg", caption: "Una tarde especial", placeName: "Nombre del lugar" }
```

Puedes dejar `caption` o `placeName` como texto vacío si no quieres mostrarlo. Las fotos que ya llegaron están en `imagenes/` y aparecen con el texto “Plan de la laguna”.
En la biblioteca, selecciona una foto para abrirla en grande; se cierra con la `×`, con Escape o haciendo clic fuera de la imagen.
El filtro de la biblioteca se llena con los valores de `placeName`; usa el mismo nombre para agrupar las fotos del mismo lugar.

## Ver y publicar cambios

Abre el sitio con **Live Server** para revisar los cambios. Después, vuelve a subir/publicar los archivos editados y la carpeta `imagenes` en el servicio de alojamiento que uses. Hasta publicar la versión nueva, ella seguirá viendo la anterior.

Como el sitio no tiene contraseña ni acceso privado, cualquier persona que tenga la dirección publicada podría verlo. Comparte solo fotos que tengas permiso de publicar.
