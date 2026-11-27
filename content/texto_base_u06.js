// content/texto_base_u06.js — Unidad 6 (capítulo final): IA en el Desarrollo Web

const pag_texto_base_u06 = (() => {
const C = '#f472b6'; // rosa IA
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

// Estilos propios del capítulo (animaciones)
const estilos = `
<style>
  .ia-hero { background: linear-gradient(120deg, #1e1b4b, #4c1d95, #9d174d, #0c4a6e, #1e1b4b); background-size: 400% 400%; animation: iaGradiente 14s ease infinite; }
  @keyframes iaGradiente { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
  .ia-orbe { position: absolute; border-radius: 9999px; filter: blur(60px); opacity: .45; animation: iaFlotar 9s ease-in-out infinite; }
  @keyframes iaFlotar { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px,-25px); } }
  .ia-linea { overflow: hidden; white-space: nowrap; width: 0; animation: iaEscribir 1.6s steps(48, end) forwards; }
  @keyframes iaEscribir { to { width: 100%; } }
  .ia-cursor::after { content: '▋'; margin-left: 2px; animation: iaParpadeo 1s step-end infinite; color: #f472b6; }
  @keyframes iaParpadeo { 50% { opacity: 0; } }
  .ia-borde { position: relative; border-radius: 1.5rem; padding: 2px; background: linear-gradient(120deg, #f472b6, #a78bfa, #38bdf8, #34d399, #f472b6); background-size: 300% 300%; animation: iaGradiente 6s linear infinite; }
  @media (prefers-reduced-motion: reduce) { .ia-hero, .ia-orbe, .ia-borde { animation: none; } .ia-linea { animation: none; width: 100%; } }
</style>`;

const portada = `
<header class="ia-hero relative overflow-hidden rounded-[2.5rem] text-white p-8 md:p-14 shadow-2xl mb-16">
  <span class="ia-orbe w-72 h-72 bg-fuchsia-500 -top-20 -left-16"></span>
  <span class="ia-orbe w-80 h-80 bg-sky-500 -bottom-24 right-0" style="animation-delay:-4s"></span>
  <div class="relative grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
    <div>
      <span class="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-pink-200">
        <i class="fas fa-wand-magic-sparkles"></i> Capítulo final • Unidad 6
      </span>
      <h1 class="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none mt-6">
        Inteligencia<br>Artificial<br><span class="bg-gradient-to-r from-pink-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">en el Desarrollo Web</span>
      </h1>
      <p class="mt-6 text-pink-50/90 text-lg font-light leading-relaxed">
        La IA ya forma parte del trabajo diario de un desarrollador. Este capítulo te enseña a usarla como un <strong>copiloto</strong>: para programar más rápido, aprender mejor e incluso integrarla dentro de tus propias aplicaciones, <strong>sin dejar de ser tú quien piensa</strong>.
      </p>
      <div class="flex flex-wrap gap-3 mt-8 text-xs font-bold">
        <span class="px-4 py-2 rounded-full bg-white/10 border border-white/20"><i class="fas fa-comments mr-2 text-pink-300"></i>Prompts efectivos</span>
        <span class="px-4 py-2 rounded-full bg-white/10 border border-white/20"><i class="fas fa-code mr-2 text-violet-300"></i>IA en tu app Vue</span>
        <span class="px-4 py-2 rounded-full bg-white/10 border border-white/20"><i class="fas fa-scale-balanced mr-2 text-sky-300"></i>Uso ético</span>
        <span class="px-4 py-2 rounded-full bg-white/10 border border-white/20"><i class="fas fa-clock mr-2 text-emerald-300"></i>16 horas</span>
      </div>
    </div>
    <div class="rounded-2xl bg-black/40 border border-white/10 shadow-2xl overflow-hidden font-mono text-[12px] md:text-[13px]">
      <div class="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
        <span class="w-3 h-3 rounded-full bg-red-400"></span><span class="w-3 h-3 rounded-full bg-amber-400"></span><span class="w-3 h-3 rounded-full bg-emerald-400"></span>
        <span class="ml-auto text-[10px] text-white/50">asistente-ia</span>
      </div>
      <div class="p-5 space-y-2 leading-relaxed">
        <p class="ia-linea text-pink-300">› Crea un componente Vue que liste productos</p>
        <p class="ia-linea text-pink-300" style="animation-delay:1.6s">  desde /api/productos, con estado de carga.</p>
        <p class="ia-linea text-white/50" style="animation-delay:3.4s">✓ Generando ListaProductos.vue …</p>
        <p class="ia-linea text-sky-300" style="animation-delay:4.6s">const productos = ref([]);</p>
        <p class="ia-linea text-sky-300" style="animation-delay:5.8s">const cargando = ref(true);</p>
        <p class="ia-linea text-violet-300" style="animation-delay:7s">onMounted(async () =&gt; { … });</p>
        <p class="ia-linea text-emerald-300 ia-cursor" style="animation-delay:8.2s">› Ahora explícame cada línea 🤔</p>
      </div>
    </div>
  </div>
</header>`;

return estilos + ui.pagina(
portada +

s('Panorama', 'El desarrollador aumentado', `
    ${ui.lead('La IA no reemplaza al desarrollador: <strong>amplifica</strong> al que sabe lo que está haciendo. Por eso estudiaste las Unidades 1 a 5 antes de llegar aquí.')}
    ${ui.cards([
        { icono: 'fas fa-comments', titulo: 'Asistentes conversacionales', texto: '<strong>Claude</strong>, ChatGPT, Gemini. Explican conceptos, revisan errores, proponen código y te ayudan a planificar.' },
        { icono: 'fas fa-laptop-code', titulo: 'IA dentro del editor', texto: '<strong>GitHub Copilot</strong>, <strong>Claude Code</strong>, Cursor. Autocompletan, editan varios archivos y ejecutan tareas en tu proyecto.' },
        { icono: 'fas fa-palette', titulo: 'Generadores de interfaces', texto: 'v0, Bolt, Lovable, Figma AI. Convierten una descripción o un boceto en un prototipo navegable.' }
    ])}
    <div class="ia-borde">
      <div class="rounded-[1.4rem] bg-white p-6 md:p-8 grid md:grid-cols-3 gap-6 text-center">
        <div><p class="text-4xl mb-2">🧠</p><p class="font-black text-[#003366]">Tú piensas</p><p class="text-xs text-slate-500">Defines el problema, la arquitectura y los criterios de calidad.</p></div>
        <div><p class="text-4xl mb-2">⚡</p><p class="font-black text-[#003366]">La IA acelera</p><p class="text-xs text-slate-500">Genera borradores, repetitivos y alternativas en segundos.</p></div>
        <div><p class="text-4xl mb-2">🔍</p><p class="font-black text-[#003366]">Tú verificas</p><p class="text-xs text-slate-500">Lees, pruebas y entiendes cada línea antes de entregarla.</p></div>
      </div>
    </div>
`) +

s('Prompt engineering', 'Cómo pedirle código a la IA', `
    ${ui.lead('La calidad de la respuesta depende de la calidad de la pregunta. Un buen prompt tiene cinco ingredientes:')}
    <div class="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
        ${[
            ['fas fa-user-tie', 'Rol', 'Quién debe ser la IA'],
            ['fas fa-layer-group', 'Contexto', 'Tu proyecto y tecnologías'],
            ['fas fa-bullseye', 'Tarea', 'Qué necesitas exactamente'],
            ['fas fa-ruler-combined', 'Restricciones', 'Reglas que debe cumplir'],
            ['fas fa-list-check', 'Formato', 'Cómo quieres la respuesta']
        ].map(([i, t, d], k) => `
        <div class="p-4 rounded-2xl bg-gradient-to-b from-pink-50 to-violet-50 border border-pink-100">
            <span class="text-[10px] font-black text-pink-500">${k + 1}</span>
            <i class="${i} block text-2xl text-violet-500 my-2"></i>
            <p class="font-black text-[#003366] text-sm">${t}</p>
            <p class="text-[11px] text-slate-500">${d}</p>
        </div>`).join('')}
    </div>
    <div class="grid xl:grid-cols-2 gap-4">
        <div>
            <p class="font-black text-rose-600 mb-2"><i class="fas fa-xmark mr-2"></i>Prompt pobre</p>
            ${ui.code(`hazme un login`, 'prompt.txt', 'plaintext')}
            <p class="text-xs text-slate-500 mt-2">Resultado: código genérico, quizá en otro framework, sin validaciones y difícil de integrar.</p>
        </div>
        <div>
            <p class="font-black text-emerald-600 mb-2"><i class="fas fa-check mr-2"></i>Prompt efectivo</p>
            ${ui.code(`
Actúa como desarrollador frontend senior.               ← ROL
Estoy creando una SPA con Vue 3 (Composition API,
<script setup>), Vite y Axios.                          ← CONTEXTO
Crea un componente FormLogin.vue con email y
contraseña que haga POST a /api/login.                  ← TAREA
- Valida email institucional (@upds.edu.bo)
- Muestra estados de carga y error
- Sin librerías adicionales                             ← RESTRICCIONES
Devuelve solo el código y luego una lista breve
explicando las decisiones.                              ← FORMATO`, 'prompt.txt', 'plaintext')}
        </div>
    </div>
    ${ui.tip('Trabaja por iteraciones: pide algo pequeño, revísalo y luego pide mejoras ("ahora agrega accesibilidad", "refactoriza en dos componentes"). Es mejor que pedir toda la aplicación de una vez.')}
`) +

s('Metodología', 'La IA en cada fase de tu Proyecto Formativo', `
    ${ui.tabla(['Fase', 'La IA te ayuda a…', 'Tú decides y verificas…'], [
        ['<strong>1. Análisis</strong>', 'Proponer preguntas para entrevistar a la organización y redactar historias de usuario.', 'Qué necesita realmente el cliente.'],
        ['<strong>2. Prototipo</strong>', 'Generar ideas de layout, paletas de color y textos de interfaz (microcopy).', 'Usabilidad, identidad visual y accesibilidad.'],
        ['<strong>3. Componentes</strong>', 'Escribir el esqueleto de componentes Vue y estilos repetitivos.', 'Que cada componente tenga una sola responsabilidad.'],
        ['<strong>4. API</strong>', 'Crear el servicio Axios, datos de prueba (JSON) y manejo de errores.', 'Que los endpoints y los datos sean los reales.'],
        ['<strong>5. Depuración</strong>', 'Explicar mensajes de error de la consola y sugerir causas.', 'Reproducir el error y confirmar la solución.'],
        ['<strong>6. Documentación</strong>', 'Redactar el README y revisar la redacción del informe IMRD.', 'Que el contenido sea tuyo y esté bien citado (APA 7).']
    ])}
    ${ui.code(`
Este es mi error en la consola del navegador:

  Uncaught TypeError: Cannot read properties of undefined (reading 'map')
      at ListaProductos.vue:14

Y este es mi componente: [pega el código]

Explícame por qué ocurre, qué línea lo provoca y cómo
solucionarlo. No reescribas todo el componente.`, 'prompt de depuración', 'plaintext')}
    ${ui.quiz('¿Qué es lo más probable en ese error?', 'Que se intente hacer <code>productos.map()</code> antes de que lleguen los datos de la API (la variable aún es <code>undefined</code>). Se soluciona inicializando con <code>ref([])</code> y mostrando un estado de carga con <code>v-if</code>: exactamente lo que viste en las Unidades 4 y 5.')}
`) +

s('Proyecto práctico', 'Integra IA dentro de tu aplicación Vue', `
    ${ui.lead('Ahora el salto más llamativo: que <strong>tu propia aplicación</strong> tenga un asistente inteligente, por ejemplo un chat que responda preguntas frecuentes de la organización.')}
    <div class="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3 rounded-2xl bg-slate-50 border border-slate-100 p-6 text-center">
        <div class="p-5 rounded-2xl bg-white shadow-sm"><i class="fab fa-vuejs text-3xl text-emerald-500 mb-2"></i><p class="font-black text-[#003366] text-sm">Frontend Vue</p><p class="text-[11px] text-slate-500">ChatAsistente.vue</p></div>
        <i class="fas fa-arrow-right text-slate-300 hidden md:block"></i>
        <div class="p-5 rounded-2xl bg-white shadow-sm border-2 border-pink-200"><i class="fab fa-node-js text-3xl text-green-600 mb-2"></i><p class="font-black text-[#003366] text-sm">Tu servidor (Express)</p><p class="text-[11px] text-slate-500">Guarda la API key 🔐</p></div>
        <i class="fas fa-arrow-right text-slate-300 hidden md:block"></i>
        <div class="p-5 rounded-2xl bg-white shadow-sm"><i class="fas fa-brain text-3xl text-violet-500 mb-2"></i><p class="font-black text-[#003366] text-sm">API de Claude</p><p class="text-[11px] text-slate-500">Modelo de lenguaje</p></div>
    </div>
    ${ui.warn('<strong>Nunca</strong> pongas una API key en el código de Vue: todo lo que llega al navegador es público y cualquiera podría usar tu clave (y tu saldo). La clave vive solo en el servidor, dentro de un archivo <code>.env</code> que no se sube a GitHub.')}
    ${ui.code(`
mkdir servidor-ia && cd servidor-ia
npm init -y
npm install express cors @anthropic-ai/sdk

# Archivo .env  (agrégalo a .gitignore)
ANTHROPIC_API_KEY=tu-clave-secreta

# Ejecutar (Node 20.6+ lee el .env sin librerías extra)
node --env-file=.env server.js`, 'terminal', 'bash')}
    ${ui.code(`
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));  // solo tu app Vue
app.use(express.json());

const client = new Anthropic();  // lee ANTHROPIC_API_KEY del entorno

app.post('/api/chat', async (req, res) => {
  const { mensaje } = req.body;
  if (!mensaje?.trim()) return res.status(400).json({ error: 'Mensaje vacío' });

  try {
    const respuesta = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      system: 'Eres el asistente virtual de la Tienda UPDS. Responde en español, '
            + 'de forma breve y amable. Si no sabes algo, dilo.',
      messages: [{ role: 'user', content: mensaje }],
      // Si el modelo rechaza la consulta, la API reintenta con otro modelo
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default'
    });

    if (respuesta.stop_reason === 'refusal') {
      return res.json({ texto: 'Lo siento, no puedo ayudarte con esa consulta.' });
    }

    const texto = respuesta.content
      .filter(bloque => bloque.type === 'text')
      .map(bloque => bloque.text)
      .join('');

    res.json({ texto });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: 'Demasiadas consultas, espera un momento.' });
    }
    if (error instanceof Anthropic.APIError) {
      return res.status(502).json({ error: 'El servicio de IA no respondió.' });
    }
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

