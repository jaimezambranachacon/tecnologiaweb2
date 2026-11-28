// content/cronograma.js
// Cronograma de contenidos + actividades evaluables (01/12/2026 al 23/12/2026, lunes a viernes).
// Todo se genera desde los datos de abajo: edita CRONO_DIAS o CRONO_ACTIVIDADES y la página
// y el código HTML para Moodle se actualizan solos.

const CRONO_CRITERIOS = [
    { n: 1, peso: 30, texto: 'Identifica las características de páginas web interactivas, dinámicas y responsive considerando lenguajes de programación establecidos.', detalle: 'Actividades 1 a 7: entregables cortos (10), asistencia (10) y Duolingo (10).' },
    { n: 2, peso: 30, texto: 'Utiliza el modelo DOM para la interfaz de programación de aplicaciones en base a estándares establecidos.', detalle: 'Actividad 8: informe (15) y proyecto final (15).' },
    { n: 3, peso: 40, texto: 'Diseña páginas web dinámicas e interactivas utilizando formularios javascript y características de HTML5 - CSS3.', detalle: 'Entregable final 02: conocimiento (20), exposición (15) y test final del 23/12 (5).' }
];

// Proyecto formativo del módulo (se muestra al inicio de la página)
const CRONO_PROYECTO = {
    titulo: 'Web Viva con IA',
    subtitulo: 'Aplicaciones web interactivas para organizaciones de Santa Cruz, construidas con herramientas de inteligencia artificial y criterio de ingeniero.',
    problema: [
        'En Santa Cruz de la Sierra, gran parte de los pequeños comercios, clínicas, unidades educativas, emprendimientos y asociaciones dependen de un sitio web estático que nadie actualiza, de una página de Facebook o de un número de WhatsApp. El cliente no puede buscar en un catálogo, filtrar por precio o categoría, consultar disponibilidad ni registrar un pedido o una reserva por su cuenta. Toda la atención se resuelve de forma manual, mensaje por mensaje, lo que satura al personal, genera respuestas tardías, información desactualizada y la pérdida de clientes que buscan una respuesta inmediata.',
        'Al mismo tiempo, la forma de construir software cambió. Herramientas como ChatGPT, Claude, Gemini, GitHub Copilot, v0 o los asistentes de Figma permiten generar interfaces, código, datos de prueba y documentación en minutos. Sin embargo, muchos estudiantes y desarrolladores las usan sin método: copian código que no entienden, no verifican si funciona ni si es seguro, no citan su origen, exponen datos sensibles en los prompts y terminan con proyectos difíciles de mantener o que no pueden defender. La IA se convierte en un atajo que reemplaza el aprendizaje en lugar de potenciarlo.',
        'El problema, entonces, es doble: las organizaciones locales no cuentan con aplicaciones web interactivas que respondan a sus usuarios en tiempo real, y los futuros ingenieros no tienen una metodología clara para usar la inteligencia artificial de manera crítica, verificable y ética dentro del proceso de desarrollo frontend.'
    ],
    proposito: 'Diseñar, desarrollar y publicar una SPA en Vue.js para una organización real de nuestro medio, que consuma una API REST con Axios, integrando herramientas de IA en cada fase del desarrollo y documentando de forma rigurosa cómo se usaron, qué se verificó y qué se corrigió.',
    fases: [
        ['1. Análisis y requerimientos', 'ChatGPT · Claude · Gemini', 'Entrevista simulada al cliente, historias de usuario y lista de requerimientos.'],
        ['2. Prototipo de interfaz', 'Figma AI · v0 · Uizard', 'Wireframes y mockups a partir de una descripción; ajuste manual al branding.'],
        ['3. Desarrollo de código', 'GitHub Copilot · Claude · Cursor', 'Componentes Vue, lógica de eventos y consumo de la API con Axios.'],
        ['4. Datos y API', 'ChatGPT · Mockaroo · JSON Server', 'Generación de datos de prueba realistas y simulación de la API REST.'],
        ['5. Depuración y pruebas', 'Asistentes de IA · Lighthouse', 'Explicación de errores, casos de prueba y mejoras de accesibilidad y rendimiento.'],
        ['6. Documentación y exposición', 'Claude · Gamma · NotebookLM', 'Redacción técnica del informe, README y apoyo para las diapositivas.']
    ],
    investigacion: [
        'Bitácora de IA: tabla con fase, herramienta, prompt principal, resultado obtenido y qué se modificó o corrigió a mano.',
        'Comparativa de al menos dos herramientas de IA usadas para la misma tarea (ventajas, limitaciones, precisión).',
        'Verificación: cómo comprobaron que el código generado funciona y es seguro (pruebas, revisión línea por línea, Lighthouse).',
        'Ética y buenas prácticas: datos que no se deben compartir con la IA, licencias, citación del uso de IA y riesgos de dependencia.',
        'Reflexión: qué aportó la IA al proyecto, qué no pudo resolver y qué aprendió el equipo que no habría aprendido solo copiando.'
    ]
};

