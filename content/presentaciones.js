// content/presentaciones.js
// Para agregar material: añade un objeto a la lista. tipo: 'pdf' o 'web'.

const presentaciones = [
    { tipo: 'pdf', tag: 'Apuntes PDF', titulo: 'Programación Web: HTML, CSS, JavaScript', desc: 'Apuntes para el alumno (Universidad Rey Juan Carlos).', url: 'https://gsyc.urjc.es/~mortuno/programacion_web.pdf' },
    { tipo: 'pdf', tag: 'Libro PDF', titulo: 'Eloquent JavaScript (4.ª ed.)', desc: 'Libro libre y oficial de Marijn Haverbeke: del lenguaje al navegador y Node.js (en inglés).', url: 'https://eloquentjavascript.net/Eloquent_JavaScript.pdf' },
    { tipo: 'web', tag: 'Guía Interactiva', titulo: 'El Tutorial de JavaScript Moderno', desc: 'javascript.info en español: del lenguaje básico al DOM, eventos y Fetch.', url: 'https://es.javascript.info/' },
    { tipo: 'web', tag: 'Documentación', titulo: 'Guía de JavaScript — MDN', desc: 'La referencia oficial del lenguaje, en español.', url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Guide' },
    { tipo: 'web', tag: 'Documentación', titulo: 'Introducción al DOM — MDN', desc: 'Qué es el DOM y cómo se manipula desde JavaScript.', url: 'https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model/Introduction' },
    { tipo: 'web', tag: 'Documentación', titulo: 'Axios: Primeros Pasos', desc: 'Cliente HTTP basado en promesas para consumir APIs REST (en español).', url: 'https://axios-http.com/es/docs/intro' },
    { tipo: 'web', tag: 'Documentación', titulo: 'Vite: Introducción', desc: 'Creación y ejecución de proyectos frontend modernos (en español).', url: 'https://es.vite.dev/guide/' },
    { tipo: 'web', tag: 'Documentación', titulo: 'Guía Oficial de Vue.js', desc: 'Componentes, reactividad y Composition API (en inglés).', url: 'https://vuejs.org/guide/introduction.html' }
];

const tarjeta_presentacion = (p) => {
    const c = p.tipo === 'pdf'
        ? { borde: 'hover:border-red-400', fondo: 'bg-red-100 text-red-500 group-hover:bg-red-500', texto: 'text-red-500', hover: 'group-hover:text-red-500', icono: 'fas fa-file-pdf', ext: 'text-red-400' }
        : { borde: 'hover:border-orange-400', fondo: 'bg-orange-100 text-orange-500 group-hover:bg-orange-500', texto: 'text-orange-500', hover: 'group-hover:text-orange-500', icono: 'fas fa-desktop', ext: 'text-orange-400' };
    return `
        <a href="${p.url}" target="_blank" class="group flex items-center p-4 md:p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white ${c.borde} hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full ${c.fondo} flex items-center justify-center group-hover:text-white group-hover:scale-110 transition-all shadow-sm flex-shrink-0">
                <i class="${c.icono} text-2xl"></i>
            </div>
            <div class="ml-6 flex-1">
                <span class="text-[10px] font-black uppercase tracking-widest ${c.texto} mb-1 block">${p.tag}</span>
                <h3 class="text-xl md:text-2xl font-black text-[#003366] ${c.hover} transition-colors leading-tight">${p.titulo}</h3>
                <p class="text-sm text-slate-500 mt-1">${p.desc}</p>
            </div>
            <i class="fas fa-external-link-alt opacity-0 group-hover:opacity-100 ${c.ext} transition-opacity hidden md:block text-xl"></i>
        </a>`;
};

const pag_presentaciones = `
<div class="bg-white min-h-screen p-8 md:p-16 text-slate-800">

    <header class="mb-16">
        <h1 class="text-5xl md:text-6xl font-black text-[#003366] tracking-tighter uppercase leading-none">
            PRESENTACIONES<br>
            <span class="text-[#00aaff]">& MATERIAL PDF</span>
        </h1>
        <p class="mt-4 text-xl text-slate-500 font-light">
            Apuntes, libros y guías de referencia para el desarrollo frontend.
        </p>
        <div class="h-2 w-24 bg-[#003366] mt-6"></div>
    </header>

    <div class="max-w-4xl space-y-4">
        ${presentaciones.map(tarjeta_presentacion).join('')}
    </div>
</div>
`;
