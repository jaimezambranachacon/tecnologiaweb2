---
name: maleta
description: Agregar, quitar o modificar bloques de la Maleta de Diseño Web II (content/maleta.js), los botones y portadas que se incrustan en Moodle con iframes vía bloque.html y maleta.html. Úsalo cuando el usuario pida un botón nuevo para Moodle, cambiar un enlace (WhatsApp, Zotero, Duolingo, perfil docente), reordenar los bloques o crear un bloque HTML personalizado para el aula virtual.
---

# Maleta de Diseño Web II (bloques para Moodle)

`content/maleta.js` define bloques HTML que Moodle muestra con iframes. Se publican en GitHub Pages (`MALETA_URL`). Cuando el usuario hace push, **todos los iframes de Moodle se actualizan solos**, así que nunca cambies un `id` que ya existe: rompería el iframe que ya está pegado en Moodle.

- Cada bloque se ve en `bloque.html?b=<id>`.
- La galería con botones COPIAR está en `maleta.html` (lee `MALETA_BLOQUES` y usa `alto` y `ancho`).

## Piezas del archivo

- **`MALETA_URL`**: la dirección del sitio. Los enlaces internos son `MALETA_URL + '#seccion'` (por ejemplo, `#normas`, `#cronograma`, `#videos`, `#texto_guia`, `#presentaciones`).
- **`MALETA_LINKS`**: los enlaces externos. **Todo enlace que se repite va aquí** y los bloques lo usan como `MALETA_LINKS.x`. Para cambiar un enlace, edítalo solo aquí.
- **`maletaBoton(o)`**: la plantilla del botón grande.
- **`maletaPortada()`**: la portada del proyecto formativo. Lee `CRONO_PROYECTO` de `cronograma.js`.
- **`MALETA_BLOQUES`**: la lista de bloques. Su orden es el orden en la galería.

## Agregar un botón (el caso más común)

```js
{ grupo: 'Recursos', id: 'mi-recurso', nombre: '7. Nombre visible en la galería', alto: 90,
  html: () => maletaBoton({ href: MALETA_LINKS.algo, icono: 'fas fa-...', kicker: 'Categoría corta', titulo: '7. TÍTULO EN MAYÚSCULAS' }) },
```

Opciones de `maletaBoton`:
| Campo | Qué es |
|---|---|
| `href` | Destino. Usa `MALETA_LINKS.x` o `MALETA_URL + '#seccion'`; nunca una URL repetida a mano. |
| `icono` | Clase de Font Awesome 6 (`'fas fa-video'`) **o** HTML propio que empiece con `<` (como `MALETA_Z`). |
| `kicker` | Texto pequeño de arriba (1 a 3 palabras). |
| `titulo` | Texto principal, con número de orden y en MAYÚSCULAS. |
| `claro: true` | Fondo celeste `#00aaff` en lugar de azul `#003366`. Úsalo para destacar (WhatsApp, Duolingo). |
| `extra` | HTML opcional debajo del título (por ejemplo, una pastilla con fechas). Si lo usas, sube `alto` a ~115. |

## Reglas

1. **`id`**: en minúsculas, con guiones, único y estable. Si un bloque se renombra, cambia `nombre` y `titulo`, nunca el `id`.
2. **`grupo`**: por ahora `'Inicio'` o `'Recursos'`. Crea un grupo nuevo solo si el usuario lo pide.
3. **Numeración**: dentro de cada grupo, `nombre` y `titulo` llevan el mismo número consecutivo (1., 2., ...). Si insertas uno en medio, renumera los siguientes (solo `nombre` y `titulo`, no los `id`).
4. **`alto`**: 90 para un botón simple, 115 si lleva `extra`. Para bloques grandes, calcúlalo y agrega `ancho` (por defecto 600).
5. **Estilos**: Moodle no carga Tailwind dentro del iframe de la misma forma, así que los bloques usan **estilos en línea** (`style="..."`) con la paleta institucional: azul `#003366`, celeste `#00aaff`, blanco, gris `#f8f9fa` y texto `#555`. Fuente `Arial, Helvetica, sans-serif`.
6. **Enlaces externos**: siempre con `target="_blank" rel="noopener"` (`maletaBoton` ya lo pone).
7. **Bloque personalizado**: crea una función `maletaAlgo()` junto a `maletaPortada()` que devuelva un template literal, y referénciala con `html: maletaAlgo`.

## Al terminar

- Dile al usuario el `id` nuevo y la URL del iframe: `MALETA_URL + 'bloque.html?b=<id>'`.
- Recuérdale que haga **push** para que el cambio llegue a GitHub Pages y que copie el iframe desde `maleta.html`.
- Comprueba la sintaxis: si Node.js está instalado, `node -e "require('./content/maleta.js')"` (no debe imprimir errores). Si no lo está, revisa que cada bloque termine en `},` y que no se repitan los `id`. Pídele al usuario que abra `maleta.html` y vea el bloque nuevo.
