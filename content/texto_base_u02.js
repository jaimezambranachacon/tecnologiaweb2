// content/texto_base_u02.js — Unidad 2: Objetos, Arrays y JSON

const pag_texto_base_u02 = (() => {
const C = '#34d399'; // esmeralda
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

return ui.pagina(
ui.portada({
    unidad: 2, icono: 'fas fa-cubes', color: C, horas: '20',
    titulo: 'Objetos, Arrays', destacado: 'y JSON',
    intro: 'Toda aplicación web trabaja con datos: productos, usuarios, notas, pedidos. En esta unidad aprenderás a <strong>modelarlos con objetos</strong>, a <strong>procesarlos con arreglos</strong> y a <strong>intercambiarlos con JSON</strong>, el idioma universal de las APIs.',
    objetivos: [
        'Crear objetos y acceder a sus propiedades',
        'Entender qué es <code>this</code> dentro de un método',
        'Usar desestructuración y el operador spread',
        'Transformar datos con map, filter, find y reduce',
        'Definir clases ES6 para crear objetos en serie',
        'Convertir datos a JSON y guardarlos en localStorage'
    ]
}) +

s('Objetos', 'Objetos literales: datos con nombre', `
    ${ui.lead('Un objeto agrupa información relacionada en pares <code>clave: valor</code>. Es como una ficha de registro.')}
    ${ui.code(`
const estudiante = {
  nombre: 'Carlos Rojas',
  carrera: 'Ingeniería de Sistemas',
  semestre: 6,
  materias: ['Diseño Web II', 'Redes II'],
  direccion: { ciudad: 'Santa Cruz', zona: 'Equipetrol' },

  // Método: una función dentro del objeto
  presentarse() {
    return \`Soy \${this.nombre}, de \${this.semestre}° semestre\`;
  }
};

console.log(estudiante.nombre);              // Notación de punto
console.log(estudiante['carrera']);          // Notación de corchetes
console.log(estudiante.direccion.ciudad);    // Objetos anidados
console.log(estudiante.presentarse());

estudiante.email = 'carlos@upds.edu.bo';     // Agregar propiedad
delete estudiante.direccion;                 // Eliminar propiedad`)}
    ${ui.cards([
        { icono: 'fas fa-circle-dot', titulo: 'Notación de punto', texto: 'La más legible. Úsala cuando conoces el nombre de la propiedad: <code>obj.nombre</code>.' },
        { icono: 'fas fa-code', titulo: 'Notación de corchetes', texto: 'Úsala cuando la clave está en una variable: <code>obj[campo]</code>, o tiene espacios o guiones.' },
        { icono: 'fas fa-hand-point-right', titulo: 'this', texto: 'Dentro de un método, <code>this</code> apunta al objeto que lo llamó. Así un método accede a los datos de su propio objeto.' }
    ])}
    ${ui.warn('Las funciones flecha <strong>no tienen su propio <code>this</code></strong>. Si escribes <code>presentarse: () => this.nombre</code>, obtendrás <code>undefined</code>. Para métodos, usa la sintaxis corta <code>presentarse() { }</code>.')}
`) +

s('ES6+', 'Desestructuración y operador spread', `
    ${ui.lead('Dos atajos que verás en todo código moderno, especialmente en Vue y React.')}
    ${ui.code(`
const producto = { id: 7, nombre: 'Laptop', precio: 5200, stock: 3 };

// Desestructuración: extraer propiedades en variables
const { nombre, precio } = producto;
console.log(nombre, precio);  // Laptop 5200

// Con arreglos se extrae por posición
const [primero, segundo] = ['HTML', 'CSS', 'JS'];

// Spread (...): copiar y combinar sin modificar el original
const ofertado = { ...producto, precio: 4800 };   // copia con precio nuevo
const lenguajes = [...['HTML', 'CSS'], 'JS'];      // ['HTML', 'CSS', 'JS']

// Desestructurar directamente en los parámetros
const etiqueta = ({ nombre, precio }) => \`\${nombre}: Bs. \${precio}\`;
console.log(etiqueta(ofertado));  // Laptop: Bs. 4800`)}
    ${ui.tip('Spread crea una <strong>copia nueva</strong>. Esto es clave en los frameworks reactivos: en lugar de modificar el objeto original, se crea uno nuevo con los cambios.')}
`) +

s('Arrays', 'Los 4 métodos que debes dominar', `
    ${ui.lead('En lugar de escribir bucles a mano, los arreglos tienen métodos que expresan <em>qué</em> quieres hacer.')}
    ${ui.code(`
const productos = [
  { nombre: 'Mouse',    precio: 80,   categoria: 'accesorios' },
  { nombre: 'Monitor',  precio: 1500, categoria: 'pantallas'  },
  { nombre: 'Teclado',  precio: 220,  categoria: 'accesorios' },
  { nombre: 'Laptop',   precio: 5200, categoria: 'equipos'    }
];

// map → transforma CADA elemento (mismo tamaño)
const nombres = productos.map(p => p.nombre);
// ['Mouse', 'Monitor', 'Teclado', 'Laptop']

// filter → se queda con los que cumplen la condición
const accesorios = productos.filter(p => p.categoria === 'accesorios');
// [{ Mouse }, { Teclado }]

// find → devuelve el PRIMERO que cumple (o undefined)
const caro = productos.find(p => p.precio > 1000);
// { nombre: 'Monitor', ... }

// reduce → acumula todo en un solo valor
const total = productos.reduce((suma, p) => suma + p.precio, 0);
// 7000`)}
    ${ui.tabla(['Método', 'Devuelve', 'Pregunta que responde'], [
        ['<code>map()</code>', 'Arreglo del mismo tamaño', '¿Cómo transformo cada elemento?'],
        ['<code>filter()</code>', 'Arreglo igual o más pequeño', '¿Cuáles cumplen la condición?'],
        ['<code>find()</code>', 'Un elemento o <code>undefined</code>', '¿Cuál es el primero que cumple?'],
        ['<code>reduce()</code>', 'Un solo valor', '¿Cómo resumo todo en un resultado?'],
        ['<code>some()</code> / <code>every()</code>', '<code>true</code> / <code>false</code>', '¿Alguno / todos cumplen?']
    ])}
    ${ui.quiz('¿Cómo obtienes los nombres de los productos que cuestan menos de Bs. 500?', '<p>Encadenando métodos:</p><code>productos.filter(p =&gt; p.precio &lt; 500).map(p =&gt; p.nombre)</code><p class="mt-2">Resultado: <code>[\'Mouse\', \'Teclado\']</code></p>')}
`) +

s('POO en JS', 'Clases ES6: fábricas de objetos', `
    ${ui.lead('Cuando necesitas muchos objetos con la misma forma, una clase funciona como molde.')}
    ${ui.code(`
class Producto {
  #stock;  // campo privado (no accesible desde fuera)

  constructor(nombre, precio, stock = 0) {
    this.nombre = nombre;
    this.precio = precio;
    this.#stock = stock;
  }

  vender(cantidad) {
    if (cantidad > this.#stock) throw new Error('Stock insuficiente');
    this.#stock -= cantidad;
    return this.precio * cantidad;
  }

  get disponible() { return this.#stock > 0; }
}

class ProductoDigital extends Producto {
  constructor(nombre, precio, url) {
    super(nombre, precio, Infinity);  // stock ilimitado
    this.url = url;
  }
}

const curso = new ProductoDigital('Curso de Vue', 350, 'https://...');
console.log(curso.vender(2));   // 700
console.log(curso.disponible);  // true`)}
    ${ui.tip('En Diseño Web II usarás más objetos literales y arreglos que clases, porque Vue y las APIs trabajan con datos simples. Las clases son útiles para servicios o lógica de negocio.')}
`) +

s('Intercambio de datos', 'JSON y localStorage', `
    ${ui.lead('JSON (JavaScript Object Notation) es texto con forma de objeto. Es el formato con el que las APIs envían y reciben información.')}
    <div class="grid md:grid-cols-2 gap-4">
        ${ui.code(`
{
  "id": 1,
  "nombre": "Laptop",
  "precio": 5200,
  "enStock": true,
  "etiquetas": ["oferta", "nuevo"]
}`, 'producto.json', 'json')}
        <div class="space-y-3 text-sm">
            <p class="font-bold text-[#003366]">Reglas de JSON:</p>
            <p>✅ Las claves van <strong>siempre</strong> entre comillas dobles.</p>
            <p>✅ Admite texto, números, booleanos, <code>null</code>, arreglos y objetos.</p>
            <p>❌ No admite funciones, <code>undefined</code> ni comentarios.</p>
            <p>❌ No admite comas al final del último elemento.</p>
        </div>
    </div>
    ${ui.code(`
const carrito = [{ id: 1, nombre: 'Laptop', cantidad: 1 }];

// Objeto → texto JSON (para enviar o guardar)
const texto = JSON.stringify(carrito);
localStorage.setItem('carrito', texto);

// Texto JSON → objeto (al leer)
const guardado = JSON.parse(localStorage.getItem('carrito')) ?? [];
console.log(guardado[0].nombre);  // Laptop`)}
    ${ui.warn('<code>localStorage</code> solo guarda texto. Si guardas un objeto sin <code>JSON.stringify</code>, se almacenará el texto inútil <code>"[object Object]"</code>.')}
`) +

ui.reto({
    titulo: 'Carrito de compras persistente',
    descripcion: 'Modela el carrito de una tienda local usando solo objetos, arreglos y JSON (sin HTML todavía; todo en consola).',
    pasos: [
        'Crea un arreglo <code>catalogo</code> con al menos 6 productos (<code>id</code>, <code>nombre</code>, <code>precio</code>, <code>categoria</code>).',
        'Escribe <code>agregarAlCarrito(id, cantidad)</code>: usa <code>find</code> y, si el producto ya está en el carrito, suma la cantidad.',
        'Escribe <code>calcularTotal()</code> con <code>reduce</code>.',
        'Lista con <code>filter</code> + <code>map</code> los productos de una categoría.',
        'Guarda el carrito en <code>localStorage</code> y recupéralo al recargar la página.'
    ],
    extra: 'Agrupa los productos por categoría con <code>reduce</code>, obteniendo un objeto como <code>{ accesorios: [...], equipos: [...] }</code>.'
}) +

ui.resumen([
    'Los objetos agrupan datos en pares clave–valor; se acceden con <code>.</code> o <code>[ ]</code>.',
    '<code>this</code> apunta al objeto dueño del método; las funciones flecha no tienen <code>this</code> propio.',
    'Desestructuración y spread (<code>...</code>) permiten extraer y copiar datos sin mutarlos.',
    '<code>map</code>, <code>filter</code>, <code>find</code> y <code>reduce</code> reemplazan la mayoría de los bucles.',
    'Las clases ES6 (<code>class</code>, <code>extends</code>, <code>#privado</code>) son moldes de objetos.',
    'JSON es el formato de las APIs: <code>JSON.stringify</code> para enviar y <code>JSON.parse</code> para leer.'
])
);
})();