const CRONO_DIAS = [
    { f: 'Mar 01/12', u: 'U1', tema: 'Presentación y JavaScript moderno', det: 'Normas, proyecto formativo, equipos. let/const, arrow functions y template literals.', act: 'Se publica Actividad 01' },
    { f: 'Mié 02/12', u: 'U1', tema: 'ES6+ en la práctica', det: 'Destructuring, spread/rest, módulos import/export. Repositorio en GitHub.' },
    { f: 'Jue 03/12', u: 'U2', tema: 'Objetos y arrays', det: 'Modelado de datos con objetos, métodos map, filter, find y reduce.', act: 'Entrega Actividad 01 · Se publica Actividad 02' },
    { f: 'Vie 04/12', u: 'U2', tema: 'JSON y almacenamiento', det: 'JSON.stringify / JSON.parse, localStorage, datos del proyecto en formato JSON.' },
    { f: 'Lun 07/12', u: 'U3', tema: 'El DOM', det: 'Selección y creación de elementos, renderizado de listas desde un array.', act: 'Entrega Actividad 02 · Se publica Actividad 03' },
    { f: 'Mar 08/12', u: 'U3', tema: 'Eventos e interactividad', det: 'addEventListener, eventos click, input y submit; validación de formularios.' },
    { f: 'Mié 09/12', u: 'U3', tema: 'Búsquedas y filtros', det: 'Catálogo interactivo (Tienda UPDS): búsqueda en tiempo real y filtros por categoría.' },
    { f: 'Jue 10/12', u: 'U4', tema: 'Asincronía', det: 'Promesas, async/await y fetch. Protocolo HTTP y APIs REST.', act: 'Entrega Actividad 03 · Se publica Actividad 04' },
    { f: 'Vie 11/12', u: 'U4', tema: 'Consumo de APIs con Axios', det: 'GET, POST, PUT, DELETE con Axios y JSON Server; estados de carga y error.' },
    { f: 'Lun 14/12', u: 'U5', tema: 'Vue.js con Vite', det: 'Creación del proyecto con npm y Vite, componentes, interpolación y directivas.', act: 'Entrega Actividad 04 · Se publica Actividad 05' },
    { f: 'Mar 15/12', u: 'U5', tema: 'Componentes reutilizables', det: 'Props, emits, v-for con key, v-model y Vue Router.' },
    { f: 'Mié 16/12', u: 'U6', tema: 'IA en el desarrollo web y cierre del proyecto', det: 'Uso responsable de asistentes de IA. Publicación de la app y de los turnos de evaluación individual.', act: 'Entrega Actividad 05 · Entregable final 01 (informe y proyecto)' },
    { f: 'Jue 17/12', u: 'EV', tema: 'Evaluación individual · turno 1', det: 'Exposición individual de la app y 3 preguntas de conocimiento.', act: 'Entregable final 02' },
    { f: 'Vie 18/12', u: 'EV', tema: 'Evaluación individual · turno 2', det: 'Exposición individual de la app y 3 preguntas de conocimiento.', act: 'Entregable final 02 · Entrega Valoración 02 (Duolingo)' },
    { f: 'Lun 21/12', u: 'EV', tema: 'Evaluación individual · turno 3', det: 'Exposición individual de la app y 3 preguntas de conocimiento.', act: 'Entregable final 02' },
    { f: 'Mar 22/12', u: 'EV', tema: 'Evaluación individual · turno 4', det: 'Exposición individual de la app y 3 preguntas de conocimiento.', act: 'Entregable final 02' },
    { f: 'Mié 23/12', u: 'EV', tema: 'Evaluación Plus · asisten todos', det: 'Charla final del módulo, test final (5 pts) y cierre.', act: 'Entregable final 02 (test final) · Cierre Valoración 01 (asistencia)' }
];

const CRONO_NIVELES = [0, 25, 35, 50, 60, 70, 80, 90, 100];

