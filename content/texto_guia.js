// content/texto_guia.js

const pag_texto_guia = `
<div class="bg-white min-h-screen p-8 md:p-16 text-slate-800 animate-in fade-in duration-700">

    <header class="mb-20">
        <span class="text-[#00aaff] font-black uppercase text-xs tracking-[0.3em]">INTRODUCCIÓN AL TEXTO GUÍA Oficial</span>
        <h1 class="text-5xl md:text-7xl font-black text-[#003366] tracking-tighter uppercase leading-none mt-2">
            DESARROLLO WEB<br>
            <span class="text-[#00aaff]">FRONTEND INTERACTIVO</span>
        </h1>
        <div class="h-2 w-24 bg-[#003366] mt-8"></div>
    </header>

    <section class="max-w-4xl mb-20">
        <p class="text-3xl text-[#003366] font-black leading-tight mb-8">
            HTML estructura, CSS da forma y JavaScript da vida: la web moderna es una aplicación, no un documento.
        </p>
        <p class="text-xl text-slate-500 font-light leading-relaxed mb-6">
            Hoy los usuarios esperan que una página responda al instante: que busque, filtre, valide y muestre información actualizada sin recargarse. Este manual ha sido concebido para superar el desconocimiento en el desarrollo del lado del cliente, proveyendo al futuro Ingeniero de Sistemas las herramientas para convertir sitios estáticos en aplicaciones web dinámicas.
        </p>
        <p class="text-xl text-slate-500 font-light leading-relaxed">
            Dominar <strong>JavaScript moderno</strong>, la manipulación del <strong>DOM</strong>, el consumo de <strong>APIs REST</strong> y los frameworks basados en componentes como <strong>Vue.js</strong> es el pilar para construir soluciones web interactivas preparadas para los desafíos del contexto organizacional actual.
        </p>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mb-24">

        <div class="p-8 bg-slate-50 border-t-4 border-[#003366] rounded-2xl hover:shadow-lg transition-all group">
            <i class="fas fa-hand-pointer text-4xl text-[#00aaff] mb-6 group-hover:scale-110 transition-transform"></i>
            <h3 class="text-xl font-black text-[#003366] uppercase mb-3">Interactividad</h3>
            <p class="text-sm text-slate-500 leading-relaxed">
                Programar el comportamiento de la página con JavaScript: capturar eventos del usuario y modificar el DOM en tiempo real para crear experiencias fluidas y accesibles.
            </p>
        </div>

        <div class="p-8 bg-slate-50 border-t-4 border-[#00aaff] rounded-2xl hover:shadow-lg transition-all group">
            <i class="fas fa-plug text-4xl text-[#003366] mb-6 group-hover:scale-110 transition-transform"></i>
            <h3 class="text-xl font-black text-[#003366] uppercase mb-3">Datos en Vivo</h3>
            <p class="text-sm text-slate-500 leading-relaxed">
                Conectar la interfaz con servicios reales mediante peticiones asíncronas (Fetch, Axios, async/await), manejando estados de carga y errores de forma profesional.
            </p>
        </div>

        <div class="p-8 bg-slate-50 border-t-4 border-slate-300 rounded-2xl hover:shadow-lg transition-all group">
            <i class="fab fa-vuejs text-4xl text-[#00aaff] mb-6 group-hover:scale-110 transition-transform"></i>
            <h3 class="text-xl font-black text-[#003366] uppercase mb-3">Componentes</h3>
            <p class="text-sm text-slate-500 leading-relaxed">
                Organizar la interfaz en componentes reutilizables y reactivos con Vue.js, apoyados en el ecosistema Node.js, npm y Vite, para construir aplicaciones escalables y mantenibles.
            </p>
        </div>

    </section>

    <footer class="max-w-5xl p-10 md:p-12 bg-[#003366] text-white rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <i class="fab fa-js absolute -right-10 -bottom-10 text-white/5 text-[15rem] rotate-12"></i>
        <div class="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
            <div class="flex-none">
                <div class="w-16 h-16 rounded-full bg-[#00aaff] flex items-center justify-center shadow-lg shadow-[#00aaff]/30">
                    <i class="fas fa-arrow-right text-2xl text-white"></i>
                </div>
            </div>
            <div>
                <h4 class="text-[10px] font-black uppercase tracking-[0.4em] text-[#00aaff] mb-2">Plan de Evolución de Saberes</h4>
                <p class="text-lg font-light leading-relaxed text-blue-50">
                    A través de las unidades de este manual base de <strong>Diseño Web II</strong>, avanzaremos paso a paso desde JavaScript moderno, objetos y JSON, hacia el DOM y los eventos, el consumo de APIs con Axios y la construcción de aplicaciones con Vue.js. <strong>Explora las unidades temáticas en el menú lateral para iniciar tu formación.</strong>
                </p>
            </div>
        </div>
    </footer>

</div>
`;
