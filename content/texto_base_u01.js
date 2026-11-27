// content/texto_base_u01.js — Unidad 1: JavaScript Moderno (ES6+)

const pag_texto_base_u01 = (() => {
const C = '#f7df1e'; // amarillo JavaScript
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

return ui.pagina(
ui.portada({
    unidad: 1, icono: 'fab fa-js', color: C, horas: '20',
    titulo: 'JavaScript', destacado: 'Moderno (ES6+)',
    intro: 'En Diseño Web I aprendiste a estructurar (HTML) y a dar estilo (CSS). Ahora sumamos la tercera capa: el <strong>comportamiento</strong>. JavaScript es el único lenguaje de programación que entiende el navegador de forma nativa.',
    objetivos: [
        'Conectar JavaScript a una página y usar la consola',
        'Declarar variables con let y const',
        'Escribir funciones clásicas y funciones flecha',
        'Usar template literals, ?. y ??',
        'Recorrer datos con for...of',
        'Organizar el código en módulos ES'
    ]
}) +

s('Fundamentos', 'Las tres capas de la web', `
    ${ui.lead('HTML es el esqueleto, CSS es la piel y JavaScript son los músculos: lo que hace que la página se mueva.')}
    ${ui.cards([
        { icono: 'fab fa-html5', titulo: 'HTML — Estructura', texto: 'Define <em>qué</em> hay en la página: títulos, párrafos, botones, formularios.' },
        { icono: 'fab fa-css3-alt', titulo: 'CSS — Presentación', texto: 'Define <em>cómo se ve</em>: colores, tipografías, layouts y animaciones.' },
        { icono: 'fab fa-js', titulo: 'JS — Comportamiento', texto: 'Define <em>qué hace</em>: responde a clics, valida datos, pide información a servidores.' }
    ])}
    <p>La forma recomendada de conectar JavaScript es un archivo externo con el atributo <code>defer</code>, que espera a que el HTML termine de cargar antes de ejecutar el script:</p>
    ${ui.code(`
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi primera app</title>
  <script src="app.js" defer></script>
</head>
<body>
  <h1>Hola UPDS</h1>
</body>
</html>`, 'index.html', 'html')}
    ${ui.code(`
console.log('¡JavaScript está funcionando! 🚀');
console.table([{ materia: 'Diseño Web II', semestre: 6 }]);`, 'app.js')}
    ${ui.tip('Presiona <kbd>F12</kbd> y abre la pestaña <strong>Console</strong>. Será tu mejor amiga durante todo el semestre: ahí verás los mensajes y los errores de tu código.')}
`) +

s('Variables', 'let, const y los tipos de datos', `
    ${ui.lead('Regla de oro moderna: usa <code>const</code> por defecto, <code>let</code> solo si el valor va a cambiar y <strong>nunca</strong> <code>var</code>.')}
    ${ui.code(`
const universidad = 'UPDS';      // string  (texto)
const semestre = 6;              // number  (entero o decimal)
let aprobado = false;            // boolean (true / false)
let nota;                        // undefined (aún sin valor)
const docente = null;            // null (vacío intencional)

aprobado = true;                 // ✅ let sí se puede reasignar
// universidad = 'Otra';         // ❌ TypeError: Assignment to constant variable

console.log(typeof semestre);    // "number"`)}
    ${ui.tabla(['Palabra', '¿Se reasigna?', 'Alcance', '¿Usarla?'], [
        ['<code>const</code>', 'No', 'Bloque <code>{ }</code>', '✅ Por defecto'],
        ['<code>let</code>', 'Sí', 'Bloque <code>{ }</code>', '✅ Contadores, acumuladores'],
        ['<code>var</code>', 'Sí', 'Función (se "escapa" de los bloques)', '❌ Código antiguo']
    ])}
    ${ui.warn('<code>const</code> no hace al valor inmutable, solo impide reasignar la variable. Un arreglo declarado con <code>const</code> sí puede recibir nuevos elementos con <code>push()</code>.')}
`) +

s('Sintaxis ES6+', 'Template literals y operadores modernos', `
    <p>Los <strong>template literals</strong> usan comillas invertidas y permiten insertar expresiones con <code>\${ }</code>. Se acabaron las concatenaciones con <code>+</code>.</p>
    ${ui.code(`
const nombre = 'Ana';
const nota = 78;

// Antes (ES5)
console.log('Hola ' + nombre + ', tu nota es ' + nota);

// Ahora (ES6+)
console.log(\`Hola \${nombre}, tu nota es \${nota} → \${nota >= 51 ? 'Aprobado ✅' : 'Reprobado ❌'}\`);`)}
    ${ui.cards([
        { icono: 'fas fa-equals', titulo: '=== Igualdad estricta', texto: 'Compara valor <em>y</em> tipo. <code>5 === "5"</code> es <code>false</code>. Evita <code>==</code>, que convierte tipos y produce sorpresas.' },
        { icono: 'fas fa-question', titulo: '?? Valor por defecto', texto: '<code>usuario.edad ?? 18</code> usa 18 solo si la edad es <code>null</code> o <code>undefined</code> (respeta el 0).' },
        { icono: 'fas fa-link', titulo: '?. Encadenamiento opcional', texto: '<code>usuario?.direccion?.ciudad</code> devuelve <code>undefined</code> en lugar de romper el programa si falta un dato.' }
    ])}
    ${ui.quiz('¿Qué imprime <code>console.log(0 || 10, 0 ?? 10)</code>?', '<code>10 0</code>. El operador <code>||</code> descarta cualquier valor "falsy" (0, "", false), mientras que <code>??</code> solo descarta <code>null</code> y <code>undefined</code>.')}
`) +

s('Funciones', 'Funciones clásicas y funciones flecha', `
    ${ui.lead('Una función es un bloque de código reutilizable: recibe datos (parámetros), los procesa y devuelve un resultado.')}
    ${ui.code(`
// 1. Declaración clásica
function calcularIVA(precio) {
  return precio * 0.13;
}

// 2. Función flecha (arrow function)
const calcularTotal = (precio, descuento = 0) => {
  const conDescuento = precio - descuento;
  return conDescuento + calcularIVA(conDescuento);
};

// 3. Flecha de una línea: el return es implícito
const doble = n => n * 2;

console.log(calcularTotal(100));      // 113
console.log(calcularTotal(100, 20));  // 90.4
console.log(doble(21));               // 42`)}
    ${ui.tip('Los <strong>parámetros por defecto</strong> (<code>descuento = 0</code>) evitan escribir validaciones del tipo <code>if (descuento === undefined)</code>.')}
`) +

s('Control de flujo', 'Decisiones y bucles modernos', `
    ${ui.code(`
const notas = [85, 42, 67, 91, 50];

// for...of recorre directamente los VALORES
for (const nota of notas) {
  if (nota >= 90)      console.log(\`\${nota} → Excelente\`);
  else if (nota >= 51) console.log(\`\${nota} → Aprobado\`);
  else                 console.log(\`\${nota} → Reprobado\`);
}

// switch para múltiples casos exactos
const dia = 'sábado';
switch (dia) {
  case 'sábado':
  case 'domingo':
    console.log('Fin de semana 🎉');
    break;
  default:
    console.log('Día de clases 📚');
}`)}
    ${ui.tabla(['Bucle', 'Recorre', 'Úsalo cuando...'], [
        ['<code>for (let i = 0; ...)</code>', 'Índices', 'Necesitas la posición o un contador'],
        ['<code>for...of</code>', 'Valores de un arreglo', 'Quieres cada elemento (el más común)'],
        ['<code>for...in</code>', 'Claves de un objeto', 'Recorres las propiedades de un objeto'],
        ['<code>while</code>', 'Mientras se cumpla algo', 'No sabes cuántas vueltas habrá']
    ])}
`) +

s('Organización', 'Módulos ES: import y export', `
    ${ui.lead('Un proyecto real no cabe en un solo archivo. Los módulos permiten dividir el código en piezas con responsabilidades claras.')}
    <div class="grid xl:grid-cols-2 gap-4">
        ${ui.code(`
// Exportación nombrada
export const IVA = 0.13;

export function formatearBs(monto) {
  return \`Bs. \${monto.toFixed(2)}\`;
}`, 'utils.js')}
        ${ui.code(`
import { IVA, formatearBs } from './utils.js';

const precio = 250;
console.log(formatearBs(precio * (1 + IVA)));
// Bs. 282.50`, 'app.js')}
    </div>
    ${ui.code(`<script type="module" src="app.js"></script>`, 'index.html', 'html')}
    ${ui.warn('Los módulos no funcionan abriendo el archivo con doble clic (<code>file://</code>). Usa la extensión <strong>Live Server</strong> de VS Code o un servidor como Vite.')}
`) +

ui.reto({
    titulo: 'Calculadora de matrícula',
    descripcion: 'Construye un script que calcule el costo de matrícula de un estudiante aplicando lo aprendido en la unidad.',
    pasos: [
        'Declara con <code>const</code> el costo por crédito (Bs. 180) y un arreglo con los créditos de 5 materias.',
        'Crea una función flecha <code>calcularMatricula(creditos, beca = 0)</code> que devuelva el total con el porcentaje de beca aplicado.',
        'Usa <code>for...of</code> para sumar los créditos del arreglo.',
        'Muestra el resultado en consola con un template literal: <code>Total a pagar: Bs. 3240.00</code> (usa <code>toFixed(2)</code>).',
        'Mueve la función a un archivo <code>calculos.js</code> e impórtala como módulo.'
    ],
    extra: 'Aplica un descuento adicional del 10% si el estudiante paga antes del día 5 del mes, usando el objeto <code>Date</code>.'
}) +

ui.resumen([
    'JavaScript es la capa de comportamiento de la web y se conecta con <code>&lt;script defer&gt;</code>.',
    '<code>const</code> por defecto, <code>let</code> si cambia, nunca <code>var</code>.',
    'Template literals (<code>\`\${}\`</code>) reemplazan la concatenación con <code>+</code>.',
    'Usa siempre <code>===</code>, y <code>?.</code> / <code>??</code> para datos que pueden faltar.',
    'Las funciones flecha son la forma moderna y compacta de escribir funciones.',
    'Los módulos ES (<code>import</code>/<code>export</code>) organizan proyectos grandes.'
])
);
})();
