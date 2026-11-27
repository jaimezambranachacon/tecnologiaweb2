// content/texto_base_u04.js — Unidad 4: Asincronía y Consumo de APIs (Axios)

const pag_texto_base_u04 = (() => {
const C = '#a78bfa'; // violeta
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

// Diagrama petición / respuesta
const flujo = `
<div class="grid md:grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl bg-slate-50 border border-slate-100 p-6">
  <div class="text-center p-6 rounded-2xl bg-white shadow-sm">
    <i class="fas fa-laptop-code text-4xl text-[#00aaff] mb-3"></i>
    <p class="font-black text-[#003366]">Cliente (tu app)</p>
    <p class="text-xs text-slate-500">Navegador + JavaScript</p>
  </div>
  <div class="flex flex-col gap-3 text-xs font-mono">
    <span class="px-3 py-2 rounded-lg bg-violet-100 text-violet-800">GET /api/productos <i class="fas fa-arrow-right ml-1"></i></span>
    <span class="px-3 py-2 rounded-lg bg-emerald-100 text-emerald-800"><i class="fas fa-arrow-left mr-1"></i> 200 OK + JSON</span>
  </div>
  <div class="text-center p-6 rounded-2xl bg-white shadow-sm">
    <i class="fas fa-server text-4xl text-violet-500 mb-3"></i>
    <p class="font-black text-[#003366]">Servidor (API REST)</p>
    <p class="text-xs text-slate-500">Base de datos + lógica</p>
  </div>
</div>`;

return ui.pagina(
ui.portada({
    unidad: 4, icono: 'fas fa-plug', color: C, horas: '24',
    titulo: 'Asincronía y', destacado: 'Consumo de APIs',
    intro: 'Una aplicación real no guarda sus datos en el código: los <strong>pide a un servidor</strong>. En esta unidad conectarás tu interfaz con APIs REST usando <code>fetch</code>, <code>async/await</code> y la librería <strong>Axios</strong>.',
    objetivos: [
        'Explicar la diferencia entre código síncrono y asíncrono',
        'Entender HTTP, los verbos REST y los códigos de estado',
        'Consumir APIs con fetch y promesas',
        'Escribir código asíncrono legible con async/await',
        'Usar Axios para GET, POST, PUT y DELETE',
        'Mostrar estados de carga, error y vacío en la interfaz'
    ]
}) +

s('Concepto', 'Síncrono vs. asíncrono', `
    ${ui.lead('Pedir datos a un servidor puede tardar segundos. Si JavaScript se detuviera a esperar, la página quedaría congelada. Por eso esas tareas son <strong>asíncronas</strong>.')}
    ${ui.cards([
        { icono: 'fas fa-person-walking', titulo: 'Síncrono', texto: 'Como hacer fila en el banco: nadie avanza hasta que el de adelante termine. Cada línea espera a la anterior.' },
        { icono: 'fas fa-utensils', titulo: 'Asíncrono', texto: 'Como pedir en un restaurante: haces tu pedido, sigues conversando y te avisan cuando la comida está lista.' },
        { icono: 'fas fa-rotate', titulo: 'Event Loop', texto: 'Es el "mesero" de JavaScript: atiende el código principal y, cuando una tarea asíncrona termina, ejecuta su respuesta.' }
    ])}
    ${ui.code(`
console.log('1. Pido los productos');

setTimeout(() => {
  console.log('3. ¡Llegaron los productos!');
}, 2000);

console.log('2. Mientras tanto, la página sigue respondiendo');

// Orden en consola: 1 → 2 → 3`)}
`) +

s('Protocolo', 'HTTP y APIs REST', `
    ${flujo}
    <p>Una <strong>API REST</strong> expone recursos (productos, usuarios, pedidos) en URLs llamadas <em>endpoints</em>. El <strong>verbo HTTP</strong> indica qué acción realizar:</p>
    ${ui.tabla(['Verbo', 'Acción (CRUD)', 'Ejemplo de endpoint'], [
        ['<span class="font-mono font-bold text-emerald-600">GET</span>', 'Leer', '<code>GET /productos</code> · <code>GET /productos/7</code>'],
        ['<span class="font-mono font-bold text-sky-600">POST</span>', 'Crear', '<code>POST /productos</code> (datos en el cuerpo)'],
        ['<span class="font-mono font-bold text-amber-600">PUT / PATCH</span>', 'Actualizar', '<code>PUT /productos/7</code>'],
        ['<span class="font-mono font-bold text-rose-600">DELETE</span>', 'Eliminar', '<code>DELETE /productos/7</code>']
    ])}
    ${ui.cards([
        { icono: 'fas fa-circle-check', titulo: '2xx — Éxito', texto: '<code>200 OK</code>, <code>201 Created</code>. Todo salió bien.' },
        { icono: 'fas fa-user-xmark', titulo: '4xx — Error del cliente', texto: '<code>400</code> datos inválidos, <code>401</code> sin autorización, <code>404</code> no existe.' },
        { icono: 'fas fa-server', titulo: '5xx — Error del servidor', texto: '<code>500</code>: el servidor falló. No es culpa de tu código frontend.' }
    ])}
    ${ui.tip('Para practicar sin backend propio usa APIs públicas gratuitas: <a class="text-sky-600 underline" href="https://jsonplaceholder.typicode.com" target="_blank">JSONPlaceholder</a> (datos de prueba) o <a class="text-sky-600 underline" href="https://pokeapi.co" target="_blank">PokeAPI</a>.')}
`) +

s('Promesas', 'fetch y las promesas', `
    ${ui.lead('Una <strong>promesa</strong> representa un valor que llegará en el futuro. Puede cumplirse (<code>then</code>) o fallar (<code>catch</code>).')}
    ${ui.code(`
fetch('https://jsonplaceholder.typicode.com/users')
  .then(respuesta => {
    if (!respuesta.ok) throw new Error(\`HTTP \${respuesta.status}\`);
    return respuesta.json();          // convierte el JSON en objeto
  })
  .then(usuarios => {
    console.log(\`Llegaron \${usuarios.length} usuarios\`);
    console.log(usuarios[0].name);
  })
  .catch(error => console.error('Algo falló:', error.message))
  .finally(() => console.log('Petición terminada'));`)}
    ${ui.warn('<code>fetch</code> <strong>no</strong> lanza error con un 404 o un 500: solo falla si no hay conexión. Por eso hay que revisar <code>respuesta.ok</code> manualmente.')}
`) +

s('Sintaxis moderna', 'async / await + try / catch', `
    ${ui.lead('<code>async/await</code> hace lo mismo que <code>.then()</code>, pero se lee de arriba hacia abajo, como código normal.')}
    ${ui.code(`
async function obtenerUsuarios() {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!respuesta.ok) throw new Error(\`HTTP \${respuesta.status}\`);

    const usuarios = await respuesta.json();
    return usuarios;
  } catch (error) {
    console.error('No se pudo cargar:', error.message);
    return [];
  }
}

// Las funciones async SIEMPRE devuelven una promesa
const usuarios = await obtenerUsuarios();   // (dentro de un módulo o función async)

// Varias peticiones en paralelo
const [posts, comentarios] = await Promise.all([
  fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
  fetch('https://jsonplaceholder.typicode.com/comments').then(r => r.json())
]);`)}
    ${ui.quiz('¿Qué pasa si olvidas el <code>await</code> en <code>const usuarios = obtenerUsuarios()</code>?', '<code>usuarios</code> será una <strong>Promesa pendiente</strong> (<code>Promise {&lt;pending&gt;}</code>), no el arreglo. Al hacer <code>usuarios.length</code> obtendrás <code>undefined</code>.')}
`) +

s('Librería', 'Axios: el cliente HTTP profesional', `
    ${ui.lead('Axios simplifica el consumo de APIs: convierte el JSON automáticamente, lanza error con los 4xx/5xx y permite configurar una URL base.')}
    <div class="grid md:grid-cols-2 gap-4">
        ${ui.code(`npm install axios`, 'terminal', 'bash')}
        ${ui.code(`<script src="https://cdn.jsdelivr.net/npm/axios@1.7.7/dist/axios.min.js"></script>`, 'o por CDN', 'html')}
    </div>
    ${ui.code(`
import axios from 'axios';

// Instancia con configuración común (buena práctica)
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000
});

// GET — leer
const { data: posts } = await api.get('/posts', { params: { userId: 1 } });

// POST — crear
const { data: nuevo } = await api.post('/posts', {
  title: 'Mi primer post',
  body: 'Creado desde Diseño Web II',
  userId: 1
});
console.log(nuevo.id);  // 101

// PUT — actualizar   |   DELETE — eliminar
await api.put('/posts/1', { title: 'Título editado' });
await api.delete('/posts/1');`, 'services/api.js')}
    ${ui.tabla(['', 'fetch', 'Axios'], [
        ['Instalación', 'Nativo del navegador', 'Librería externa (npm / CDN)'],
        ['Convertir JSON', 'Manual: <code>await res.json()</code>', 'Automático: <code>res.data</code>'],
        ['Errores 4xx / 5xx', 'Hay que revisar <code>res.ok</code>', 'Lanza error automáticamente'],
        ['Configuración global', 'No', '<code>axios.create()</code>, interceptores, timeout']
    ])}
`) +

s('Experiencia de usuario', 'Estados de carga, error y vacío', `
    ${ui.lead('Una petición tiene cuatro estados posibles, y tu interfaz debe mostrar algo en cada uno. Una pantalla en blanco mientras carga es un error de diseño.')}
    ${ui.cards([
        { icono: 'fas fa-spinner', titulo: 'Cargando', texto: 'Muestra un spinner o un "esqueleto" mientras llegan los datos.' },
        { icono: 'fas fa-triangle-exclamation', titulo: 'Error', texto: 'Mensaje claro y un botón "Reintentar". Nunca dejes el error solo en consola.' },
        { icono: 'fas fa-inbox', titulo: 'Vacío / Éxito', texto: 'Si no hay resultados, dilo ("No se encontraron productos"); si los hay, muéstralos.' }
    ])}
    ${ui.code(`
const contenedor = document.querySelector('#resultados');

async function buscarPokemon(nombre) {
  contenedor.innerHTML = '<p class="cargando">Buscando...</p>';    // ⏳ cargando

  try {
    const { data } = await axios.get(\`https://pokeapi.co/api/v2/pokemon/\${nombre.toLowerCase()}\`);

    contenedor.innerHTML = \`
      <article class="card">
        <img src="\${data.sprites.front_default}" alt="\${data.name}">
        <h3>\${data.name}</h3>
        <p>Tipo: \${data.types.map(t => t.type.name).join(', ')}</p>
      </article>\`;                                                      // ✅ éxito
  } catch (error) {
    const mensaje = error.response?.status === 404
      ? 'Ese Pokémon no existe 🤔'                                       // 📭 vacío
      : 'Error de conexión. Intenta de nuevo.';                         // ❌ error
    contenedor.innerHTML = \`<p class="error">\${mensaje}</p>\`;
  }
}`)}
`) +

ui.reto({
    titulo: 'Explorador de datos con API',
    descripcion: 'Construye una mini aplicación que consuma una API pública real y aplique todo lo de las Unidades 1 a 4.',
    pasos: [
        'Elige una API: <a class="underline" href="https://pokeapi.co" target="_blank">PokeAPI</a>, <a class="underline" href="https://jsonplaceholder.typicode.com" target="_blank">JSONPlaceholder</a> o <a class="underline" href="https://restcountries.com" target="_blank">REST Countries</a>.',
        'Crea un archivo <code>services/api.js</code> con una instancia de Axios (<code>baseURL</code>).',
        'Al cargar la página, lista los elementos en tarjetas generadas con el DOM.',
        'Agrega un buscador (evento <code>input</code>) y filtros usando <code>filter</code>.',
        'Implementa los estados de <strong>carga</strong>, <strong>error</strong> y <strong>vacío</strong>.',
        'Con JSONPlaceholder, agrega un formulario que haga un <code>POST</code> y muestre el elemento creado.'
    ],
    extra: 'Agrega paginación ("Cargar más") y guarda los favoritos del usuario en <code>localStorage</code>.'
}) +

ui.resumen([
    'Las peticiones a servidores son asíncronas para no congelar la interfaz.',
    'REST usa verbos HTTP: GET leer, POST crear, PUT actualizar, DELETE eliminar.',
    '<code>fetch</code> devuelve promesas y no falla con 404/500: revisa <code>res.ok</code>.',
    '<code>async/await</code> + <code>try/catch</code> es la forma legible de manejar promesas.',
    'Axios convierte el JSON solo, lanza errores HTTP y centraliza la configuración.',
    'Toda petición necesita estados visibles: cargando, error, vacío y éxito.'
])
);
})();