const CRONO_ACTIVIDADES = [
    {
        n: 1, modo: 'individual', pts: 2, crit: 1, fecha: '03/12/2026', lang: 'js',
        titulo: 'JavaScript moderno ES6+',
        objetivo: 'Aplicar la sintaxis moderna de JavaScript y dejar listo el repositorio personal del módulo.',
        consigna: [
            'Crea un repositorio público en GitHub llamado <code>dw2-apellido-nombre</code>.',
            'En la carpeta <code>a1-es6</code> crea <code>index.html</code> y <code>app.js</code>.',
            'En <code>app.js</code> usa: <code>const</code>/<code>let</code>, al menos 2 arrow functions, template literals, destructuring de un objeto y spread para unir dos arrays.',
            'Muestra los resultados con <code>console.log</code>.'
        ],
        checklist: [
            'Repositorio público dw2-apellido-nombre',
            'const / let',
            '2 o más arrow functions',
            'Template literals',
            'Destructuring de un objeto',
            'Spread para unir dos arrays'
        ]
    },
    {
        n: 2, modo: 'individual', pts: 2, crit: 1, fecha: '07/12/2026', lang: 'js',
        titulo: 'Objetos, arrays y JSON',
        objetivo: 'Modelar los datos del proyecto con objetos y arrays y persistirlos en formato JSON.',
        consigna: [
            'En la carpeta <code>a2-datos</code> crea un array de al menos 8 objetos de tu organización (productos, servicios, cursos, etc.) con al menos 4 propiedades cada uno.',
            'Usa <code>filter</code> para obtener un subconjunto, <code>map</code> para transformar los datos y <code>reduce</code> para calcular un total o promedio.',
            'Guarda el array en <code>localStorage</code> con <code>JSON.stringify</code> y vuelve a leerlo con <code>JSON.parse</code>.'
        ],
        checklist: [
            'Array de 8 o más objetos con 4 o más propiedades',
            'filter',
            'map',
            'reduce (total o promedio)',
            'localStorage con JSON.stringify y JSON.parse'
        ]
    },
    {
        n: 3, modo: 'individual', pts: 2, crit: 1, fecha: '10/12/2026', lang: 'js',
        titulo: 'DOM, eventos y formularios',
        objetivo: 'Construir una interfaz interactiva manipulando el DOM y respondiendo a eventos del usuario.',
        consigna: [
            'En la carpeta <code>a3-dom</code> renderiza con JavaScript el array de la Actividad 02 como tarjetas (no escribas las tarjetas a mano en el HTML).',
            'Agrega un buscador que filtre las tarjetas en tiempo real con el evento <code>input</code>.',
            'Agrega un formulario que valide campos vacíos (mensaje visible) y, si es válido, agregue una nueva tarjeta sin recargar la página.'
        ],
        checklist: [
            'Tarjetas generadas desde el array con JavaScript',
            'Buscador con el evento input',
            'Validación de campos vacíos con mensaje',
            'Agrega tarjetas sin recargar la página'
        ]
    },
    {
        n: 4, modo: 'individual', pts: 2, crit: 1, fecha: '14/12/2026', lang: 'js',
        titulo: 'Consumo de API con Axios',
        objetivo: 'Obtener datos de una API REST de forma asíncrona y mostrarlos controlando la carga y los errores.',
        consigna: [
            'En la carpeta <code>a4-axios</code> consume <code>https://jsonplaceholder.typicode.com/users</code> con Axios y <code>async/await</code>.',
            'Muestra el texto "Cargando..." mientras llegan los datos.',
            'Renderiza los 10 usuarios como tarjetas (nombre, email y ciudad).',
            'Usa <code>try/catch</code> y muestra un mensaje si la petición falla.'
        ],
        checklist: [
            'Axios con async/await',
            'Mensaje "Cargando..."',
            '10 usuarios con nombre, email y ciudad',
            'try/catch con mensaje de error visible'
        ]
    },
    {
        n: 5, modo: 'individual', pts: 2, crit: 1, fecha: '16/12/2026', lang: 'vue',
        titulo: 'Componentes con Vue.js y Vite',
        objetivo: 'Construir una interfaz con componentes reutilizables de Vue.js.',
        consigna: [
            'Crea un proyecto con <code>npm create vue@latest</code> (Vite) en la carpeta <code>a5-vue</code>.',
            'Crea un componente <code>Tarjeta.vue</code> que reciba al menos 3 props.',
            'Renderiza una lista de al menos 6 tarjetas con <code>v-for</code> y <code>:key</code>.',
            'Agrega un buscador con <code>v-model</code> que filtre las tarjetas.'
        ],
        checklist: [
            'Proyecto Vue con Vite (npm run dev)',
            'Tarjeta.vue con 3 o más props',
            'v-for con :key (6 o más tarjetas)',
            'Buscador con v-model'
        ]
    },
    {
        n: 6, modo: 'individual', pts: 10, crit: 1, fecha: '23/12/2026',
        titulo: 'Asistencia y puntualidad',
        objetivo: 'Valorar la presencia y la puntualidad durante todo el módulo.',
        consigna: [
            'El docente registra la asistencia de cada sesión (clases del 01/12 al 16/12, tu turno de evaluación individual y la Evaluación Plus del 23/12).',
            'Todos empiezan con 10 puntos. Cada día de falta descuenta 2 puntos.',
            'El 23/12 tómate una foto en la universidad como evidencia, pégala en un PDF y súbelo aquí.'
        ],
        entregable: ['Un PDF con una foto tuya en la universidad el 23/12 (Evaluación Plus).'],
        rubrica: [
            ['Sin faltas', 10],
            ['1 falta (−2)', 8],
            ['2 faltas (−4)', 6],
            ['3 faltas (−6)', 4],
            ['4 faltas (−8)', 2],
            ['5 faltas o más', 0]
        ],
        formula: true
    },
    {
        n: 7, modo: 'individual', pts: 10, crit: 1, fecha: '18/12/2026',
        titulo: 'DUO - UPDS',
        objetivo: 'Mantener la práctica constante de inglés durante el módulo.',
        consigna: [
            'Únete a la clase DUO UPDS en Duolingo.',
            'Meta mínima: 9000 XP acumulados y 10 horas de práctica acumuladas.',
            'Toma una captura del calendario de racha y otra de tu perfil donde se vean los XP y el tiempo acumulado.',
            'Requisito obligatorio: rinde la evaluación EF SET (https://www.efset.org) y descarga tu certificado con el nivel obtenido.'
        ],
        entregable: ['Un solo PDF con: la captura del calendario de racha, la captura del perfil (XP y horas) y el certificado EF SET.'],
        rubrica: [
            ['Certificado EF SET (obligatorio)', 3],
            ['9000 XP o más acumulados', 3],
            ['10 horas o más acumuladas', 3],
            ['Captura del calendario de racha', 1]
        ]
    },
    {
        n: 8, modo: 'grupal', pts: 30, crit: 2, fecha: '16/12/2026',
        titulo: 'Informe y Proyecto Final',
        objetivo: 'Entregar la SPA del proyecto formativo conectada a una API REST y publicada en la nube, documentada en un informe técnico.',
        consigna: [
            'Proyecto: SPA en Vue.js (Vite) para una organización real, organizada en componentes, que consuma una API REST con Axios (pública o simulada con JSON Server) y esté publicada en Netlify, Vercel o GitHub Pages.',
            'Informe en PDF (máximo 15 páginas): carátula, organización y problema, objetivos, requerimientos, wireframes/mockups (Figma), estructura de componentes, endpoints consumidos (método, ruta, ejemplo), capturas de cada vista, resultado de Lighthouse, investigación sobre el uso de herramientas de IA (bitácora de IA, comparativa, verificación, ética y reflexión), conclusiones, reflexión metacognitiva y bibliografía en APA.',
            'Todos los integrantes deben tener commits en el repositorio.',
            'Se califica con dos indicadores: Informe (15 pts) y Proyecto final (15 pts).'
        ],
        entregable: ['Un solo PDF por equipo: <code>EF01_Equipo_NombreProyecto.pdf</code> con el informe.', 'El proyecto NO se sube como archivo: en la primera página del PDF van los enlaces (que se puedan abrir) a la app publicada y al repositorio de GitHub.'],
        componentes: [
            {
                nombre: 'Informe', pts: 15, niveles: [
                    'No entrega o el contenido es copiado.',
                    'Faltan más de la mitad de las secciones; no hay capturas.',
                    'Presenta organización, problema y objetivos, pero no wireframes ni endpoints.',
                    'Tiene las secciones mínimas; describe la interfaz sin wireframes ni estructura de componentes.',
                    'Tiene todas las secciones; incluye wireframes o estructura de componentes, pero no ambos.',
                    'Tiene todas las secciones, wireframes, componentes y endpoints listados; errores de formato o APA.',
                    'Completo y coherente; endpoints con método, ruta y ejemplo; capturas de cada vista y resultado de Lighthouse.',
                    'Lo anterior, más conclusiones ligadas a los objetivos y reflexión metacognitiva fundamentada.',
                    'Lo anterior, más pruebas documentadas y redacción técnica que permite a un tercero replicar el proyecto.'
                ]
            },
            {
                nombre: 'Proyecto final', pts: 15, niveles: [
                    'No entrega o la aplicación no se ejecuta.',
                    'Página estática con scripts aislados; no manipula el DOM de forma organizada.',
                    'Interactividad con JavaScript sobre datos locales (búsqueda o filtros), sin Vue.',
                    'SPA en Vue con componentes, pero solo con datos locales.',
                    'Lee datos de la API con Axios (GET) en al menos una vista.',
                    'Lee y crea registros (GET y POST) con formulario validado.',
                    'CRUD completo con Axios, estados de carga, manejo de errores y Vue Router.',
                    'Lo anterior, publicado en la nube y responsive en móvil y escritorio.',
                    'Lo anterior, con Lighthouse de 90 o más en accesibilidad, componentes reutilizables y commits de todos los integrantes.'
                ]
            }
        ]
    },
    {
        n: 9, modo: 'individual', pts: 40, crit: 3, fecha: '17 al 23/12/2026',
        titulo: 'Exposición, Evaluación Teórica y Test Final',
        objetivo: 'Defender el proyecto formativo de forma individual, demostrar dominio teórico de las unidades U1 a U6 y cerrar el módulo en la Evaluación Plus.',
        consigna: [
            'Evaluación individual (17, 18, 21 o 22/12, según el turno publicado el 16/12): cada estudiante muestra la app publicada y explica su parte del código en 8 a 10 minutos.',
            'En el mismo turno responde 3 preguntas de conocimiento sobre U1 a U6: ES6+, objetos/arrays/JSON, DOM y eventos, promesas y async/await, HTTP y REST, Axios, componentes, props y directivas de Vue, Vite e IA en el desarrollo web.',
            'Evaluación Plus (miércoles 23/12): asisten todos. Charla final del módulo y test final de 3 preguntas.',
            'Puntaje: Conocimiento 20 + Exposición 15 + Test final 5 = 40 puntos.'
        ],
        entregable: ['Subir las diapositivas en PDF <code>EF02_Apellido_Nombre.pdf</code> antes de tu turno de evaluación.'],
        componentes: [
            {
                nombre: 'Conocimiento · 3 preguntas', pts: 20, niveles: [
                    'No se presenta o copia.',
                    'Responde 1 de 3 preguntas de forma incompleta.',
                    'Responde 1 de 3 correctamente.',
                    'Responde 1 correctamente y 1 de forma parcial.',
                    'Responde 2 de 3 correctamente.',
                    'Responde 2 correctamente y 1 de forma parcial.',
                    'Responde las 3 correctamente, sin ejemplos.',
                    'Responde las 3 correctamente y da un ejemplo de código en al menos una.',
                    'Responde las 3 correctamente y las justifica con ejemplos de código de su propio proyecto.'
                ]
            },
            {
                nombre: 'Exposición', pts: 15, niveles: [
                    'No se presenta.',
                    'Lee las diapositivas; no muestra la app.',
                    'Exposición desordenada; la demo falla y no se resuelve.',
                    'Explica el problema y muestra la app parcialmente; no respeta el tiempo.',
                    'Demo funcional del flujo principal; explica la estructura de forma superficial.',
                    'Demo completa y explica la estructura de componentes; responde preguntas con dificultad.',
                    'Demo fluida de la app publicada; explica su propio código (componentes, eventos, Axios) dentro del tiempo.',
                    'Lo anterior, y responde con solvencia las preguntas sobre su parte del código.',
                    'Lo anterior, domina todo el sistema (incluso partes de sus compañeros) y comunica con nivel profesional.'
                ]
            },
            {
                nombre: 'Test final · Evaluación Plus 23/12', pts: 5, items: [
                    ['Se presenta el 23/12 a la Evaluación Plus', 2],
                    ['Pregunta 1 del test correcta', 1],
                    ['Pregunta 2 del test correcta', 1],
                    ['Pregunta 3 del test correcta', 1]
                ]
            }
        ]
    }
];

