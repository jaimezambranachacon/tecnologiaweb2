// content/texto_base_u03.js — Unidad 3: DOM, Eventos e Interactividad

const pag_texto_base_u03 = (() => {
const C = '#38bdf8'; // celeste
let n = 0;
const s = (tag, titulo, html) => ui.slide({ n: ++n, tag, titulo, color: C, html });

// Diagrama del árbol DOM
const arbol = `
<div class="rounded-2xl bg-slate-50 border border-slate-100 p-6 overflow-x-auto">
  <div class="min-w-[520px] flex flex-col items-center gap-3 text-xs font-mono">
    <span class="px-4 py-2 rounded-lg bg-[#003366] text-white font-bold">document</span>
    <i class="fas fa-arrow-down text-slate-300"></i>
    <span class="px-4 py-2 rounded-lg bg-[#00aaff] text-white font-bold">&lt;html&gt;</span>
    <div class="flex gap-16">
      <div class="flex flex-col items-center gap-3"><i class="fas fa-arrow-down text-slate-300"></i><span class="px-4 py-2 rounded-lg bg-sky-100 text-sky-800 font-bold">&lt;head&gt;</span><i class="fas fa-arrow-down text-slate-300"></i><span class="px-3 py-2 rounded-lg bg-white border">&lt;title&gt;</span></div>
      <div class="flex flex-col items-center gap-3"><i class="fas fa-arrow-down text-slate-300"></i><span class="px-4 py-2 rounded-lg bg-sky-100 text-sky-800 font-bold">&lt;body&gt;</span><i class="fas fa-arrow-down text-slate-300"></i>
        <div class="flex gap-3"><span class="px-3 py-2 rounded-lg bg-white border">&lt;h1&gt;</span><span class="px-3 py-2 rounded-lg bg-white border">&lt;ul id="lista"&gt;</span><span class="px-3 py-2 rounded-lg bg-white border">&lt;button&gt;</span></div>
      </div>
    </div>
  </div>
</div>`;

return ui.pagina(
ui.portada({
    unidad: 3, icono: 'fas fa-sitemap', color: C, horas: '24',
    titulo: 'DOM, Eventos', destacado: 'e Interactividad',
    intro: 'Aquí JavaScript empieza a <strong>tocar la página</strong>. El DOM es la representación viva del HTML en memoria: si lo cambias con código, la pantalla cambia al instante. Los eventos te permiten reaccionar a todo lo que hace el usuario.',
    objetivos: [
        'Entender el DOM como un árbol de nodos',
        'Seleccionar elementos con querySelector',
        'Modificar texto, atributos, clases y estilos',
        'Crear y eliminar elementos dinámicamente',
        'Responder a eventos con addEventListener',
        'Validar formularios y aplicar delegación de eventos'
    ]
}) +

s('Concepto', '¿Qué es el DOM?', `
    ${ui.lead('Cuando el navegador lee tu HTML, construye un árbol de objetos llamado <strong>DOM</strong> (Document Object Model). JavaScript no modifica el archivo .html: modifica ese árbol.')}
    ${arbol}
    ${ui.cards([
        { icono: 'fas fa-file-code', titulo: 'El archivo HTML', texto: 'Es texto estático guardado en el servidor. No cambia mientras el usuario navega.' },
        { icono: 'fas fa-diagram-project', titulo: 'El DOM', texto: 'Es el árbol vivo en la memoria del navegador. Cada etiqueta es un objeto con propiedades y métodos.' },
        { icono: 'fas fa-display', titulo: 'La pantalla', texto: 'Refleja el estado actual del DOM. Cambias el DOM → el navegador repinta la página.' }
    ])}
    ${ui.tip('En DevTools, la pestaña <strong>Elements</strong> muestra el DOM actual, no tu HTML original. Por eso ahí ves los elementos que JavaScript agrega.')}
`) +

s('Selección', 'Encontrar elementos en la página', `
    ${ui.code(`
<h1 id="titulo">Tienda UPDS</h1>
<ul id="lista">
  <li class="item">Mouse</li>
  <li class="item destacado">Laptop</li>
</ul>
<button class="btn-agregar">Agregar</button>`, 'index.html', 'html')}
    ${ui.code(`
// querySelector → el PRIMER elemento que coincide (selector CSS)
const titulo = document.querySelector('#titulo');
const boton  = document.querySelector('.btn-agregar');
const top1   = document.querySelector('#lista .destacado');

// querySelectorAll → TODOS los que coinciden (NodeList)
const items = document.querySelectorAll('.item');
items.forEach(li => console.log(li.textContent));

// Si no existe, querySelector devuelve null
const nada = document.querySelector('.no-existe');  // null`)}
    ${ui.tabla(['Método', 'Devuelve', 'Nota'], [
        ['<code>querySelector(sel)</code>', 'Un elemento o <code>null</code>', '✅ El más versátil: acepta cualquier selector CSS'],
        ['<code>querySelectorAll(sel)</code>', 'NodeList (se recorre con <code>forEach</code>)', '✅ Para listas de elementos'],
        ['<code>getElementById(id)</code>', 'Un elemento o <code>null</code>', 'Clásico; sin <code>#</code>']
    ])}
    ${ui.warn('<em>Cannot read properties of null</em> es el error más frecuente de esta unidad: significa que el selector no encontró nada. Revisa el nombre y que el script tenga <code>defer</code>.')}
`) +

s('Manipulación', 'Modificar, crear y eliminar elementos', `
    ${ui.code(`
const titulo = document.querySelector('#titulo');

// Texto y contenido
titulo.textContent = 'Tienda UPDS — Ofertas';

// Clases CSS (la forma recomendada de cambiar estilos)
titulo.classList.add('activo');
titulo.classList.remove('oculto');
titulo.classList.toggle('modo-oscuro');   // pone o quita

// Atributos
const img = document.querySelector('img');
img.setAttribute('alt', 'Logo de la tienda');
img.src = 'logo.png';

// Crear un elemento nuevo y agregarlo
const li = document.createElement('li');
li.textContent = 'Teclado mecánico';
li.classList.add('item');
document.querySelector('#lista').append(li);

// Eliminar un elemento
document.querySelector('.destacado')?.remove();`)}
    ${ui.cards([
        { icono: 'fas fa-font', titulo: 'textContent', texto: 'Inserta texto plano. Es <strong>seguro</strong>: si el texto contiene etiquetas, se muestran como texto.' },
        { icono: 'fas fa-code', titulo: 'innerHTML', texto: 'Interpreta HTML. Es útil para plantillas, pero <strong>nunca</strong> lo uses con datos escritos por el usuario.' },
        { icono: 'fas fa-palette', titulo: 'classList', texto: 'Prefiere cambiar clases antes que <code>element.style</code>: el estilo queda en el CSS, donde debe estar.' }
    ])}
    ${ui.warn('Insertar con <code>innerHTML</code> texto escrito por el usuario abre la puerta a ataques <strong>XSS</strong> (inyección de scripts). Para datos del usuario, usa <code>textContent</code>.')}
`) +

s('Eventos', 'Reaccionar a las acciones del usuario', `
    ${ui.lead('Un evento es algo que ocurre en la página: un clic, una tecla, un envío de formulario. Con <code>addEventListener</code> decides qué función se ejecuta cuando sucede.')}
    ${ui.code(`
const boton = document.querySelector('#contador');
let clics = 0;

boton.addEventListener('click', () => {
  clics++;
  boton.textContent = \`Clics: \${clics}\`;
});

// El objeto "event" trae información de lo que pasó
const buscador = document.querySelector('#buscar');
buscador.addEventListener('input', (event) => {
  console.log('El usuario escribió:', event.target.value);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') console.log('Cerrar modal');
});`)}
    ${ui.tabla(['Evento', 'Se dispara cuando...'], [
        ['<code>click</code>', 'Se hace clic en el elemento'],
        ['<code>input</code>', 'Cambia el valor de un campo (en cada tecla)'],
        ['<code>change</code>', 'Se confirma un cambio (select, checkbox, al salir del campo)'],
        ['<code>submit</code>', 'Se envía un formulario'],
        ['<code>keydown</code>', 'Se presiona una tecla'],
        ['<code>DOMContentLoaded</code>', 'El HTML terminó de cargar']
    ])}
    ${ui.warn('Escribe <code>addEventListener("click", saludar)</code>, no <code>saludar()</code>. Con paréntesis, la función se ejecuta en ese momento en lugar de esperar al clic.')}
`) +

s('Formularios', 'Capturar y validar datos', `
    ${ui.code(`
<form id="form-registro" novalidate>
  <input id="email" type="email" placeholder="correo@upds.edu.bo">
  <p id="error" class="error"></p>
  <button type="submit">Registrarme</button>
</form>`, 'index.html', 'html')}
    ${ui.code(`
const form  = document.querySelector('#form-registro');
const email = document.querySelector('#email');
const error = document.querySelector('#error');

form.addEventListener('submit', (e) => {
  e.preventDefault();  // ⛔ evita que la página se recargue

  const valor = email.value.trim();

  if (!valor.endsWith('@upds.edu.bo')) {
    error.textContent = 'Usa tu correo institucional';
    email.classList.add('invalido');
    return;
  }

  error.textContent = '';
  email.classList.remove('invalido');
  console.log('Registro enviado:', valor);
  form.reset();
});`)}
    ${ui.tip('<code>e.preventDefault()</code> es obligatorio en aplicaciones modernas: sin él, el navegador recarga la página al enviar el formulario y pierdes todo el estado.')}
`) +

s('Patrón avanzado', 'Delegación de eventos', `
    ${ui.lead('Si tienes 100 botones "Eliminar", no agregues 100 listeners: agrega <strong>uno solo</strong> en el contenedor padre y averigua qué hijo recibió el clic.')}
    ${ui.code(`
const lista = document.querySelector('#lista-tareas');

lista.addEventListener('click', (e) => {
  // ¿El clic fue en un botón de eliminar?
  const boton = e.target.closest('.btn-eliminar');
  if (!boton) return;

  boton.closest('li').remove();
});

// Funciona incluso con elementos creados DESPUÉS
function agregarTarea(texto) {
  const li = document.createElement('li');
  li.innerHTML = '<span></span> <button class="btn-eliminar">🗑️</button>';
  li.querySelector('span').textContent = texto;  // texto seguro
  lista.append(li);
}`)}
    ${ui.quiz('¿Por qué la delegación funciona con elementos que se crean después?', 'Porque los eventos <strong>burbujean</strong> (event bubbling): un clic en el botón sube por el árbol DOM hasta el <code>&lt;ul&gt;</code>, que ya existía desde el inicio y tiene el listener.')}
`) +

ui.reto({
    titulo: 'Lista de tareas (To-Do App)',
    descripcion: 'La aplicación clásica para dominar el DOM. Sin frameworks: solo HTML, CSS y JavaScript puro.',
    pasos: [
        'Crea un formulario con un campo de texto y un botón "Agregar".',
        'Al enviar (<code>submit</code> + <code>preventDefault</code>), crea un <code>&lt;li&gt;</code> con el texto y agrégalo a la lista.',
        'Valida que la tarea no esté vacía; muestra un mensaje de error en el DOM.',
        'Con <strong>delegación de eventos</strong>, permite marcar una tarea como completada (<code>classList.toggle</code>) y eliminarla.',
        'Muestra un contador de tareas pendientes que se actualice solo.',
        'Guarda las tareas en <code>localStorage</code> (Unidad 2) para que no se pierdan al recargar.'
    ],
    extra: 'Agrega filtros "Todas / Pendientes / Completadas" y un buscador que filtre mientras se escribe (evento <code>input</code>).'
}) +

ui.resumen([
    'El DOM es el árbol vivo del HTML en memoria; cambiarlo actualiza la pantalla.',
    '<code>querySelector</code> y <code>querySelectorAll</code> seleccionan con sintaxis CSS.',
    'Usa <code>textContent</code> para texto y <code>classList</code> para estilos.',
    '<code>createElement</code> + <code>append</code> crean contenido; <code>remove()</code> lo elimina.',
    '<code>addEventListener</code> conecta eventos con funciones; el objeto <code>event</code> da detalles.',
    'En formularios, siempre <code>e.preventDefault()</code>; para listas, delegación de eventos.'
])
);
})();
