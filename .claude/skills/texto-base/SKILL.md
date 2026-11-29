---
name: texto-base
description: Crear, ampliar o corregir los textos base de unidad de Diseño Web II (content/texto_base_uXX.js), que se arman como diapositivas con los componentes ui.* de content/ui_slides.js. Úsalo cuando el usuario pida una unidad nueva, añadir secciones, ejemplos de código, quizzes o retos a una unidad, o cambiar el contenido teórico de la materia.
---

# Texto base de unidad (Diseño Web II)

Cada unidad es un archivo `content/texto_base_uXX.js` que define **una sola constante** `pag_texto_base_uXX` con todo el HTML de la página. Se construye **solo** con los componentes de `content/ui_slides.js`. Nunca escribas HTML suelto si ya existe un componente para eso.

El modelo de referencia es `content/texto_base_u01.js`. Léelo antes de escribir una unidad nueva.

## Esqueleto obligatorio

```js
// content/texto_base_uXX.js — Unidad X: Título de la unidad

const pag_texto_base_uXX = (() => {
const C = '#xxxxxx'; // nombre del color
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

return ui.pagina(
ui.portada({ unidad: X, icono: 'fas fa-...', color: C, horas: '20',
    titulo: 'Primera línea', destacado: 'Segunda línea en color',
    intro: 'Párrafo que conecta con la unidad anterior...',
    objetivos: ['Verbo + qué', '...'] // 4 a 6 objetivos
}) +
s('Etiqueta', 'Título de la sección', `...`) +   // 5 a 8 secciones
ui.reto({ titulo, descripcion, pasos: [...], extra }) +
ui.resumen([...])                                   // 5 a 6 ideas
);
})();
```

- La primera línea es siempre el comentario `// content/texto_base_uXX.js — Unidad X: ...`, con el número correcto (u10 tiene hoy uno equivocado).
- El orden es fijo: **portada → secciones `s()` → `ui.reto` → `ui.resumen`**.

## Colores ya usados (no los repitas)

| Unidad | Color | Tema |
|---|---|---|
| U1 | `#f7df1e` amarillo JS | JavaScript moderno ES6+ |
| U2 | `#34d399` esmeralda | Objetos, arrays y JSON |
| U3 | `#38bdf8` celeste | DOM, eventos e interactividad |
| U4 | `#a78bfa` violeta | Asincronía y APIs con Axios |
| U5 | `#42b883` verde Vue | Vue.js, componentes y Vite |
| U6 | `#f472b6` rosa IA | IA en el desarrollo web |

Para una unidad nueva, elige un color claro que se lea bien sobre azul oscuro (`#001f3f`), como `#fb923c` o `#facc15`.

## Componentes disponibles (`ui.*`)

| Componente | Uso |
|---|---|
| `ui.lead(texto)` | Idea principal de la sección, en grande. Úsalo una vez al inicio de casi todas las secciones. |
| `ui.code(src, archivo='script.js', lang='javascript')` | Bloque de código. **Se escapa solo**: escribe `<div>` tal cual, sin `&lt;`. Para HTML usa `lang` igual a `'html'`; para Vue, `'html'` o `'javascript'`. |
| `ui.cards([{icono, titulo, texto}])` | 2 o 3 conceptos lado a lado (máximo 3 por fila). |
| `ui.tabla(cabeceras, filas)` | Comparativas. Las celdas aceptan HTML. |
| `ui.tip(texto)` | "Tip del docente" (azul). |
| `ui.warn(texto)` | "Error común" (rojo). |
| `ui.quiz(pregunta, respuesta)` | Autoevaluación con respuesta oculta. |
| `ui.reto({titulo, descripcion, pasos, extra})` | Reto práctico final (4 a 6 pasos y un desafío extra). |
| `ui.resumen([...])` | Ideas clave de cierre. |

Para poner dos bloques de código lado a lado: `<div class="grid xl:grid-cols-2 gap-4"> ${ui.code(...)} ${ui.code(...)} </div>`.

Los iconos son de **Font Awesome 6** (`fas fa-...`, `fab fa-...`).

## Reglas de escritura en template literals

- Todo `html` de una sección va entre comillas invertidas. Dentro de un `ui.code(...)` que muestra template literals, escapa las comillas como `` \` `` y las interpolaciones como `\${...}`, igual que en U1.
- En el texto (fuera de `ui.code`), el código en línea va con `<code>...</code>` y los símbolos `<` `>` como `&lt;` `&gt;`.
- Las teclas van con `<kbd>F12</kbd>`.

## Estilo pedagógico

- Español claro y directo, tuteando al estudiante ("aprendiste", "usa", "verás").
- Contexto boliviano y de la UPDS en los ejemplos: Bs., notas sobre 100 (se aprueba con 51), Santa Cruz, materias, matrícula, tiendas locales. Así se conecta con el proyecto formativo "Web Viva con IA".
- Cada sección enseña **una** idea: lead → explicación breve → código comentado con la salida esperada (`// 113`) → tip, warn, tabla o quiz.
- El código debe ser **real y ejecutable**, con comentarios ✅ / ❌ cuando contrasta lo correcto con lo incorrecto.
- Pon al menos un `ui.quiz` y un `ui.warn` en la unidad.
- El reto final debe poder hacerse con lo visto en la unidad y entregarse en GitHub.

## Al crear una unidad nueva

1. Crea `content/texto_base_uXX.js` siguiendo el esqueleto.
2. En `index.html`, agrega `<script src="./content/texto_base_uXX.js"></script>` después de los demás (hoy solo se cargan u01 a u06).
3. En el menú de `index.html` (cerca de la línea 143) agrega:
   `{ slug: 'pag_texto_base_uXX', label: 'UX: Título', icon: 'fas fa-...', content: typeof pag_texto_base_uXX !== 'undefined' ? pag_texto_base_uXX : 'Contenido no disponible' }`
4. Si la unidad entra en el cronograma, avisa al usuario que también hay que revisar `CRONO_DIAS` en `content/cronograma.js`.

## Verificación

Cuando termines, comprueba que el archivo no tenga errores de sintaxis:
- Si Node.js está instalado: `node -e "global.ui=new Proxy({},{get:()=>()=>''});require('./content/texto_base_uXX.js')"` (no debe imprimir nada).
- Si no lo está: relee el archivo y revisa que estén balanceados las comillas invertidas, los `${ }` de cada `ui.*`, los `+` entre secciones y el cierre `);\n})();`. Pídele al usuario que abra `index.html` y mire la consola (F12).