// Actividades 01 a 05: entrega en un PDF con estructura fija y rúbrica sencilla
CRONO_ACTIVIDADES.forEach(a => {
    if (!a.checklist) return;
    const id = String(a.n).padStart(2, '0');
    a.entregable = [
        `Un PDF <code>A${id}_Apellido_Nombre.pdf</code> con la estructura de abajo.`,
        'El código debe estar subido también a tu repositorio de GitHub (el enlace va en el PDF).'
    ];
    a.rubrica = [
        ['Entrega el PDF a tiempo con la estructura completa (nombre, enlace al repositorio, código, captura)', 1],
        ['Explicación propia en 3 a 5 líneas', 1]
    ];
});

// Estructura que debe tener el PDF de las actividades 01 a 05
function cronoPlantillaMD(a) {
    const id = String(a.n).padStart(2, '0');
    return [
        `ACTIVIDAD ${id} · ${a.titulo}`,
        'Estudiante: Apellido Nombre',
        'Repositorio: https://github.com/usuario/dw2-apellido-nombre  (enlace que se pueda abrir)',
        '',
        '1. Checklist (marca lo que cumpliste)',
        ...a.checklist.map(c => `   [x] ${c}`),
        '',
        '2. Código principal (copia tu código como texto)',
        '',
        '3. Captura de pantalla del resultado',
        '',
        '4. Explicación (3 a 5 líneas): qué hace mi código y qué aprendí.'
    ].join('\n');
}

// Formato único de entrega por actividad (coincide con "Tipos de archivo aceptados" en Moodle)
function cronoFormato(a) {
    const id = String(a.n).padStart(2, '0');
    if (a.n <= 5) return { ext: '.pdf', nombre: `A${id}_Apellido_Nombre.pdf` };
    if (a.n === 6) return { ext: '.pdf', nombre: 'V01_Apellido_Nombre.pdf' };
    if (a.n === 7) return { ext: '.pdf', nombre: 'V02_Apellido_Nombre.pdf' };
    if (a.n === 8) return { ext: '.pdf', nombre: 'EF01_Equipo_NombreProyecto.pdf' };
    return { ext: '.pdf', nombre: 'EF02_Apellido_Nombre.pdf' };
}

const CRONO_AVISO_PLAZO = 'Respeta la fecha de entrega. Una entrega con retraso tendrá un descuento del 50 % del puntaje, y pasadas 24 horas de la fecha límite ya no se recibirá. Solo se acepta el formato indicado; un archivo en otro formato no se califica.';

function cronoEsc(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---------- Utilidades ----------
function cronoPts(total, pct) {
    const v = total * pct / 100;
    return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, '');
}

// Tipo según el formato de Moodle: Actividad 01..05, Valoración 01..02, Entregable final 01..02
function cronoTipo(a) {
    if (a.n <= 5) return `Actividad ${String(a.n).padStart(2, '0')}`;
    if (a.n <= 7) return `Valoración ${String(a.n - 5).padStart(2, '0')}`;
    return `Entregable final ${String(a.n - 7).padStart(2, '0')}`;
}

// Título descriptivo que ven los estudiantes en Moodle
function cronoTituloMoodle(a) {
    return `${a.n}. ${cronoTipo(a)} (${a.modo}): ${a.titulo}. ${a.pts} puntos asignados al criterio de verificación ${a.crit}. Entrega: ${a.fecha}`;
}