app.listen(3000, () => console.log('🤖 Servidor IA en http://localhost:3000'));`, 'servidor-ia/server.js')}
    ${ui.code(`
<script setup>
import { ref } from 'vue';
import axios from 'axios';

const mensaje = ref('');
const conversacion = ref([]);
const pensando = ref(false);

async function enviar() {
  const texto = mensaje.value.trim();
  if (!texto) return;

  conversacion.value.push({ autor: 'tú', texto });
  mensaje.value = '';
  pensando.value = true;

  try {
    const { data } = await axios.post('http://localhost:3000/api/chat', { mensaje: texto });
    conversacion.value.push({ autor: 'asistente', texto: data.texto });
  } catch (e) {
    const error = e.response?.data?.error ?? 'Sin conexión con el servidor.';
    conversacion.value.push({ autor: 'asistente', texto: '⚠️ ' + error });
  } finally {
    pensando.value = false;
  }
}
</script>

<template>
  <section class="chat">
    <p v-for="(m, i) in conversacion" :key="i" :class="m.autor">
      <strong>{{ m.autor }}:</strong> {{ m.texto }}
    </p>
    <p v-if="pensando" class="pensando">🤖 Escribiendo…</p>

    <form @submit.prevent="enviar">
      <input v-model="mensaje" placeholder="Pregunta sobre horarios, productos, precios…">
      <button :disabled="pensando">Enviar</button>
    </form>
  </section>
