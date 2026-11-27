// content/proyecto.js
const pag_proyecto = `
<div class="bg-white min-h-screen p-8 md:p-16 text-slate-800 animate-in fade-in duration-700">
    
    <header class="mb-24">
        <h1 class="text-5xl md:text-6xl font-black text-[#003366] tracking-tighter uppercase leading-none">
            PROYECTO FORMATIVO<br>
            <span class="text-indigo-600">APLICACIONES WEB INTERACTIVAS</span>
        </h1>
        <p class="mt-6 text-2xl font-light text-slate-500 max-w-2xl">
            Estrategia Didáctica: <strong class="font-black text-[#003366]">Desarrollo de una Aplicación Web Frontend (SPA) Conectada a una API REST</strong>
        </p>
        <div class="h-2 w-24 bg-indigo-600 mt-8"></div>
    </header>

    <section class="mb-24">
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8 border-b pb-2">01. Problema del Contexto (Reto Cognitivo)</h2>
        <div class="p-10 bg-slate-50 border border-slate-200 rounded-[2rem] shadow-sm relative overflow-hidden">
            <i class="fas fa-network-wired absolute -right-10 -bottom-10 text-indigo-100 text-[10rem] opacity-50 -rotate-12"></i>
            <div class="relative z-10 max-w-3xl">
                <h3 class="text-3xl font-black text-[#003366] uppercase mb-4 tracking-tight">Caso: Digitalización de Servicios de Organizaciones Locales mediante Aplicaciones Web</h3>
                <p class="text-lg text-slate-600 leading-relaxed font-light mb-6">
                    <strong>Situación Problemática:</strong> Muchas organizaciones de nuestro medio (comercios, instituciones educativas, clínicas, emprendimientos) mantienen sitios web estáticos que no permiten al usuario interactuar, buscar, filtrar ni consultar información actualizada. Esto se debe al desconocimiento de la programación del lado del cliente, la manipulación del DOM, el consumo de APIs y el uso de frameworks frontend modernos.
                </p>
                <p class="text-lg text-slate-600 leading-relaxed font-light">
                    <strong>Propósito Formativo:</strong> Diseñar, desarrollar y publicar una aplicación web de una sola página (SPA) para una organización real, que consuma datos desde una API REST, responda a las acciones del usuario en tiempo real y esté construida con JavaScript moderno y un framework basado en componentes como Vue.js.
                </p>
            </div>
        </div>
    </section>

    <section class="mb-24">
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8 border-b pb-2">02. Movilización de Saberes Esenciales</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div class="p-8 border-t-8 border-[#003366] bg-white shadow-lg rounded-2xl group hover:-translate-y-2 transition-transform">
                <i class="fas fa-cubes text-4xl text-indigo-500 mb-6"></i>
                <h3 class="text-xl font-black text-[#003366] uppercase mb-4">Saber Conocer</h3>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Fundamentos del Desarrollo Frontend</h4>
                <p class="text-sm text-slate-600 leading-relaxed">
                    Dominio de JavaScript moderno (ES6+): objetos, arrays, JSON y módulos; el DOM y los eventos; asincronía con promesas y async/await; el protocolo HTTP y las APIs REST; y los fundamentos de los frameworks reactivos (componentes, estado y props).
                </p>
            </div>

            <div class="p-8 border-t-8 border-indigo-500 bg-white shadow-lg rounded-2xl group hover:-translate-y-2 transition-transform">
                <i class="fas fa-laptop-code text-4xl text-[#003366] mb-6"></i>
                <h3 class="text-xl font-black text-[#003366] uppercase mb-4">Saber Hacer</h3>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Construcción de Interfaces Reactivas</h4>
                <p class="text-sm text-slate-600 leading-relaxed">
                    Prototipado de pantallas (wireframes y mockups); creación de proyectos con Node.js, npm y Vite; desarrollo de componentes Vue reutilizables; consumo de APIs con Fetch o Axios; validación de formularios y despliegue en la nube.
                </p>
            </div>

            <div class="p-8 border-t-8 border-slate-300 bg-white shadow-lg rounded-2xl group hover:-translate-y-2 transition-transform">
                <i class="fas fa-shield-halved text-4xl text-indigo-500 mb-6"></i>
                <h3 class="text-xl font-black text-[#003366] uppercase mb-4">Saber Ser & Convivir</h3>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Calidad, Usabilidad y Trabajo en Equipo</h4>
                <p class="text-sm text-slate-600 leading-relaxed">
                    Empatía con el usuario final mediante interfaces accesibles y usables; uso responsable de datos y APIs públicas; código limpio y versionado con Git; colaboración en equipo y aprendizaje autónomo de nuevas librerías del ecosistema web.
                </p>
            </div>

        </div>
    </section>

    <section class="mb-24">
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8 border-b pb-2">03. Secuencia Didáctica (Fases del Desarrollo)</h2>
        <div class="space-y-8 max-w-4xl border-l-2 border-slate-100 pl-8 ml-4">
            
            <div class="relative">
                <div class="absolute -left-[2.85rem] top-1 w-6 h-6 rounded-full bg-slate-200 border-4 border-white"></div>
                <h4 class="text-2xl font-black text-[#003366] uppercase tracking-tight">Fase 1: Análisis y Prototipado de la Interfaz</h4>
                <p class="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Requerimientos, Wireframes y Mockups</p>
                <p class="text-slate-600 leading-relaxed">
                    Selección de la organización y levantamiento de requerimientos. Definición de las vistas de la aplicación, el flujo de navegación del usuario, la API REST a consumir (pública o simulada con JSON Server) y el prototipo navegable en Figma.
                </p>
            </div>

            <div class="relative">
                <div class="absolute -left-[2.85rem] top-1 w-6 h-6 rounded-full bg-indigo-500 border-4 border-white shadow-md"></div>
                <h4 class="text-2xl font-black text-[#003366] uppercase tracking-tight">Fase 2: Desarrollo de Componentes y Lógica JavaScript</h4>
                <p class="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Componentes, DOM y Eventos</p>
                <p class="text-slate-600 leading-relaxed">
                    Creación del proyecto con Vite y npm. Maquetación responsive de las vistas y descomposición de la interfaz en componentes reutilizables. Implementación de la interactividad: eventos, renderizado de listas, búsquedas, filtros y formularios con validación.
                </p>
            </div>

            <div class="relative">
                <div class="absolute -left-[2.85rem] top-1 w-6 h-6 rounded-full bg-[#003366] border-4 border-white shadow-md"></div>
                <h4 class="text-2xl font-black text-[#003366] uppercase tracking-tight">Fase 3: Integración con la API y Despliegue</h4>
                <p class="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Datos Reales y Publicación</p>
                <p class="text-slate-600 leading-relaxed">
                    Consumo de la API REST con Axios (lectura, creación, edición y eliminación de datos), manejo de estados de carga y errores, auditoría de rendimiento y accesibilidad con Lighthouse y publicación de la aplicación en Netlify, Vercel o GitHub Pages.
                </p>
            </div>

        </div>
    </section>

    <section>
        <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8 border-b pb-2">04. Matriz de Evaluación Auténtica (Niveles de Dominio Frontend)</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            
            <div class="p-8 bg-slate-50 border border-slate-200 rounded-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 bg-slate-300 text-white px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase">Receptivo</div>
                <h4 class="text-xl font-black text-slate-500 uppercase mb-2">Página Estática con Scripts Aislados</h4>
                <p class="text-sm text-slate-600">Presenta una página maquetada con fragmentos de JavaScript sueltos. La interactividad es mínima, no manipula el DOM de forma organizada ni consume datos de una API.</p>
            </div>

            <div class="p-8 bg-white border-2 border-slate-200 rounded-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 bg-blue-400 text-white px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase">Resolutivo</div>
                <h4 class="text-xl font-black text-blue-500 uppercase mb-2">Interactividad con JavaScript</h4>
                <p class="text-sm text-slate-600">Manipula el DOM y responde a eventos del usuario con JavaScript ES6. Renderiza datos locales (arrays/JSON) con búsquedas o filtros, pero no usa componentes ni consume una API REST real.</p>
            </div>

            <div class="p-8 bg-white border-2 border-indigo-500 rounded-2xl relative overflow-hidden shadow-md">
                <div class="absolute top-0 right-0 bg-indigo-500 text-white px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase">Autónomo</div>
                <h4 class="text-xl font-black text-indigo-500 uppercase mb-2">SPA Reactiva Conectada</h4>
                <p class="text-sm text-slate-600">Construye una SPA con Vue.js organizada en componentes reutilizables, con rutas y estado. Consume una API REST con Axios, maneja estados de carga y error, y está publicada en la nube.</p>
            </div>

            <div class="p-8 bg-[#003366] text-white rounded-2xl relative overflow-hidden shadow-xl">
                <div class="absolute top-0 right-0 bg-yellow-400 text-[#003366] px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase">Estratégico</div>
                <h4 class="text-xl font-black text-yellow-400 uppercase mb-2">Producto Web Profesional e Innovación</h4>
                <p class="text-sm text-blue-100">Integra gestión de estado global (Pinia), CRUD completo, autenticación o almacenamiento local, y obtiene puntajes altos en Lighthouse (rendimiento y accesibilidad). Investiga e incorpora herramientas fuera de la guía, como PWA o pruebas automatizadas.</p>
            </div>

        </div>

        <div class="flex flex-col md:flex-row gap-6 bg-slate-50 p-8 rounded-[2rem] border border-slate-200">
            <div class="flex-1">
                <h5 class="text-xs font-black uppercase tracking-widest text-[#003366] mb-3"><i class="fas fa-tasks mr-2 text-indigo-500"></i> Entregables Obligatorios</h5>
                <ul class="text-sm text-slate-600 space-y-2 font-medium">
                    <li>1. Prototipo navegable de la aplicación en Figma (enlace + capturas .png).</li>
                    <li>2. Código fuente en GitHub y URL pública de la aplicación desplegada.</li>
                    <li>3. Documento de investigación científica técnico basado en el estándar formativo institucional.</li>
                </ul>
            </div>
            <div class="hidden md:block w-px bg-slate-300 mx-4"></div>
            <div class="flex-1">
                <h5 class="text-xs font-black uppercase tracking-widest text-[#003366] mb-3"><i class="fas fa-lightbulb mr-2 text-indigo-500"></i> Metacognición</h5>
                <p class="text-sm text-slate-600 italic">
                    "Reflexión sobre la experiencia del usuario: ¿En qué cambia la forma en que una persona usa un sitio cuando pasa de ser una página estática a una aplicación reactiva que responde y se actualiza en tiempo real?"
                </p>
            </div>
        </div>
    </section>

    <section class="mt-20">
            <h3 class="text-3xl font-black text-[#003366] uppercase border-b-2 border-slate-100 pb-2 mb-6">Líneas de Desarrollo Tecnológico (Elige tu Ecosistema)</h3>
            <p class="text-lg text-slate-600 leading-relaxed mb-8">
                El trabajo se realizará en <strong>equipos de desarrollo colaborativo</strong>. La regla técnica inquebrantable para todos los grupos es: <strong>interfaz responsive, consumo de una API REST y despliegue público</strong>. Los equipos pueden elegir una de las siguientes tres rutas tecnológicas:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white border-t-4 border-blue-500 rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform">
                    <div class="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                        <i class="fab fa-vuejs text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-black text-[#003366] uppercase mb-3">1. Vue.js 3 + Vite (Ruta Recomendada)</h4>
                    <p class="text-sm text-slate-600 mb-4">Framework progresivo trabajado en clase. Componentes de archivo único (<code>.vue</code>), reactividad con <code>ref()</code> y <code>computed()</code>, navegación con Vue Router, estado global con Pinia y consumo de APIs con Axios.</p>
                    <div class="flex flex-wrap gap-2">
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">Composition API</span>
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">Vue Router / Pinia</span>
                    </div>
                </div>

                <div class="bg-white border-t-4 border-emerald-500 rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform">
                    <div class="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                        <i class="fab fa-js text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-black text-[#003366] uppercase mb-3">2. JavaScript Vanilla ES6+ (Sin Framework)</h4>
                    <p class="text-sm text-slate-600 mb-4">Dominio de los fundamentos del lenguaje. Manipulación directa del DOM, delegación de eventos, módulos ES, plantillas literales y Fetch API con <code>async/await</code>. Ideal para entender qué hace un framework por debajo.</p>
                    <div class="flex flex-wrap gap-2">
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">DOM API</span>
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">Fetch / ES Modules</span>
                    </div>
                </div>

                <div class="bg-white border-t-4 border-purple-500 rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform">
                    <div class="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-6">
                        <i class="fab fa-react text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-black text-[#003366] uppercase mb-3">3. React + Vite (Ruta Alternativa)</h4>
                    <p class="text-sm text-slate-600 mb-4">La librería de interfaces más usada en la industria. Componentes funcionales con JSX, manejo de estado con <code>useState</code>, efectos con <code>useEffect</code> y consumo de APIs con Axios. Para equipos que quieren explorar otro ecosistema.</p>
                    <div class="flex flex-wrap gap-2">
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">JSX / Hooks</span>
                        <span class="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded">React + Axios</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="mt-20 mb-10">
            <h3 class="text-3xl font-black text-[#003366] uppercase border-b-2 border-slate-100 pb-2 mb-6">Protocolo de Sustentación Oficial</h3>
            <p class="text-lg text-slate-600 leading-relaxed mb-10">
                Un ingeniero de sistemas de alto nivel no solo construye interfaces atractivas, también documenta rigurosamente, publica bajo control de versiones y defiende sus decisiones de diseño y desarrollo. El proyecto final se evaluará bajo **tres pilares fundamentales**:
            </p>

            <div class="space-y-8">
                
                <div class="flex flex-col md:flex-row gap-6 bg-slate-50 border border-slate-200 p-6 md:p-8 rounded-2xl relative overflow-hidden">
                    <div class="w-16 h-16 rounded-2xl bg-slate-800 text-white flex items-center justify-center shadow-lg flex-shrink-0 z-10">
                        <i class="fab fa-github text-3xl"></i>
                    </div>
                    <div class="relative z-10">
                        <h4 class="text-xl font-black text-[#003366] uppercase mb-2">1. Repositorio en GitHub y Despliegue en la Nube</h4>
                        <p class="text-sm text-slate-600 mb-3">El proyecto debe estar alojado en GitHub, administrado mediante commits y ramas Git, y publicado en una URL accesible (Netlify, Vercel o GitHub Pages). No se aceptarán envíos en archivos comprimidos.</p>
                        <ul class="text-sm text-slate-600 space-y-2">
                            <li><i class="fas fa-check text-green-500 mr-2"></i><strong>Estructura Ordenada:</strong> Separación en carpetas de componentes, vistas, servicios de API y recursos (<code>components/</code>, <code>views/</code>, <code>services/</code>, <code>assets/</code>).</li>
                            <li><i class="fas fa-check text-green-500 mr-2"></i><strong>Documentación de Ejecución:</strong> Archivo README.md con la descripción del proyecto, capturas, la URL desplegada y los comandos exactos para ejecutarlo (<code>npm install</code> y <code>npm run dev</code>).</li>
                        </ul>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row gap-6 bg-blue-50 border border-blue-200 p-6 md:p-8 rounded-2xl relative overflow-hidden">
                    <div class="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg flex-shrink-0 z-10">
                        <i class="fas fa-file-invoice text-3xl"></i>
                    </div>
                    <div class="relative z-10 w-full">
                        <h4 class="text-xl font-black text-[#003366] uppercase mb-2">2. Documento Científico de la Arquitectura (Formato IMRD + APA 7)</h4>
                        <p class="text-sm text-slate-600 mb-4">El marco conceptual y el análisis del rendimiento y la usabilidad de la aplicación web deben redactarse bajo el estándar formal <strong>IMRD</strong> empleando las <strong>Normas APA de 7ma Edición</strong>.</p>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                                <span class="font-black text-blue-600 text-xs tracking-widest block mb-1">I - INTRODUCCIÓN</span>
                                <p class="text-xs text-slate-500">Descripción del problema de la organización y justificación de por qué una aplicación web interactiva (SPA) es la solución adecuada frente a un sitio estático.</p>
                            </div>
                            <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                                <span class="font-black text-blue-600 text-xs tracking-widest block mb-1">M - METODOLOGÍA</span>
                                <p class="text-xs text-slate-500">Proceso de desarrollo: prototipado en Figma, árbol de componentes, rutas de navegación, endpoints de la API consumidos y herramientas utilizadas.</p>
                            </div>
                            <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                                <span class="font-black text-blue-600 text-xs tracking-widest block mb-1">R - RESULTADOS</span>
                                <p class="text-xs text-slate-500">Capturas de la aplicación en escritorio y móvil, puntajes de Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO) y resultados de pruebas con usuarios.</p>
                            </div>
                            <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                                <span class="font-black text-blue-600 text-xs tracking-widest block mb-1">D - DISCUSIÓN</span>
                                <p class="text-xs text-slate-500">Análisis de las dificultades encontradas, comparación con el sitio original de la organización y propuestas de mejora a futuro.</p>
                            </div>
                        </div>

                        <div class="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl mt-4 flex items-center gap-4">
                            <i class="fas fa-book-bookmark text-2xl text-rose-500"></i>
                            <div>
                                <strong class="text-sm text-rose-900 block">Gestor de Referencias Obligatorio: ZOTERO</strong>
                                <p class="text-xs text-rose-800 mt-1">Queda estrictamente prohibido tippear las referencias de tecnologías o manuales de forma manual. Todas las citas bibliográficas del documento deben gestionarse mediante el software <strong>Zotero</strong>.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row gap-6 bg-orange-50 border border-orange-200 p-6 md:p-8 rounded-2xl relative overflow-hidden">
                    <div class="w-16 h-16 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg flex-shrink-0 z-10">
                        <i class="fas fa-chalkboard-user text-3xl"></i>
                    </div>
                    <div class="relative z-10">
                        <h4 class="text-xl font-black text-[#003366] uppercase mb-2">3. Exposición y Auditoría de Código en Vivo</h4>
                        <p class="text-sm text-slate-600 mb-3">El equipo simulará la entrega formal de un producto web al cliente (la organización) ante un comité técnico.</p>
                        <ul class="text-sm text-slate-600 space-y-2">
                            <li><i class="fas fa-play-circle text-orange-500 mr-2"></i><strong>Demostración en vivo:</strong> Uso de la aplicación publicada desde un computador y un celular, sin errores en la consola del navegador.</li>
                            <li><i class="fas fa-bug text-orange-500 mr-2"></i><strong>Auditoría de Código:</strong> El docente podrá realizar preguntas individuales y solicitar modificaciones en tiempo real (ej: agregar un campo al formulario, crear un componente nuevo o consumir otro endpoint) para validar la autoría y asimilación de competencias de cada miembro del equipo.</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>

        <section class="mt-16 mb-12">
            <h3 class="text-3xl font-black text-[#003366] uppercase border-b-2 border-slate-100 pb-2 mb-6">Modelo Base de Reporte Técnico IMRD</h3>
            
            <div class="bg-gradient-to-r from-[#003366] to-blue-900 rounded-2xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <i class="fas fa-file-word absolute -left-10 -bottom-10 text-white/5 text-[12rem] transform -rotate-12"></i>
                
                <div class="relative z-10 text-white max-w-2xl">
                    <h4 class="text-2xl font-black uppercase mb-2 text-blue-100">Plantilla Oficial Word de Diseño Web II</h4>
                    <p class="text-sm text-blue-200 leading-relaxed mb-4">
                        Descarga el modelo base estructurado en Microsoft Word con márgenes preconfigurados, estilos tipográficos jerarquizados y los campos técnicos necesarios para documentar el prototipo, la arquitectura de componentes y el consumo de APIs.
                    </p>
                    <div class="flex gap-3 text-xs font-bold text-blue-300 uppercase tracking-widest">
                        <span><i class="fas fa-check-circle text-green-400 mr-1"></i> Formato APA 7</span>
                        <span><i class="fas fa-check-circle text-green-400 mr-1"></i> Tabla de Contenido Automatizada</span>
                    </div>
                </div>
                
                <a href="#" class="relative z-10 flex-shrink-0 bg-white hover:bg-blue-50 text-[#003366] font-black uppercase tracking-widest text-sm py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-white/20 flex items-center gap-3 transform hover:scale-105">
                    <i class="fas fa-download text-blue-500 text-xl"></i>
                    Descargar Documento Base
                </a>
            </div>
            <p class="text-xs text-slate-400 mt-3 text-right italic">* Archivo totalmente configurado para conectarse directamente con el plugin de Zotero.</p>
        </section>

        <section class="mb-12">
            <h3 class="text-2xl font-black text-[#003366] uppercase border-b border-slate-300 pb-2 mb-6 font-sans flex items-center gap-3">
                <span class="bg-[#003366] text-white w-8 h-8 flex items-center justify-center rounded text-sm">I</span> Introducción y Contexto del Problema
            </h3>
            <p class="text-justify text-slate-700 leading-relaxed mb-4">
                La web actual ya no se limita a mostrar documentos: los usuarios esperan aplicaciones que respondan de inmediato, que permitan buscar, filtrar y registrar información sin recargar la página. JavaScript se ha consolidado como el lenguaje que hace posible esta interactividad en el navegador (Haverbeke, 2018), y los frameworks basados en componentes, como Vue.js, permiten construir interfaces complejas de forma ordenada y mantenible (Vue.js, 2024).
            </p>
            <p class="text-justify text-slate-700 leading-relaxed mb-6">
                El presente proyecto aborda el nodo problematizador mediante el desarrollo de una aplicación web de una sola página para una organización local, que reemplaza un sitio estático por una interfaz reactiva conectada a una API REST, mejorando el acceso de sus usuarios a la información y los servicios.
            </p>
            
            <div class="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500 font-sans mb-4">
                <h4 class="font-bold text-blue-900 mb-2">Objetivo General del Proyecto</h4>
                <p class="text-sm text-blue-800">Desarrollar una aplicación web frontend interactiva y responsive para una organización local, utilizando JavaScript moderno, el framework Vue.js y el consumo de una API REST, publicada en la nube para su uso real.</p>
                
                <h4 class="font-bold text-blue-900 mt-4 mb-2">Objetivos Específicos Técnicos</h4>
                <ul class="list-disc list-inside text-sm text-blue-800 space-y-1">
                    <li>Diseñar un prototipo navegable en Figma a partir de los requerimientos de la organización y sus usuarios.</li>
                    <li>Construir la interfaz con componentes Vue reutilizables, navegación entre vistas y diseño adaptable a móviles.</li>
                    <li>Consumir una API REST con Axios para listar, registrar, editar y eliminar información, manejando estados de carga y errores.</li>
                    <li>Evaluar el rendimiento y la accesibilidad de la aplicación con Lighthouse y publicarla en un servicio de hosting en la nube.</li>
                </ul>
            </div>
        </section>

        <section class="mb-12">
            <h3 class="text-2xl font-black text-[#003366] uppercase border-b border-slate-300 pb-2 mb-6 font-sans flex items-center gap-3">
                <span class="bg-[#003366] text-white w-8 h-8 flex items-center justify-center rounded text-sm">M</span> Metodología del Desarrollo Web
            </h3>
            <p class="text-justify text-slate-700 leading-relaxed mb-4">
                El enfoque del proyecto es de naturaleza tecnológico-aplicada. La metodología de desarrollo frontend se divide en tres fases organizadas de la siguiente forma:
            </p>
            <ul class="list-decimal list-inside text-slate-700 leading-relaxed mb-6 space-y-3">
                <li><strong>Prototipado (Figma):</strong> Se levantaron los requerimientos con la organización y se diseñaron wireframes y mockups de cada vista, validando el flujo de navegación con usuarios reales antes de escribir código.</li>
                <li><strong>Desarrollo por Componentes (Vue.js + Vite):</strong> La interfaz se dividió en componentes reutilizables (encabezado, tarjetas, formularios, listados) comunicados mediante props y eventos. La navegación se resolvió con Vue Router y el estado compartido con Pinia.</li>
                <li><strong>Integración y Despliegue:</strong> Se centralizó el consumo de la API REST en un servicio con Axios, gestionando peticiones asíncronas con <code>async/await</code> y mostrando estados de carga y error. Finalmente, la aplicación se compiló con <code>npm run build</code> y se desplegó en Netlify.</li>
            </ul>
        </section>

        <section class="mb-12">
            <h3 class="text-2xl font-black text-[#003366] uppercase border-b border-slate-300 pb-2 mb-6 font-sans flex items-center gap-3">
                <span class="bg-[#003366] text-white w-8 h-8 flex items-center justify-center rounded text-sm">R</span> Resultados de la Aplicación Web
            </h3>
            <p class="text-justify text-slate-700 leading-relaxed mb-4">
                El desarrollo y las pruebas de la aplicación arrojaron los siguientes resultados:
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-sans">
                <div class="border border-slate-200 p-4 rounded-lg bg-slate-50">
                    <h5 class="font-bold text-slate-800 text-sm mb-2"><i class="fas fa-microchip text-indigo-500 mr-2"></i>Rendimiento y Accesibilidad</h5>
                    <p class="text-xs text-slate-600">La auditoría con Lighthouse en la versión desplegada obtuvo puntajes superiores a 90 en rendimiento y accesibilidad, gracias a la optimización de imágenes, la carga diferida de vistas y el uso de etiquetas semánticas.</p>
                </div>
                <div class="border border-slate-200 p-4 rounded-lg bg-slate-50">
                    <h5 class="font-bold text-slate-800 text-sm mb-2"><i class="fas fa-bolt text-yellow-500 mr-2"></i>Experiencia del Usuario</h5>
                    <p class="text-xs text-slate-600">En las pruebas con usuarios de la organización, las tareas de búsqueda y registro se completaron sin recargar la página y en menos tiempo que en el sitio estático anterior, tanto en computador como en celular.</p>
                </div>
            </div>
            <p class="text-justify text-slate-700 leading-relaxed">
                La organización en componentes reutilizables redujo la duplicación de código y facilitó que cada integrante del equipo trabajara en paralelo sobre distintas partes de la interfaz.
            </p>
        </section>

        <section class="mb-12">
            <h3 class="text-2xl font-black text-[#003366] uppercase border-b border-slate-300 pb-2 mb-6 font-sans flex items-center gap-3">
                <span class="bg-[#003366] text-white w-8 h-8 flex items-center justify-center rounded text-sm">D</span> Discusión y Conclusiones
            </h3>
            <p class="text-justify text-slate-700 leading-relaxed mb-4">
                Los resultados respaldan lo planteado por Flanagan (2020): la programación del lado del cliente permite construir experiencias ricas sin depender de recargas del servidor. Asimismo, el enfoque por componentes de Vue.js facilitó el mantenimiento y la escalabilidad del proyecto frente a una página construida con scripts aislados.
            </p>
            <p class="text-justify text-slate-700 leading-relaxed mb-4">
                <strong>Limitaciones Técnicas Encontradas:</strong> La API pública utilizada impone límites de peticiones y, ante fallas de conexión, la aplicación depende de mensajes de error, ya que no cuenta con funcionamiento sin conexión.
            </p>
            <p class="text-justify text-slate-700 leading-relaxed">
                <strong>Trabajos Futuros (Conclusión del Sistema):</strong> Se concluye que la aplicación cumple con el objetivo de transformar un sitio estático en una herramienta interactiva útil para la organización. Para futuras versiones se recomienda convertirla en una Progressive Web App (PWA) con soporte sin conexión e incorporar autenticación de usuarios.
            </p>
        </section>

        <section>
            <h3 class="text-xl font-black text-[#003366] uppercase border-t-2 border-slate-800 pt-6 mb-4 font-sans">Referencias Bibliográficas Oficiales</h3>
            <div class="bg-slate-100 p-6 rounded-lg font-sans text-sm">
                <p class="text-slate-500 italic mb-4 text-xs">Nota: Sección administrada de manera automatizada mediante Zotero. Ejemplos en estricto formato APA 7ma Edición:</p>
                
                <div class="pl-8 -indent-8 mb-3 text-slate-700">
                    Flanagan, D. (2020). <em>JavaScript: The definitive guide</em> (7.ª ed.). O'Reilly Media.
                </div>
                
                <div class="pl-8 -indent-8 mb-3 text-slate-700">
                    Haverbeke, M. (2018). <em>Eloquent JavaScript: A modern introduction to programming</em> (3.ª ed.). No Starch Press.
                </div>
                
                <div class="pl-8 -indent-8 text-slate-700">
                    Vue.js. (2024). <em>Guía oficial de Vue.js</em>. https://vuejs.org/guide/
                </div>
            </div>
        </section>

        <section class="mt-20 mb-20">
            <h3 class="text-3xl font-black text-[#003366] uppercase border-b-2 border-slate-100 pb-2 mb-6">El Decálogo del Desarrollador Frontend: 10 Buenas Prácticas</h3>
            <p class="text-lg text-slate-600 leading-relaxed mb-8">
                Documentar y construir una aplicación web profesional requiere aplicar estándares de la industria. Estas son las 10 reglas que tu equipo debe cumplir:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-blue-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center font-black flex-shrink-0">1</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Zotero para Citación de Tecnologías</h5>
                        <p class="text-xs text-slate-500 mt-1">Sincronice citas automáticas de los manuales de sus librerías utilizando el plugin de Zotero en formato APA 7, evitando el tipeo manual obsoleto.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-indigo-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center font-black flex-shrink-0">2</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Jerarquías y Estilos Estructurados</h5>
                        <p class="text-xs text-slate-500 mt-1">Utilice el panel de estilos nativos de Word para estructurar los títulos del IMRD, garantizando la correcta generación e indexación de su índice automático.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-teal-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-teal-100 text-teal-600 flex items-center justify-center font-black flex-shrink-0">3</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Redacción Académica Formal</h5>
                        <p class="text-xs text-slate-500 mt-1">Redacte todo el informe en tercera persona de modo impersonal ("Se codificó la jerarquía", nunca "Codificamos nuestra clase"). Use LanguageTool para auditar la gramática.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-orange-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-orange-100 text-orange-600 flex items-center justify-center font-black flex-shrink-0">4</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Prototipo antes que Código (Figma)</h5>
                        <p class="text-xs text-slate-500 mt-1">No se escribe código sin un prototipo aprobado. Diseñe sus pantallas en <a href="https://www.figma.com/" target="_blank" class="text-orange-500 hover:underline">Figma</a> y exporte capturas en alta definición para el informe.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-purple-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center font-black flex-shrink-0">5</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Bloques de Código Estilizados (Carbon)</h5>
                        <p class="text-xs text-slate-500 mt-1">Si requiere evidenciar un componente o una llamada a la API en el informe, use herramientas como <a href="https://carbon.now.sh/" target="_blank" class="text-purple-500 hover:underline">Carbon</a> para generar capturas nítidas con resaltado sintáctico.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-emerald-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center font-black flex-shrink-0">6</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Componentes Pequeños y Reutilizables</h5>
                        <p class="text-xs text-slate-500 mt-1">Cada componente debe cumplir una sola responsabilidad. Evite variables globales y centralice las llamadas a la API en una carpeta <code>services/</code>.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-amber-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-amber-100 text-amber-600 flex items-center justify-center font-black flex-shrink-0">7</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Manejo de Errores Asíncronos</h5>
                        <p class="text-xs text-slate-500 mt-1">Toda petición a la API debe ir en <code>try/catch</code> y mostrar al usuario un estado de carga y un mensaje claro si algo falla. La consola del navegador debe quedar sin errores.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-rose-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-rose-100 text-rose-600 flex items-center justify-center font-black flex-shrink-0">8</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Responsive y Accesible</h5>
                        <p class="text-xs text-slate-500 mt-1">Pruebe la aplicación en celular y escritorio. Use HTML semántico, textos alternativos en imágenes y buen contraste, y verifíquelo con Lighthouse.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-yellow-500 transition-colors">
                    <div class="w-8 h-8 rounded bg-yellow-100 text-yellow-600 flex items-center justify-center font-black flex-shrink-0">9</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Etiquetado de Figuras bajo Rúbrica APA</h5>
                        <p class="text-xs text-slate-500 mt-1">Toda captura de pantalla de la aplicación o del prototipo se rotula como "Figura" con numeración correlativa superior y su nota de procedencia inferior.</p>
                    </div>
                </div>

                <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4 hover:border-slate-800 transition-colors">
                    <div class="w-8 h-8 rounded bg-slate-200 text-slate-800 flex items-center justify-center font-black flex-shrink-0">10</div>
                    <div>
                        <h5 class="font-bold text-[#003366] text-sm">Exportación Final Inmutable en PDF</h5>
                        <p class="text-xs text-slate-500 mt-1">Exporte siempre el documento técnico final a formato PDF antes de enviarlo. Esto asegura que el diseño, las capturas y las tabulaciones queden fijos sin romperse.</p>
                    </div>
                </div>

            </div>
        </section>

</div>
`;