// content/ui_slides.js
// Componentes visuales compartidos para las unidades (estilo diapositiva).
// Se carga ANTES de los archivos texto_base_uXX.js.

const uiEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ui = {
    // Portada de la unidad
    portada: ({ unidad, icono, titulo, destacado, color, intro, objetivos, horas }) => `
    <header class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#001f3f] via-[#003366] to-[#004b8d] text-white p-10 md:p-14 shadow-2xl mb-16">
        <i class="${icono} absolute -right-10 -bottom-10 text-white/5 text-[16rem]"></i>
        <span class="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-white/10 bg-white/10" style="color:${color}">
            <i class="${icono}"></i> Texto Base • Unidad ${unidad}
        </span>
        <h1 class="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none mt-6">
            ${titulo}<br><span style="color:${color}">${destacado}</span>
        </h1>
        <p class="mt-6 max-w-3xl text-blue-100 text-lg font-light leading-relaxed">${intro}</p>
        <div class="relative mt-10 grid md:grid-cols-[1fr_auto] gap-6 items-end">
            <div>
                <p class="text-[10px] font-black uppercase tracking-[0.3em] mb-3" style="color:${color}">Al terminar esta unidad podrás</p>
                <ul class="grid md:grid-cols-2 gap-2 text-sm text-blue-50">
                    ${objetivos.map(o => `<li class="flex gap-2"><i class="fas fa-circle-check mt-1" style="color:${color}"></i><span>${o}</span></li>`).join('')}
                </ul>
            </div>
            <div class="text-center bg-white/10 rounded-2xl px-6 py-4 border border-white/10">
                <p class="text-3xl font-black">${horas}</p>
                <p class="text-[10px] uppercase tracking-widest text-blue-200">Horas sugeridas</p>
            </div>
        </div>
    </header>`,

    // Diapositiva (sección numerada)
    slide: ({ n, tag, titulo, color, html }) => `
    <section class="rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 bg-white">
        <div class="bg-gradient-to-r from-[#001f3f] to-[#003366] px-6 md:px-10 py-5 flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
                <span class="w-11 h-11 rounded-xl text-[#001f3f] font-black flex items-center justify-center flex-none shadow-lg" style="background:${color}">${String(n).padStart(2, '0')}</span>
                <h3 class="text-white text-xl md:text-2xl font-black uppercase tracking-tight leading-tight">${titulo}</h3>
            </div>
            <span class="hidden md:inline text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 flex-none" style="color:${color}">${tag}</span>
        </div>
        <div class="p-6 md:p-10 space-y-6 text-slate-600 leading-relaxed">${html}</div>
    </section>`,

    // Texto destacado grande
    lead: (texto) => `<p class="text-xl md:text-2xl text-[#003366] font-bold leading-snug">${texto}</p>`,

    // Bloque de código con resaltado (highlight.js). El código se escapa solo.
    code: (src, archivo = 'script.js', lang = 'javascript') => `
    <div class="rounded-2xl overflow-hidden shadow-lg border border-slate-800 bg-[#0d1117] not-prose">
        <div class="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-slate-800">
            <div class="flex gap-2"><span class="w-3 h-3 rounded-full bg-red-400"></span><span class="w-3 h-3 rounded-full bg-amber-400"></span><span class="w-3 h-3 rounded-full bg-emerald-400"></span></div>
            <span class="text-[11px] font-mono text-slate-400">${archivo}</span>
        </div>
        <pre class="m-0 p-0 overflow-x-auto text-[13px] leading-relaxed"><code class="language-${lang} block p-5">${uiEsc(src.trim())}</code></pre>
    </div>`,

    // Tarjetas de conceptos
    cards: (items) => `
    <div class="grid md:grid-cols-${Math.min(items.length, 3)} gap-4">
        ${items.map(c => `
        <div class="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all">
            <div class="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#003366] text-lg mb-4"><i class="${c.icono}"></i></div>
            <h4 class="font-black text-[#003366] mb-2">${c.titulo}</h4>
            <p class="text-sm text-slate-500 leading-relaxed">${c.texto}</p>
        </div>`).join('')}
    </div>`,

    tip: (texto) => `
    <div class="flex gap-4 p-5 rounded-2xl bg-sky-50 border-l-4 border-sky-400">
        <i class="fas fa-lightbulb text-sky-500 text-xl mt-0.5"></i>
        <p class="text-sm text-slate-700"><strong class="text-sky-700">Tip del docente:</strong> ${texto}</p>
    </div>`,

    warn: (texto) => `
    <div class="flex gap-4 p-5 rounded-2xl bg-rose-50 border-l-4 border-rose-400">
        <i class="fas fa-triangle-exclamation text-rose-500 text-xl mt-0.5"></i>
        <p class="text-sm text-slate-700"><strong class="text-rose-700">Error común:</strong> ${texto}</p>
    </div>`,

    // Tabla comparativa
    tabla: (cabeceras, filas) => `
    <div class="overflow-x-auto rounded-2xl border border-slate-100">
        <table class="w-full text-sm">
            <thead class="bg-[#003366] text-white"><tr>${cabeceras.map(h => `<th class="text-left px-5 py-3 font-black text-xs uppercase tracking-wider">${h}</th>`).join('')}</tr></thead>
            <tbody>${filas.map((f, i) => `<tr class="${i % 2 ? 'bg-slate-50' : 'bg-white'}">${f.map(c => `<td class="px-5 py-3 align-top text-slate-600">${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
    </div>`,

    // Autoevaluación con respuesta oculta
    quiz: (pregunta, respuesta) => `
    <details class="group rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/60 p-5">
        <summary class="cursor-pointer list-none flex items-center gap-3 font-bold text-[#003366]">
            <i class="fas fa-circle-question text-amber-500 text-xl"></i>
            <span class="flex-1">${pregunta}</span>
            <span class="text-[10px] font-black uppercase tracking-widest text-amber-600 group-open:hidden">Ver respuesta</span>
        </summary>
        <div class="mt-4 pl-9 text-sm text-slate-700">${respuesta}</div>
    </details>`,

    // Reto práctico de cierre
    reto: ({ titulo, descripcion, pasos, extra }) => `
    <section class="rounded-[2rem] p-8 md:p-12 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-2xl relative overflow-hidden">
        <i class="fas fa-flag-checkered absolute -right-6 -bottom-6 text-white/10 text-[10rem]"></i>
        <span class="text-[10px] font-black uppercase tracking-[0.3em] bg-white/20 px-3 py-1 rounded-full">Reto práctico</span>
        <h3 class="text-3xl font-black uppercase tracking-tight mt-4 mb-3">${titulo}</h3>
        <p class="text-emerald-50 mb-6 max-w-3xl">${descripcion}</p>
        <ol class="relative space-y-3 max-w-3xl">
            ${pasos.map((p, i) => `<li class="flex gap-4 bg-white/10 rounded-xl p-4"><span class="w-7 h-7 rounded-full bg-white text-emerald-700 font-black text-sm flex items-center justify-center flex-none">${i + 1}</span><span class="text-sm">${p}</span></li>`).join('')}
        </ol>
        ${extra ? `<p class="relative mt-6 text-sm bg-black/15 rounded-xl p-4"><i class="fas fa-star mr-2 text-amber-300"></i><strong>Desafío extra:</strong> ${extra}</p>` : ''}
    </section>`,

    // Resumen final
    resumen: (items) => `
    <section class="rounded-[2rem] p-8 md:p-10 bg-[#001f3f] text-white">
        <h3 class="text-[11px] font-black uppercase tracking-[0.3em] text-[#00aaff] mb-6"><i class="fas fa-bookmark mr-2"></i>Resumen de la unidad</h3>
        <div class="grid md:grid-cols-2 gap-3">
            ${items.map(t => `<div class="flex gap-3 bg-white/5 rounded-xl p-4 text-sm text-blue-50"><i class="fas fa-check text-[#00aaff] mt-1"></i><span>${t}</span></div>`).join('')}
        </div>
    </section>`,

    // Envoltorio de página
    pagina: (html) => `<div class="bg-white min-h-screen p-4 md:p-10 text-slate-800"><div class="max-w-5xl mx-auto space-y-12">${html}</div></div>`
};