// ---------- HTML para Moodle ----------
// Técnica a prueba de temas: todo con estilos en línea (style="...") en cada elemento,
// con text-transform, tamaño, color y fuente fijados. No depende de clases de Bootstrap
// ni de las etiquetas h1..h6, que el tema de Moodle suele sobrescribir (mayúsculas, colores).
const MD_BASE = 'text-transform:none !important;letter-spacing:normal !important;font-family:Arial,Helvetica,sans-serif !important;';
const MD = {
    caja: MD_BASE + 'max-width:900px;border:1px solid #d6dee6;border-radius:12px;overflow:hidden;background:#ffffff;color:#1e293b;font-size:15px;line-height:1.55;margin:0 0 16px 0;',
    cab: MD_BASE + 'background:#003366;padding:22px 24px;border-bottom:4px solid #00aaff;',
    cabTipo: MD_BASE + 'margin:0 0 4px 0;color:#7fd4ff !important;font-size:12px;font-weight:bold;',
    cabTit: MD_BASE + 'margin:0;color:#ffffff !important;font-size:26px;font-weight:bold;line-height:1.25;',
    cuerpo: MD_BASE + 'padding:20px 22px;',
    info: MD_BASE + 'width:100%;border-collapse:collapse;margin:0 0 16px 0;',
    infoTd: MD_BASE + 'padding:8px 10px;background:#f4f7fa;border:1px solid #e2e8f0;vertical-align:top;',
    infoLbl: MD_BASE + 'display:block;color:#64748b !important;font-size:11px;font-weight:bold;',
    infoVal: MD_BASE + 'display:block;color:#003366 !important;font-size:15px;font-weight:bold;',
    obj: MD_BASE + 'margin:0 0 18px 0;padding:12px 14px;background:#eef8ff;border-left:4px solid #00aaff;color:#1e293b !important;font-size:15px;',
    sec: MD_BASE + 'margin:18px 0 8px 0;color:#003366 !important;font-size:16px;font-weight:bold;',
    lista: MD_BASE + 'margin:0 0 8px 0;padding-left:24px;',
    li: MD_BASE + 'margin:0 0 6px 0;color:#1e293b !important;font-size:15px;',
    code: MD_BASE + 'font-family:Consolas,Menlo,monospace !important;background:#f1f5f9;color:#0f172a !important;font-size:13px;padding:1px 6px;border-radius:4px;border:1px solid #e2e8f0;',
    pre: MD_BASE + 'font-family:Consolas,Menlo,monospace !important;background:#0f172a;color:#e2e8f0 !important;font-size:13px;line-height:1.5;padding:14px 16px;border-radius:8px;white-space:pre-wrap;margin:0 0 8px 0;',
    tabla: MD_BASE + 'width:100%;border-collapse:collapse;margin:0 0 12px 0;',
    th: MD_BASE + 'background:#003366;color:#ffffff !important;font-size:13px;font-weight:bold;text-align:left;padding:8px 10px;border:1px solid #003366;',
    td: MD_BASE + 'padding:8px 10px;border:1px solid #e2e8f0;color:#1e293b !important;font-size:14px;vertical-align:top;',
    tdN: MD_BASE + 'padding:8px 10px;border:1px solid #e2e8f0;color:#003366 !important;font-size:14px;font-weight:bold;text-align:center;white-space:nowrap;vertical-align:top;',
    tdTot: MD_BASE + 'padding:8px 10px;border:1px solid #e2e8f0;background:#f4f7fa;color:#003366 !important;font-size:14px;font-weight:bold;',
    sub: MD_BASE + 'margin:14px 0 6px 0;color:#0088cc !important;font-size:14px;font-weight:bold;',
    formato: MD_BASE + 'margin:10px 0 8px 0;padding:10px 14px;background:#f4f7fa;border:1px solid #d6dee6;border-radius:8px;color:#003366 !important;font-size:14px;',
    alerta: MD_BASE + 'margin:0 0 8px 0;padding:10px 14px;background:#fef2f2;border:1px solid #fca5a5;border-left:4px solid #dc2626;border-radius:8px;color:#b91c1c !important;font-size:14px;',
    pie: MD_BASE +'margin:14px 0 0 0;color:#64748b !important;font-size:12px;'
};

// Aplica estilos en línea a las etiquetas <code> que vienen en los textos de las actividades
function cronoMdTexto(t) {
    return String(t).replace(/<code>/g, `<code style="${MD.code}">`);
}

function cronoMoodleHTML(a) {
    const crit = CRONO_CRITERIOS.find(c => c.n === a.crit);
    const tabla = (cabeceras, filas, total) => `
<table style="${MD.tabla}">
<tbody>
<tr>${cabeceras.map(h => `<td style="${MD.th}">${h}</td>`).join('')}</tr>
${filas.map(f => `<tr>${f.map((c, i) => `<td style="${(f.length === 2 && i === 1) || (f.length === 3 && i < 2) ? MD.tdN : MD.td}">${cronoMdTexto(c)}</td>`).join('')}</tr>`).join('\n')}
${total ? `<tr><td style="${MD.tdTot}">Total</td><td style="${MD.tdN}">${total}</td></tr>` : ''}
</tbody>
</table>`;

    let rub = '';
    if (a.componentes) {
        rub = a.componentes.map(c => `
<p style="${MD.sub}">${c.nombre} (${c.pts} pts)</p>` + (c.items
            ? tabla(['Indicador verificable', 'Puntos'], c.items.map(r => [r[0], r[1]]))
            : tabla(['Nivel', 'Puntos', 'Descriptor'], c.niveles.map((d, i) => [CRONO_NIVELES[i] + ' %', cronoPts(c.pts, CRONO_NIVELES[i]), d])))
        ).join('');
    } else {
        const cab = a.escala ? ['XP ganados', 'Nota'] : a.formula ? ['Faltas', 'Nota'] : ['Indicador verificable', 'Puntos'];
        rub = tabla(cab, a.rubrica.map(r => [r[0], r[1]]), a.pts);
    }

    const info = [
        ['Modalidad', a.modo],
        ['Puntaje', a.pts + ' pts'],
        ['Criterio', `${a.crit} (${crit.peso} %)`],
        ['Fecha', a.fecha]
    ];

    return `<div style="${MD.caja}">
<div style="${MD.cab}">
<p style="${MD.cabTipo}">${a.n}. ${cronoTipo(a)} · ${a.modo}</p>
<p style="${MD.cabTit}">${a.titulo}</p>
</div>
<div style="${MD.cuerpo}">
<table style="${MD.info}"><tbody><tr>
${info.map(i => `<td style="${MD.infoTd}"><span style="${MD.infoLbl}">${i[0]}</span><span style="${MD.infoVal}">${i[1]}</span></td>`).join('\n')}
</tr></tbody></table>
<p style="${MD.obj}"><strong>Objetivo:</strong> ${a.objetivo}</p>
<p style="${MD.sec}">Consigna</p>
<ol style="${MD.lista}">
${a.consigna.map(c => `<li style="${MD.li}">${cronoMdTexto(c)}</li>`).join('\n')}
</ol>
<p style="${MD.sec}">Entregable</p>
<ul style="${MD.lista}">
${a.entregable.map(e => `<li style="${MD.li}">${cronoMdTexto(e)}</li>`).join('\n')}
</ul>
<p style="${MD.formato}"><strong>Formato aceptado:</strong> ${cronoFormato(a).ext} &nbsp;·&nbsp; <strong>1 solo archivo</strong> &nbsp;·&nbsp; Nombre: <code style="${MD.code}">${cronoFormato(a).nombre}</code></p>
<p style="${MD.alerta}"><strong>⚠ Importante:</strong> ${CRONO_AVISO_PLAZO}</p>
${a.checklist ? `<p style="${MD.sec}">Estructura del PDF</p>
<pre style="${MD.pre}">${cronoEsc(cronoPlantillaMD(a))}</pre>
` : ''}<p style="${MD.sec}">Rúbrica</p>${rub}
<p style="${MD.pie}">Criterio ${a.crit}: ${crit.texto}</p>
</div>
</div>`;
}

// ---------- Copiar al portapapeles ----------
function cronoCopiarTexto(texto, btn) {
    const ok = () => {
        const prev = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copiado';
        setTimeout(() => { btn.innerHTML = prev; }, 1600);
    };
    const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = texto;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); ok(); } catch (e) { alert('No se pudo copiar.'); }
        document.body.removeChild(ta);
    };
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(ok, fallback);
    } else {
        fallback();
    }
}

