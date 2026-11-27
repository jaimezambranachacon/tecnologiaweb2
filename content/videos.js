// content/videos.js
// Para agregar un video: añade un objeto a la lista correspondiente.
// Si "url" está vacío, la tarjeta se muestra como "Próximamente".

// Grabaciones propias de clase (archivos en Plataforma/08_02_diapostivias_y_pdfs/videos).
// Sube cada .mp4 a YouTube (no listado) o Google Drive y pega el enlace en "url".
const videos_clase = [
    { tag: 'Clase 01', titulo: 'JavaScript Puro', desc: 'Primeros pasos con JavaScript en el navegador: variables, funciones y el DOM.', url: '' },
    { tag: 'Clase 02', titulo: 'Instalación de Node.js en Laravel', desc: 'Preparación del entorno: Node.js integrado a un proyecto Laravel.', url: '' },
    { tag: 'Clase 03', titulo: 'Node.js y npm install', desc: 'Gestión de paquetes con npm y estructura de un proyecto Node.', url: '' },
    { tag: 'Clase 04', titulo: 'Angular', desc: 'Creación de un proyecto Angular y su estructura de componentes.', url: '' },
    { tag: 'Clase 05', titulo: 'Hola Mundo con React', desc: 'Primer proyecto React: componentes y JSX.', url: '' },
    { tag: 'Clase 06', titulo: 'React con Bootstrap', desc: 'Interfaces responsive combinando React y Bootstrap.', url: '' },
    { tag: 'Clase 07', titulo: 'Construcción Web con Node', desc: 'Construcción de un sitio web apoyado en el ecosistema Node.', url: '' },
    { tag: 'Clase 08', titulo: 'Vue con Node', desc: 'Proyecto Vue.js creado y ejecutado con Node y npm.', url: '' }
];

// Videos de apoyo de la web (enlaces verificados).
const videos_web = [
    { tag: 'Conceptos Base', titulo: 'Arquitectura Cliente/Servidor', desc: '¿Cómo funciona la web por debajo? El ciclo de petición y respuesta.', url: 'https://www.youtube.com/watch?v=lC6JOQLIgp0' },
    { tag: 'JavaScript', titulo: 'Curso Completo de JavaScript desde Cero', desc: 'Variables, tipos de datos, funciones, objetos y arrays para principiantes.', url: 'https://www.youtube.com/watch?v=1glVfFxj8a4' },
    { tag: 'DOM', titulo: 'JavaScript para Manipulación del DOM', desc: 'Seleccionar, crear y modificar elementos de la página con proyectos prácticos.', url: 'https://www.youtube.com/watch?v=koiPxFFiqJ4' },
    { tag: 'Eventos', titulo: 'Manejadores de Eventos y addEventListener', desc: 'Cómo responder a las acciones del usuario (#jonmircha).', url: 'https://www.youtube.com/watch?v=IQchmLGDXgU' },
    { tag: 'APIs', titulo: 'Async & Await con Fetch y Axios', desc: 'Consumo de APIs REST con código asíncrono moderno.', url: 'https://www.youtube.com/watch?v=stiPdlSkTOI' },
    { tag: 'APIs', titulo: 'Fetch vs Axios: ¿Cuál usar?', desc: 'Comparación práctica de las dos formas de consumir APIs.', url: 'https://www.youtube.com/watch?v=E5Mm6eAwyyM' },
    { tag: 'Node.js', titulo: 'Curso de Node.js Completo desde Cero (midudev)', desc: 'Lista de reproducción: Node, npm, Express y APIs REST.', url: 'https://www.youtube.com/playlist?list=PLUofhDIg_38qm2oPOV-IRTTEKyrVBBaU7' },
    { tag: 'Vue.js', titulo: 'Vue 3 con Composition API y Vite', desc: 'Componentes, props/emits, estado y rutas, desde cero.', url: 'https://www.youtube.com/watch?v=7f7nNgZOAUc' },
    { tag: 'Vue.js', titulo: 'Curso de Vue.js 3 en Español', desc: 'Lista de reproducción completa, de principiante a avanzado.', url: 'https://www.youtube.com/playlist?list=PLg-z1C9R1jutezByZ3WmH8NE_JqYBsDOA' }
];

const tarjeta_video = (v) => v.url ? `
        <a href="${v.url}" target="_blank" class="group flex items-center p-4 md:p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-[#00aaff] hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full bg-[#003366] flex items-center justify-center text-white group-hover:bg-[#00aaff] group-hover:scale-110 transition-all shadow-md flex-shrink-0">
                <i class="fas fa-play text-2xl ml-1"></i>
            </div>
            <div class="ml-6">
                <span class="text-[10px] font-black uppercase tracking-widest text-[#00aaff] mb-1 block">${v.tag}</span>
                <h3 class="text-xl md:text-2xl font-black text-[#003366] group-hover:text-[#00aaff] transition-colors leading-tight">${v.titulo}</h3>
                <p class="text-sm text-slate-500 mt-1">${v.desc}</p>
            </div>
        </a>` : `
        <div class="flex items-center p-4 md:p-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl opacity-70">
            <div class="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 flex-shrink-0">
                <i class="fas fa-video text-2xl"></i>
            </div>
            <div class="ml-6">
                <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">${v.tag} • Próximamente</span>
                <h3 class="text-xl md:text-2xl font-black text-slate-500 leading-tight">${v.titulo}</h3>
                <p class="text-sm text-slate-400 mt-1">${v.desc}</p>
            </div>
        </div>`;

const pag_videos = `
<div class="bg-white min-h-screen p-8 md:p-16 text-slate-800">

    <header class="mb-16">
        <h1 class="text-5xl md:text-6xl font-black text-[#003366] tracking-tighter uppercase leading-none">
            VIDEOTECA<br>
            <span class="text-[#00aaff]">DE APRENDIZAJE</span>
        </h1>
        <p class="mt-4 text-xl text-slate-500 font-light">
            Clases grabadas del módulo y material audiovisual de apoyo.
        </p>
        <div class="h-2 w-24 bg-[#003366] mt-6"></div>
    </header>

    <h2 class="text-[11px] font-black text-[#00aaff] tracking-[0.3em] uppercase mb-4">01. Clases Grabadas del Docente</h2>
    <div class="max-w-4xl space-y-4 mb-16">
        ${videos_clase.map(tarjeta_video).join('')}
    </div>

    <h2 class="text-[11px] font-black text-[#00aaff] tracking-[0.3em] uppercase mb-4">02. Videos de Apoyo de la Web</h2>
    <div class="max-w-4xl space-y-4">
        ${videos_web.map(tarjeta_video).join('')}
    </div>
</div>
`;
