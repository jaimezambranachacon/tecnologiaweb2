// content/texto_base_u05.js — Unidad 5: Vue.js, Componentes y Vite

const pag_texto_base_u05 = (() => {
const C = '#42b883'; // verde Vue
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

// Árbol de componentes
const arbol = `
<div class="rounded-2xl bg-slate-50 border border-slate-100 p-6 overflow-x-auto">
  <div class="min-w-[560px] flex flex-col items-center gap-3 text-xs font-mono">
    <span class="px-4 py-2 rounded-lg text-white font-bold" style="background:#42b883">App.vue</span>
    <i class="fas fa-arrow-down text-slate-300"></i>
    <div class="flex gap-6">
      <span class="px-3 py-2 rounded-lg bg-white border font-bold">BarraNavegacion.vue</span>
      <div class="flex flex-col items-center gap-3">
        <span class="px-3 py-2 rounded-lg bg-white border font-bold">ListaProductos.vue</span>
        <i class="fas fa-arrow-down text-slate-300"></i>
        <div class="flex gap-2"><span class="px-2 py-1.5 rounded bg-emerald-50 border border-emerald-200">TarjetaProducto</span><span class="px-2 py-1.5 rounded bg-emerald-50 border border-emerald-200">TarjetaProducto</span><span class="px-2 py-1.5 rounded bg-emerald-50 border border-emerald-200">…</span></div>
      </div>
      <span class="px-3 py-2 rounded-lg bg-white border font-bold">PiePagina.vue</span>
    </div>
  </div>
</div>`;

return ui.pagina(
ui.portada({
    unidad: 5, icono: 'fab fa-vuejs', color: C, horas: '32',
    titulo: 'Vue.js, Componentes', destacado: 'y Vite',
    intro: 'Has hecho todo "a mano": seleccionar elementos, actualizar el DOM, sincronizar datos y pantalla. Un <strong>framework reactivo</strong> como Vue.js lo hace por ti: tú describes <em>qué</em> mostrar según los datos, y Vue se encarga de <em>cómo</em> actualizar la página.',
    objetivos: [
        'Explicar la diferencia entre programación imperativa y declarativa',
        'Crear un proyecto profesional con Node.js, npm y Vite',
        'Usar la reactividad con ref() y computed()',
        'Dominar las directivas v-if, v-for, v-model y @click',
        'Construir componentes con props y emits',
        'Consumir APIs con Axios en onMounted y publicar la app'
    ]
}) +

s('Concepto', 'De imperativo a declarativo', `
    ${ui.lead('Con JavaScript puro <strong>das órdenes paso a paso</strong>. Con Vue <strong>declaras el resultado</strong> y la pantalla se mantiene sincronizada con los datos.')}
    <div class="grid xl:grid-cols-2 gap-4">
        ${ui.code(`
// Imperativo: JavaScript puro (Unidad 3)
let clics = 0;
const btn = document.querySelector('#btn');

btn.addEventListener('click', () => {
  clics++;
  btn.textContent = \`Clics: \${clics}\`;  // actualizar a mano
});`, 'vanilla.js')}
        ${ui.code(`
<script setup>
import { ref } from 'vue';
const clics = ref(0);
</script>

<template>
  <!-- Declarativo: la vista refleja el dato -->
  <button @click="clics++">Clics: {{ clics }}</button>
</template>`, 'Contador.vue', 'html')}
    </div>
    ${ui.cards([
        { icono: 'fas fa-bolt', titulo: 'Reactividad', texto: 'Cuando un dato cambia, Vue actualiza automáticamente <strong>solo</strong> las partes de la pantalla que lo usan.' },
        { icono: 'fas fa-puzzle-piece', titulo: 'Componentes', texto: 'La interfaz se divide en piezas reutilizables, cada una con su HTML, lógica y estilos.' },
        { icono: 'fas fa-seedling', titulo: 'Progresivo', texto: 'Puedes usarlo desde un CDN en una página existente o como proyecto completo con Vite.' }
    ])}
`) +

s('Herramientas', 'Crear el proyecto con Node, npm y Vite', `
    ${ui.lead('<strong>Node.js</strong> ejecuta JavaScript fuera del navegador, <strong>npm</strong> instala librerías y <strong>Vite</strong> es el servidor de desarrollo ultrarrápido que recarga la página al guardar.')}
    ${ui.code(`
# 1. Verifica que tienes Node.js instalado (versión 18 o superior)
node -v
npm -v

# 2. Crea el proyecto (responde las preguntas del asistente)
npm create vue@latest mi-tienda

# 3. Entra a la carpeta, instala dependencias y ejecuta
cd mi-tienda
npm install
npm run dev        # → http://localhost:5173`, 'terminal', 'bash')}
    ${ui.code(`
mi-tienda/
├── index.html            ← punto de entrada
├── package.json          ← dependencias y scripts
├── vite.config.js
└── src/
    ├── main.js           ← crea y monta la app
    ├── App.vue           ← componente raíz
    ├── components/       ← piezas reutilizables
    ├── views/            ← páginas (con Vue Router)
    ├── services/         ← llamadas a APIs (Axios)
    └── assets/           ← imágenes y CSS`, 'estructura', 'plaintext')}
    ${ui.tip('Instala en VS Code la extensión oficial <strong>Vue - Official</strong> para tener resaltado y autocompletado en los archivos <code>.vue</code>, y la extensión de navegador <strong>Vue.js devtools</strong>.')}
    ${ui.warn('Nunca subas la carpeta <code>node_modules/</code> a GitHub (pesa cientos de MB). Ya viene listada en el <code>.gitignore</code>; quien clone el proyecto solo ejecuta <code>npm install</code>.')}
`) +

s('Fundamentos', 'Reactividad y directivas', `
    ${ui.code(`
<script setup>
import { ref, computed } from 'vue';

const busqueda = ref('');
const productos = ref([
  { id: 1, nombre: 'Mouse',   precio: 80,   stock: 10 },
  { id: 2, nombre: 'Monitor', precio: 1500, stock: 0  },
  { id: 3, nombre: 'Teclado', precio: 220,  stock: 5  }
]);

// computed: se recalcula solo cuando cambian sus dependencias
const filtrados = computed(() =>
  productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase()))
);

const vender = (p) => p.stock--;
</script>

<template>
  <input v-model="busqueda" placeholder="Buscar producto...">

  <p v-if="filtrados.length === 0">No hay resultados 📭</p>

  <ul v-else>
    <li v-for="p in filtrados" :key="p.id" :class="{ agotado: p.stock === 0 }">
      {{ p.nombre }} — Bs. {{ p.precio }}
      <button @click="vender(p)" :disabled="p.stock === 0">Vender</button>
    </li>
  </ul>
</template>`, 'ListaProductos.vue', 'html')}
    ${ui.tabla(['Directiva', 'Para qué sirve', 'Equivalente en JS puro'], [
        ['<code>{{ dato }}</code>', 'Mostrar un valor en el HTML', '<code>el.textContent = dato</code>'],
        ['<code>v-if</code> / <code>v-else</code>', 'Mostrar u ocultar según una condición', '<code>append()</code> / <code>remove()</code>'],
        ['<code>v-for</code> + <code>:key</code>', 'Repetir un elemento por cada dato', 'Bucle + <code>createElement</code>'],
        ['<code>v-model</code>', 'Enlace bidireccional con inputs', 'Evento <code>input</code> + <code>value</code>'],
        ['<code>@click</code> (<code>v-on</code>)', 'Escuchar eventos', '<code>addEventListener</code>'],
        ['<code>:attr</code> (<code>v-bind</code>)', 'Atributos y clases dinámicas', '<code>setAttribute</code> / <code>classList</code>']
    ])}
    ${ui.warn('En el <code>&lt;script&gt;</code>, los <code>ref</code> se leen con <code>.value</code> (<code>busqueda.value</code>); en el <code>&lt;template&gt;</code>, Vue lo hace por ti (<code>{{ busqueda }}</code>).')}
`) +

s('Arquitectura', 'Componentes: props y emits', `
    ${ui.lead('Los datos bajan del padre al hijo mediante <strong>props</strong>; los avisos suben del hijo al padre mediante <strong>eventos (emits)</strong>.')}
    ${arbol}
    <div class="grid xl:grid-cols-2 gap-4">
        ${ui.code(`
<script setup>
const props = defineProps({
  producto: { type: Object, required: true }
});
const emit = defineEmits(['agregar']);
</script>

<template>
  <article class="tarjeta">
    <h3>{{ producto.nombre }}</h3>
    <p>Bs. {{ producto.precio }}</p>
    <button @click="emit('agregar', producto)">
      🛒 Agregar
    </button>
  </article>
</template>

<style scoped>
.tarjeta { border-radius: 1rem; padding: 1rem; }
</style>`, 'components/TarjetaProducto.vue', 'html')}
        ${ui.code(`
<script setup>
import { ref } from 'vue';
import TarjetaProducto from './components/TarjetaProducto.vue';

const productos = ref([/* ... */]);
const carrito = ref([]);

const alAgregar = (p) => carrito.value.push(p);
</script>

<template>
  <p>Carrito: {{ carrito.length }} productos</p>

  <TarjetaProducto
    v-for="p in productos"
    :key="p.id"
    :producto="p"
    @agregar="alAgregar"
  />
</template>`, 'App.vue', 'html')}
    </div>
    ${ui.tip('<code>&lt;style scoped&gt;</code> hace que el CSS afecte <strong>solo</strong> a ese componente. Se acabaron los conflictos de clases entre distintas partes de la página.')}
    ${ui.quiz('¿Puede un componente hijo modificar directamente una prop que recibió?', 'No. Las props son de <strong>solo lectura</strong> (flujo de datos en un solo sentido). Si el hijo necesita un cambio, emite un evento y el padre, que es el dueño del dato, lo modifica.')}
`) +

s('Integración', 'Ciclo de vida + Axios', `
    ${ui.lead('<code>onMounted</code> se ejecuta cuando el componente aparece en pantalla: es el lugar ideal para pedir datos a una API (Unidad 4).')}
    ${ui.code(`
import axios from 'axios';

const api = axios.create({ baseURL: 'https://pokeapi.co/api/v2' });

export const obtenerPokemons = (limite = 20) =>
  api.get('/pokemon', { params: { limit: limite } }).then(r => r.data.results);`, 'services/pokeapi.js')}
    ${ui.code(`
<script setup>
import { ref, onMounted } from 'vue';
import { obtenerPokemons } from '../services/pokeapi';

const pokemons = ref([]);
const cargando = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    pokemons.value = await obtenerPokemons(30);
  } catch (e) {
    error.value = 'No se pudo conectar con la API';
  } finally {
    cargando.value = false;
  }
});
</script>

<template>
  <p v-if="cargando">⏳ Cargando...</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <ul v-else>
    <li v-for="p in pokemons" :key="p.name">{{ p.name }}</li>
  </ul>
</template>`, 'views/Pokedex.vue', 'html')}
`) +

s('Producción', 'Navegación, build y despliegue', `
    ${ui.lead('Una SPA (Single Page Application) cambia de "página" sin recargar el navegador gracias a <strong>Vue Router</strong>. Al terminar, se compila y se publica en la nube.')}
    ${ui.code(`
import { createRouter, createWebHistory } from 'vue-router';
import Inicio from '../views/Inicio.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Inicio },
    { path: '/pokedex', component: () => import('../views/Pokedex.vue') },  // carga diferida
    { path: '/pokemon/:nombre', component: () => import('../views/Detalle.vue') }
  ]
});`, 'src/router/index.js')}
    ${ui.code(`<RouterLink to="/pokedex">Ver Pokédex</RouterLink>\n<RouterView />`, 'App.vue (template)', 'html')}
    ${ui.code(`
npm run build      # genera la carpeta dist/ optimizada
npm run preview    # prueba localmente la versión de producción`, 'terminal', 'bash')}
    ${ui.cards([
        { icono: 'fas fa-cloud-arrow-up', titulo: 'Netlify / Vercel', texto: 'Conecta tu repositorio de GitHub: cada <code>git push</code> publica una nueva versión automáticamente.' },
        { icono: 'fab fa-github', titulo: 'GitHub Pages', texto: 'Gratis para repositorios públicos. Requiere configurar <code>base</code> en <code>vite.config.js</code>.' },
        { icono: 'fas fa-gauge-high', titulo: 'Lighthouse', texto: 'Audita rendimiento y accesibilidad desde DevTools antes de entregar el Proyecto Formativo.' }
    ])}
`) +

ui.reto({
    titulo: 'Pokédex en Vue (base del Proyecto Formativo)',
    descripcion: 'Integra todo el semestre en una SPA publicada. Esta estructura es la misma que usarás en tu Proyecto Formativo con la API de tu organización.',
    pasos: [
        'Crea el proyecto con <code>npm create vue@latest</code> activando Vue Router.',
        'Crea <code>services/pokeapi.js</code> con una instancia de Axios.',
        'Vista <code>Pokedex.vue</code>: lista de 50 Pokémon con estados de carga y error (<code>onMounted</code>).',
        'Componente <code>TarjetaPokemon.vue</code> que reciba el Pokémon por <strong>props</strong> y emita <code>favorito</code>.',
        'Buscador con <code>v-model</code> + <code>computed</code> para filtrar en tiempo real.',
        'Ruta <code>/pokemon/:nombre</code> con el detalle (imagen, tipos, estadísticas).',
        'Publica en Netlify o Vercel y entrega la URL junto al repositorio de GitHub.'
    ],
    extra: 'Guarda los favoritos con <strong>Pinia</strong> (estado global) y persístelos en <code>localStorage</code>.'
}) +

ui.resumen([
    'Vue es declarativo: describes la vista según los datos y él actualiza el DOM.',
    'Node + npm + Vite: <code>npm create vue@latest</code>, <code>npm install</code>, <code>npm run dev</code>.',
    '<code>ref()</code> guarda estado reactivo; <code>computed()</code> deriva valores automáticamente.',
    'Directivas clave: <code>v-if</code>, <code>v-for</code> (+ <code>:key</code>), <code>v-model</code>, <code>@click</code>, <code>:attr</code>.',
    'Props bajan del padre al hijo; emits suben del hijo al padre.',
    'Pide datos en <code>onMounted</code>, navega con Vue Router y publica con <code>npm run build</code>.'
])
);
})();