function copiarActividad(n, btn) {
    cronoCopiarTexto(cronoMoodleHTML(CRONO_ACTIVIDADES.find(a => a.n === n)), btn);
}

// ---------- Iframe "en vivo" para Moodle ----------
// Dirección pública del sitio (GitHub Pages). Si abres la página desde la web se usa esa misma dirección.
const CRONO_URL_PUBLICA = 'https://jaimezambranachacon.github.io/tecnologiaweb2/';
// Alto aproximado del iframe por actividad (en píxeles); ajústalo si alguna queda cortada.
const CRONO_ALTO_IFRAME = { 1: 1350, 2: 1300, 3: 1250, 4: 1300, 5: 1300, 6: 1050, 7: 1050, 8: 2300, 9: 2350 };

function cronoIframe(n) {
    const base = /^https?:/.test(location.protocol) ? location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '') : CRONO_URL_PUBLICA;
    return `<iframe src="${base}actividad.html?n=${n}" title="Actividad ${n}" style="width:100%;max-width:920px;height:${CRONO_ALTO_IFRAME[n] || 1400}px;border:0;" loading="lazy"></iframe>`;
}

function copiarIframe(n, btn) {
    cronoCopiarTexto(cronoIframe(n), btn);
}

// Desplaza la página hasta la tarjeta de la actividad y la resalta un momento
function irActividad(n) {
    const el = document.getElementById('actividad-' + n);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('ring-4', 'ring-[#00aaff]');
    setTimeout(() => el.classList.remove('ring-4', 'ring-[#00aaff]'), 1800);
}

function copiarTituloActividad(n, btn) {
    cronoCopiarTexto(cronoTituloMoodle(CRONO_ACTIVIDADES.find(a => a.n === n)), btn);
}

// ---------- Calendario mensual (Lun a Vie) ----------
const CRONO_UNIDADES = {
    U1: { nombre: 'JavaScript moderno', color: '#f59e0b' },
    U2: { nombre: 'Objetos, arrays y JSON', color: '#10b981' },
    U3: { nombre: 'DOM y eventos', color: '#6366f1' },
    U4: { nombre: 'Asincronía y Axios', color: '#ec4899' },
    U5: { nombre: 'Vue.js y Vite', color: '#42b883' },
    U6: { nombre: 'IA en el desarrollo web', color: '#8b5cf6' },
    EV: { nombre: 'Evaluación', color: '#003366' }
};

function cronoVistaCalendario() {
    const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
    // Semanas que empiezan el lunes 30/11, 07/12, 14/12 y 21/12
    const semanas = [[30, 1, 2, 3, 4], [7, 8, 9, 10, 11], [14, 15, 16, 17, 18], [21, 22, 23, 24, 25]];
    const porDia = {};
    CRONO_DIAS.forEach((d, i) => { porDia[parseInt(d.f.split(' ')[1], 10)] = Object.assign({ s: i + 1 }, d); });

    const chip = t => {
        const estilo = /^Entrega /.test(t) ? 'bg-red-50 text-red-600 border-red-200'
            : /^Se publica/.test(t) ? 'bg-sky-50 text-sky-700 border-sky-200'
            : 'bg-amber-50 text-amber-700 border-amber-200';
        const icono = /^Entrega /.test(t) ? 'fa-upload' : /^Se publica/.test(t) ? 'fa-bullhorn' : 'fa-star';
        return `<span class="inline-flex items-start gap-1 text-[10px] leading-tight font-bold px-1.5 py-1 rounded-md border ${estilo}"><i class="fas ${icono} mt-px"></i>${t}</span>`;
    };

    const celda = (num, col, esDic) => {
        const d = esDic ? porDia[num] : null;
        if (!d) {
            const motivo = !esDic ? '' : num >= 24 ? 'Sin clases' : '';
            return `<div class="hidden md:block rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-3 min-h-[9rem]">
                <p class="text-lg font-black text-slate-300">${num}</p>
                <p class="text-[11px] text-slate-300 font-bold">${motivo}</p>
            </div>`;
        }
        const u = CRONO_UNIDADES[d.u];
        const ev = d.u === 'EV';
        const plus = num === 23;
        return `<div title="${d.det}" class="group relative rounded-2xl border overflow-hidden ${plus ? 'border-red-400 ring-2 ring-red-300' : ev ? 'border-[#003366]' : 'border-slate-200'} ${ev ? 'bg-[#003366] text-white' : 'bg-white'} hover:shadow-lg transition-shadow min-h-[9rem] flex flex-col">
            <div style="background:${u.color}" class="h-1.5"></div>
            <div class="p-3 flex flex-col gap-1.5 flex-1">
                <div class="flex items-center justify-between">
                    <p class="text-2xl font-black leading-none ${ev ? 'text-white' : 'text-[#003366]'}">${num}<span class="md:hidden text-xs font-bold ml-2 ${ev ? 'text-blue-200' : 'text-slate-400'}">${dias[col]}</span></p>
                    <span style="background:${ev ? '#00aaff' : u.color}" class="text-[10px] font-black text-white px-2 py-0.5 rounded-full">${plus ? 'PLUS' : d.u}</span>
                </div>
                <p class="text-[10px] font-bold uppercase ${ev ? 'text-blue-200' : 'text-slate-400'}">Sesión ${String(d.s).padStart(2, '0')}</p>
                <p class="text-sm font-black leading-tight ${ev ? 'text-white' : 'text-[#003366]'}">${d.tema}</p>
                <p class="text-xs leading-snug md:hidden md:group-hover:block ${ev ? 'text-blue-100' : 'text-slate-500'}">${d.det}</p>
                ${d.act ? `<div class="flex flex-col gap-1 mt-auto pt-1">${d.act.split(' · ').map(chip).join('')}</div>` : ''}
            </div>
        </div>`;
    };

    const leyenda = Object.keys(CRONO_UNIDADES).map(k => `
        <span class="inline-flex items-center gap-2 text-xs font-bold text-slate-600">
            <span style="background:${CRONO_UNIDADES[k].color}" class="w-3 h-3 rounded-full"></span>${k === 'EV' ? '' : k + ' · '}${CRONO_UNIDADES[k].nombre}
        </span>`).join('');

    return `
    <div class="flex flex-wrap gap-x-5 gap-y-2 mb-3">${leyenda}</div>
    <div class="flex flex-wrap gap-2 mb-6">
        ${chip('Se publica una actividad')} ${chip('Entrega de una actividad')} ${chip('Evaluación final')}
    </div>
    <div class="hidden md:grid grid-cols-5 gap-3 mb-3">
        ${dias.map(d => `<p class="text-xs font-black uppercase tracking-widest text-center text-slate-400">${d}</p>`).join('')}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        ${semanas.map((sem, w) => sem.map((num, col) => celda(num, col, !(w === 0 && col === 0))).join('')).join('')}
    </div>`;
}