</template>`, 'src/components/ChatAsistente.vue', 'html')}
    ${ui.tip('El <code>system</code> es la "personalidad" del asistente. Agrega ahí la información real de tu organización (horarios, servicios, precios) para que responda con datos concretos y no invente.')}
`) +

s('Criterio profesional', 'Riesgos, ética y uso responsable', `
    ${ui.cards([
        { icono: 'fas fa-ghost', titulo: 'Alucinaciones', texto: 'La IA puede inventar funciones, librerías o datos con total seguridad. Todo lo que genera es un <em>borrador</em> hasta que lo verifiques.' },
        { icono: 'fas fa-shield-halved', titulo: 'Seguridad', texto: 'El código generado puede tener vulnerabilidades (XSS, claves expuestas). Revísalo con lo que aprendiste en la Unidad 3.' },
        { icono: 'fas fa-user-lock', titulo: 'Privacidad', texto: 'Nunca pegues contraseñas, claves de API ni datos personales de clientes en un chat de IA.' }
    ])}
    ${ui.quiz('La IA te sugiere ejecutar <code>npm install vue-super-validator</code>. ¿Qué haces antes?', 'Buscar el paquete en <a class="text-sky-600 underline" href="https://www.npmjs.com" target="_blank">npmjs.com</a>: verificar que existe, que tiene descargas, mantenimiento reciente y un repositorio real. Los atacantes publican paquetes con los nombres que la IA suele inventar para que la gente los instale por error.')}
    <div class="rounded-2xl bg-[#001f3f] text-white p-6 md:p-8">
        <p class="text-[10px] font-black uppercase tracking-[0.3em] text-pink-300 mb-3"><i class="fas fa-graduation-cap mr-2"></i>Integridad académica</p>
        <p class="text-sm text-blue-50 mb-4">Usar IA está permitido en esta materia; <strong>ocultarlo no</strong>. En tu informe IMRD agrega una sección "Uso de herramientas de IA" indicando qué herramienta usaste, para qué y cómo verificaste el resultado. Cítala en APA 7:</p>
        ${ui.code(`Anthropic. (2026). Claude (versión Opus 5.5) [Modelo de lenguaje grande]. https://claude.ai`, 'referencia APA 7', 'plaintext')}
    </div>
    <div class="ia-borde">
      <div class="rounded-[1.4rem] bg-white p-6 md:p-8 text-center">
        <p class="text-2xl md:text-3xl font-black text-[#003366] leading-tight">"Si no puedes explicar el código, <span class="text-pink-500">no lo entregues</span>."</p>
        <p class="text-sm text-slate-500 mt-3">En la sustentación del Proyecto Formativo se te pedirá modificar tu código en vivo. La IA no podrá hacerlo por ti.</p>
      </div>
    </div>
`) +

ui.reto({
    titulo: 'Asistente inteligente para tu organización',
    descripcion: 'El cierre del semestre: agrega un asistente con IA a la aplicación de tu Proyecto Formativo y documenta cómo la IA te ayudó a construirla.',
    pasos: [
        'Crea el servidor <code>servidor-ia</code> con Express y el SDK de Anthropic; guarda la clave en <code>.env</code>.',
        'Escribe un <code>system</code> con la información real de la organización (servicios, horarios, contacto).',
        'Integra el componente <code>ChatAsistente.vue</code> en tu SPA como un botón flotante que abre el chat.',
        'Maneja los estados: escribiendo, error de conexión y mensaje vacío.',
        'Lleva una <strong>bitácora de prompts</strong>: los 5 prompts más útiles que usaste en el proyecto, qué generó la IA y qué corregiste tú.',
        'Agrega la sección "Uso de herramientas de IA" en tu informe IMRD con su cita APA 7.'
    ],
    extra: 'Envía al servidor el historial completo de la conversación (no solo el último mensaje) para que el asistente recuerde el contexto, y muestra la respuesta en streaming, palabra por palabra.'
}) +

ui.resumen([
    'La IA amplifica al desarrollador que entiende los fundamentos; no los reemplaza.',
    'Un buen prompt tiene rol, contexto, tarea, restricciones y formato.',
    'Usa la IA en cada fase del proyecto, pero las decisiones y la verificación son tuyas.',
    'Para integrar IA en tu app: Vue → tu servidor (con la API key) → API del modelo.',
    'Verifica siempre: alucinaciones, paquetes inexistentes y vulnerabilidades.',
    'Declara y cita el uso de IA; si no puedes explicar el código, no lo entregues.'
])
);
})();