// ---------- Vista en la plataforma (Tailwind) ----------
function cronoVistaRubrica(a) {
    if (a.componentes) {
        return a.componentes.map(c => c.items ? `
            <p class="font-black text-[#003366] uppercase text-sm mt-6 mb-2">${c.nombre} · ${c.pts} pts</p>
            <div class="overflow-x-auto">
            <table class="w-full text-sm border-collapse">
                <thead><tr class="bg-[#003366] text-white text-left"><th class="p-2">Indicador verificable</th><th class="p-2 w-16 text-right">Pts</th></tr></thead>
                <tbody>${c.items.map(r => `<tr class="border-b border-slate-100"><td class="p-2 text-slate-600">${r[0]}</td><td class="p-2 font-black text-[#003366] text-right">${r[1]}</td></tr>`).join('')}</tbody>
            </table>
            </div>` : `
            <p class="font-black text-[#003366] uppercase text-sm mt-6 mb-2">${c.nombre} · ${c.pts} pts</p>
            <div class="overflow-x-auto">
            <table class="w-full text-sm border-collapse">
                <thead><tr class="bg-[#003366] text-white text-left"><th class="p-2 w-16">Nivel</th><th class="p-2 w-16">Pts</th><th class="p-2">Descriptor</th></tr></thead>
                <tbody>${c.niveles.map((d, i) => `<tr class="border-b border-slate-100"><td class="p-2 font-black text-[#00aaff]">${CRONO_NIVELES[i]}%</td><td class="p-2 font-bold">${cronoPts(c.pts, CRONO_NIVELES[i])}</td><td class="p-2 text-slate-600">${d}</td></tr>`).join('')}</tbody>
            </table>
            </div>`).join('');
    }
    return `
        <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse mt-2">
            <tbody>${a.rubrica.map(r => `<tr class="border-b border-slate-100"><td class="p-2 text-slate-600">${r[0]}</td><td class="p-2 font-black text-[#003366] text-right w-16">${r[1]}</td></tr>`).join('')}
            <tr><td class="p-2 font-black text-right uppercase text-xs">Total</td><td class="p-2 font-black text-[#00aaff] text-right">${a.pts}</td></tr></tbody>
        </table>
        </div>`;
}

function cronoVistaActividad(a) {
    const final = a.componentes ? 'bg-[#003366] text-white' : 'bg-slate-100 text-[#003366]';
    return `
    <article id="actividad-${a.n}" class="rounded-[2rem] border border-slate-200 p-6 md:p-10 bg-white">
        <div class="flex flex-wrap items-center gap-3 mb-4">
            <span class="px-3 py-1 rounded-full text-xs font-black uppercase ${final}">${a.n}. ${cronoTipo(a)}</span>
            <span class="px-3 py-1 rounded-full text-xs font-black uppercase bg-[#00aaff]/10 text-[#0088cc]">Criterio ${a.crit}</span>
            <span class="px-3 py-1 rounded-full text-xs font-black uppercase bg-slate-100 text-slate-500">${a.modo}</span>
            <span class="ml-auto text-3xl font-black text-[#003366]">${a.pts}<span class="text-sm text-slate-400"> pts</span></span>
        </div>
        <h3 class="text-2xl md:text-3xl font-black text-[#003366] tracking-tight">${a.titulo}</h3>
        <p class="text-sm font-bold text-[#00aaff] mt-1"><i class="far fa-calendar"></i> ${a.fecha}</p>

        <div class="flex items-center gap-2 mt-5 p-3 rounded-xl bg-slate-50 border border-slate-100">
            <code class="text-xs text-slate-600 flex-1 break-words">${cronoTituloMoodle(a)}</code>
            <button onclick="copiarTituloActividad(${a.n}, this)" class="shrink-0 text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#00aaff] text-slate-600"><i class="far fa-copy"></i> Título</button>
        </div>

        <p class="text-slate-600 mt-5"><b class="text-[#003366]">Objetivo:</b> ${a.objetivo}</p>
        <p class="font-black text-[#003366] uppercase text-sm mt-5 mb-2">Consigna</p>
        <ol class="list-decimal pl-6 space-y-1 text-slate-600 text-sm">${a.consigna.map(c => `<li>${c}</li>`).join('')}</ol>
        <p class="font-black text-[#003366] uppercase text-sm mt-5 mb-2">Entregable</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-600 text-sm">${a.entregable.map(e => `<li>${e}</li>`).join('')}</ul>
        <p class="mt-3 text-sm text-[#003366] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5"><i class="fas fa-file-circle-check text-[#00aaff]"></i> <b>Formato aceptado:</b> ${cronoFormato(a).ext} · <b>1 solo archivo</b> · Nombre: <code class="text-xs bg-white border border-slate-200 rounded px-1.5 py-0.5">${cronoFormato(a).nombre}</code></p>
        <p class="mt-2 text-sm font-semibold text-red-700 bg-red-50 border border-red-200 border-l-4 border-l-red-600 rounded-xl px-4 py-2.5"><i class="fas fa-triangle-exclamation"></i> ${CRONO_AVISO_PLAZO}</p>
        ${a.checklist ? `<p class="font-black text-[#003366] uppercase text-sm mt-5 mb-2">Estructura del PDF</p>
        <pre class="text-xs bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto whitespace-pre-wrap">${cronoEsc(cronoPlantillaMD(a))}</pre>` : ''}
        <p class="font-black text-[#003366] uppercase text-sm mt-5">Rúbrica</p>
        ${cronoVistaRubrica(a)}

        <button onclick="copiarActividad(${a.n}, this)" class="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] hover:bg-[#00aaff] text-white text-sm font-bold transition-colors">
            <i class="fas fa-copy"></i> Copiar ${cronoTipo(a)} para Moodle (HTML)
        </button>
        <button onclick="document.getElementById('resumen-actividades').scrollIntoView({ behavior: 'smooth' })" class="mt-6 ml-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-[#00aaff] hover:border-[#00aaff] text-sm font-bold"><i class="fas fa-arrow-up"></i> Volver al resumen</button>
        <button onclick="copiarIframe(${a.n}, this)" title="Se actualiza solo cuando cambias el repositorio" class="mt-6 ml-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00aaff] hover:bg-[#0088cc] text-white text-sm font-bold transition-colors"><i class="fas fa-link"></i> Copiar iframe (se actualiza solo)</button>
    </article>`;
}

const pag_cronograma = `
<div class="bg-white min-h-screen p-4 md:p-16">

    <header class="mb-14">
        <h3 class="text-sm font-black uppercase tracking-[0.4em] mb-4 text-[#00aaff]">Diseño Web II · 01 al 23 de diciembre 2026</h3>
        <h1 class="text-5xl md:text-8xl font-black text-[#003366] tracking-tighter uppercase leading-none">
            CRONOGRAMA<br><span class="text-[#00aaff]">Y ACTIVIDADES</span>
        </h1>
        <div class="h-4 w-32 bg-[#003366] mt-8"></div>
        <p class="text-lg text-slate-500 font-medium mt-8 max-w-3xl">
            12 sesiones de clase, 4 días de evaluación individual, la Evaluación Plus del 23/12 y 9 actividades evaluables que suman 100 puntos.
            Cada actividad tiene un botón para copiar su código HTML y pegarlo en Moodle (vista código HTML).
        </p>
    </header>

    <!-- Proyecto formativo -->
    <section class="max-w-5xl mb-16 rounded-[2.5rem] overflow-hidden border border-slate-200">
        <div class="bg-gradient-to-br from-[#003366] to-[#004a8c] p-8 md:p-12 text-white relative overflow-hidden">
            <p class="text-xs font-black uppercase tracking-[0.4em] text-[#00aaff] mb-3">Proyecto formativo del módulo</p>
            <h2 class="text-4xl md:text-6xl font-black tracking-tighter leading-none">${CRONO_PROYECTO.titulo}</h2>
            <p class="text-lg md:text-xl text-blue-100 mt-4 max-w-3xl">${CRONO_PROYECTO.subtitulo}</p>
            <i class="fas fa-wand-magic-sparkles absolute -right-6 -bottom-8 text-white/5 text-[12rem]"></i>
        </div>
        <div class="p-6 md:p-12 bg-white space-y-10">
            <div>
                <p class="font-black text-[#003366] uppercase text-sm mb-3"><i class="fas fa-triangle-exclamation text-[#00aaff]"></i> Problema de contexto</p>
                <div class="space-y-4 text-slate-600 leading-relaxed">${CRONO_PROYECTO.problema.map(p => `<p>${p}</p>`).join('')}</div>
            </div>
            <div class="p-6 rounded-2xl bg-sky-50 border-l-4 border-[#00aaff]">
                <p class="font-black text-[#003366] uppercase text-sm mb-2">Propósito</p>
                <p class="text-slate-700 leading-relaxed">${CRONO_PROYECTO.proposito}</p>
            </div>
            <div>
                <p class="font-black text-[#003366] uppercase text-sm mb-4"><i class="fas fa-robot text-[#00aaff]"></i> Herramientas de IA por fase</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${CRONO_PROYECTO.fases.map(f => `
                    <div class="p-4 rounded-2xl border border-slate-200">
                        <p class="font-black text-[#003366] text-sm">${f[0]}</p>
                        <p class="text-xs font-bold text-[#00aaff] mt-1">${f[1]}</p>
                        <p class="text-sm text-slate-500 mt-1">${f[2]}</p>
                    </div>`).join('')}
                </div>
            </div>
            <div class="p-6 rounded-2xl bg-[#003366] text-white">
                <p class="font-black uppercase text-sm mb-3 text-[#00aaff]"><i class="fas fa-magnifying-glass"></i> Investigación obligatoria en el informe</p>
                <ol class="list-decimal pl-5 space-y-2 text-blue-100 text-sm">${CRONO_PROYECTO.investigacion.map(i => `<li>${i}</li>`).join('')}</ol>
            </div>
        </div>
    </section>

    <!-- Criterios -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16 max-w-5xl">
        ${CRONO_CRITERIOS.map(c => `
        <div class="p-6 rounded-2xl ${c.n === 3 ? 'bg-[#003366] text-white' : 'bg-slate-50 border border-slate-100'}">
            <p class="text-4xl font-black ${c.n === 3 ? 'text-[#00aaff]' : 'text-[#003366]'}">${c.peso}<span class="text-lg">pts</span></p>
            <p class="text-xs font-black uppercase mt-1 ${c.n === 3 ? 'text-blue-200' : 'text-slate-500'}">Criterio ${c.n}</p>
            <p class="text-sm mt-3 ${c.n === 3 ? 'text-blue-100' : 'text-slate-600'}">${c.detalle}</p>
        </div>`).join('')}
    </section>

    <!-- Resumen de actividades -->
    <section id="resumen-actividades" class="max-w-5xl mb-16 scroll-mt-6">
        <h2 class="text-3xl font-black text-[#003366] uppercase tracking-tight mb-6">Resumen de actividades</h2>
        <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse">
            <thead><tr class="bg-[#003366] text-white text-left"><th class="p-3">#</th><th class="p-3">Actividad</th><th class="p-3">Fecha</th><th class="p-3">Crit.</th><th class="p-3 text-right">Pts</th></tr></thead>
            <tbody>
                ${CRONO_ACTIVIDADES.map(a => `<tr onclick="irActividad(${a.n})" title="Ir a la actividad" class="border-b border-slate-100 cursor-pointer hover:bg-sky-50 transition-colors group"><td class="p-3 font-black text-[#00aaff]">${a.n}</td><td class="p-3 font-bold text-[#003366] group-hover:text-[#00aaff] group-hover:underline">${a.titulo} <i class="fas fa-arrow-down text-[10px] opacity-0 group-hover:opacity-100"></i></td><td class="p-3 text-slate-500 whitespace-nowrap">${a.fecha}</td><td class="p-3 text-slate-500">${a.crit}</td><td class="p-3 font-black text-right">${a.pts}</td></tr>`).join('')}
                <tr><td colspan="4" class="p-3 font-black uppercase text-right text-xs">Total</td><td class="p-3 font-black text-right text-[#00aaff]">${CRONO_ACTIVIDADES.reduce((s, a) => s + a.pts, 0)}</td></tr>
            </tbody>
        </table>
        </div>
    </section>

    <!-- Calendario -->
    <section class="max-w-6xl mb-16">
        <h2 class="text-3xl font-black text-[#003366] uppercase tracking-tight mb-2">Calendario · Diciembre 2026</h2>
        <p class="text-sm text-slate-500 mb-6">Pasa el cursor (o toca) un día para ver el detalle de la sesión.</p>
        ${cronoVistaCalendario()}
    </section>

    <!-- Actividades -->
    <section class="max-w-5xl">
        <h2 class="text-3xl font-black text-[#003366] uppercase tracking-tight mb-6">Actividades evaluables</h2>
        <div class="space-y-8">
            ${CRONO_ACTIVIDADES.map(cronoVistaActividad).join('')}
        </div>
    </section>
</div>
`;
