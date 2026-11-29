// content/maleta.js
// MALETA DE DISEÑO WEB II: bloques para incrustar en Moodle con un iframe.
// Edita aquí (enlaces, textos, colores) y haz push: todos los iframes en Moodle se actualizan solos.
// Cada bloque se ve en: bloque.html?b=<id>     La galería con botones COPIAR está en: maleta.html

// Dirección pública del sitio (GitHub Pages)
const MALETA_URL = 'https://jaimezambranachacon.github.io/tecnologiaweb2/';

// Enlaces generales: cámbialos aquí una sola vez
const MALETA_LINKS = {
    whatsappGrupo: 'https://chat.whatsapp.com/G7OqaHBUYOCCMFi7YS8QC2',
    whatsappDocente: 'https://wa.me/59172390001',
    perfilDocente: 'https://slides.com/jaimezambranachacon/bold/fullscreen',
    facebook: 'https://www.facebook.com/zambranachaconjaime',
    zotero: 'https://www.zotero.org/groups/6281310/programacionweb',
    github: MALETA_URL,
    duolingo: 'https://www.duolingo.com/classroom/detvpy',
    programaPdf: MALETA_URL + 'content/pdfs/programa.pdf',
    banner: 'content/pdfs/banner-ia.svg'   // banner animado con IA (ruta relativa al sitio)
};

// ---------- Plantilla de botón grande ----------
function maletaBoton(o) {
    const fondo = o.claro ? '#00aaff' : '#003366';
    const borde = o.claro ? '#003366' : '#00aaff';
    const icono = o.icono.startsWith('<') ? o.icono : `<i class="${o.icono}" style="font-size:30px;color:#ffffff;width:40px;text-align:center;"></i>`;
    return `
<a href="${o.href}" target="_blank" rel="noopener" style="background:${fondo};color:#ffffff;display:flex;align-items:center;gap:16px;padding:14px 22px;border-radius:12px;text-decoration:none;border-left:8px solid ${borde};box-shadow:0 4px 10px rgba(0,0,0,0.12);font-family:Arial,Helvetica,sans-serif;">
    ${icono}
    <div style="text-align:left;">
        <span style="display:block;font-size:10px;opacity:0.8;text-transform:uppercase;letter-spacing:1px;font-weight:bold;">${o.kicker}</span>
        <strong style="display:block;font-size:16px;font-weight:800;line-height:1.2;color:#ffffff;text-transform:uppercase;">${o.titulo}</strong>
        ${o.extra || ''}
    </div>
</a>`;
}

const MALETA_Z = `<div style="min-width:40px;height:40px;background:#ffffff;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid #00aaff;"><span style="font-family:'Arial Black',Arial,sans-serif;font-size:22px;color:#003366;line-height:1;">Z</span></div>`;

// ---------- Portada del proyecto formativo ----------
function maletaPortada() {
    const p = (typeof CRONO_PROYECTO !== 'undefined') ? CRONO_PROYECTO : { titulo: 'Proyecto Formativo', subtitulo: '', problema: [] };
    const circulo = (href, contenido, titulo) => `<a href="${href}" target="_blank" rel="noopener" title="${titulo}" style="background:#003366;color:#ffffff;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-decoration:none;border:2px solid #00aaff;">${contenido}</a>`;
    const pastilla = (href, icono, texto, fondo) => `<a href="${href}" target="_blank" rel="noopener" style="background:${fondo};color:#ffffff;padding:14px 28px;border-radius:50px;text-decoration:none;font-weight:bold;display:inline-flex;align-items:center;gap:8px;"><i class="${icono}"></i> ${texto}</a>`;
    return `
<div style="font-family:Arial,Helvetica,sans-serif;background:#ffffff;border:1px solid #e1e4e8;border-radius:16px;overflow:hidden;">
    <div style="background:#003366;padding:30px 20px;text-align:center;border-bottom:5px solid #00aaff;">
        <div style="color:#00aaff;font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:3px;">Proyecto Formativo · Diseño Web II</div>
        <div style="color:#ffffff;font-weight:800;font-size:38px;margin-top:6px;letter-spacing:-0.5px;">${p.titulo}</div>
        <div style="color:#ffffff;opacity:0.9;font-size:17px;margin-top:6px;max-width:760px;margin-left:auto;margin-right:auto;">${p.subtitulo}</div>
    </div>
    <div style="line-height:0;"><img src="${MALETA_LINKS.banner}" alt="Banner" style="width:100%;height:auto;display:block;"></div>
    <div style="padding:22px;background:#f8f9fa;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px;">
        ${pastilla(MALETA_LINKS.perfilDocente, 'fas fa-user-graduate', 'PERFIL DOCENTE', '#003366')}
        ${pastilla(MALETA_LINKS.whatsappDocente, 'fab fa-whatsapp', 'WHATSAPP', '#00aaff')}
        <div style="display:flex;gap:12px;">
            ${circulo(MALETA_LINKS.facebook, '<i class="fab fa-facebook-f"></i>', 'Facebook')}
            ${circulo(MALETA_LINKS.zotero, '<span style="font-family:\'Arial Black\',Arial,sans-serif;font-size:22px;line-height:1;">Z</span>', 'Biblioteca Zotero')}
            ${circulo(MALETA_LINKS.github, '<i class="fab fa-github"></i>', 'Sitio de la materia')}
        </div>
    </div>
    <div style="max-width:1000px;margin:0 auto;padding:30px 22px;">
        <div style="color:#003366;font-weight:800;font-size:20px;margin-bottom:14px;border-left:5px solid #00aaff;padding-left:14px;">PROBLEMA DE CONTEXTO</div>
        ${p.problema.map(t => `<p style="color:#555;line-height:1.75;text-align:justify;font-size:16px;margin:0 0 14px 0;">${t}</p>`).join('')}
    </div>
</div>`;
}

// ---------- Bloques ----------
// id: se usa en la URL (bloque.html?b=id) · alto: alto del iframe · ancho: ancho máximo (por defecto 600)
const MALETA_BLOQUES = [
    { grupo: 'Inicio', id: 'whatsapp', nombre: 'Grupo de WhatsApp', alto: 90,
      html: () => maletaBoton({ href: MALETA_LINKS.whatsappGrupo, icono: 'fab fa-whatsapp', kicker: 'Comunicación oficial', titulo: 'UNIRSE AL GRUPO DE WHATSAPP', claro: true }) },
    { grupo: 'Inicio', id: 'portada', nombre: 'Portada del Proyecto Formativo', alto: 1150, ancho: 920,
      html: maletaPortada },
    { grupo: 'Inicio', id: 'docente', nombre: '1. Información del docente', alto: 90,
      html: () => maletaBoton({ href: MALETA_LINKS.perfilDocente, icono: 'fas fa-user-tie', kicker: 'Presentación', titulo: '1. INFORMACIÓN DEL DOCENTE' }) },
    { grupo: 'Inicio', id: 'asignatura', nombre: '2. Datos de la asignatura', alto: 115,
      html: () => maletaBoton({ href: MALETA_URL + '#inicio', icono: 'fas fa-info-circle', kicker: 'Generalidades', titulo: '2. DATOS SOBRE LA ASIGNATURA',
        extra: '<span style="display:inline-flex;align-items:center;gap:8px;margin-top:6px;font-size:12px;font-weight:bold;background:rgba(255,255,255,0.12);padding:3px 10px;border-radius:5px;"><i class="far fa-calendar" style="color:#00aaff;"></i> 01 al 23 de diciembre 2026 · Lunes a viernes</span>' }) },
    { grupo: 'Inicio', id: 'normas', nombre: '3. Normas de la asignatura', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#normas', icono: 'fas fa-gavel', kicker: 'Reglamento', titulo: '3. NORMAS DE LA ASIGNATURA' }) },
    { grupo: 'Inicio', id: 'programa', nombre: '4. Programa de la asignatura', alto: 90,
      html: () => maletaBoton({ href: MALETA_LINKS.programaPdf, icono: 'fas fa-book', kicker: 'Contenidos', titulo: '4. PROGRAMA DE LA ASIGNATURA' }) },
    { grupo: 'Inicio', id: 'cronograma', nombre: '5. Cronograma y actividades', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#cronograma', icono: 'fas fa-calendar-alt', kicker: 'Planificación', titulo: '5. CRONOGRAMA Y ACTIVIDADES' }) },
    { grupo: 'Inicio', id: 'proyecto', nombre: '6. Proyecto formativo', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#proyecto', icono: 'fas fa-project-diagram', kicker: 'Proyecto', titulo: '6. PROYECTO FORMATIVO' }) },

    { grupo: 'Recursos', id: 'texto-guia', nombre: '1. Texto guía', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#texto_guia', icono: 'fas fa-file-alt', kicker: 'Documento base', titulo: '1. TEXTO GUÍA' }) },
    { grupo: 'Recursos', id: 'presentaciones', nombre: '2. Presentaciones', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#presentaciones', icono: 'fas fa-chalkboard-teacher', kicker: 'Material de clase', titulo: '2. PRESENTACIONES DE LA ASIGNATURA' }) },
    { grupo: 'Recursos', id: 'bibliografia', nombre: '3. Bibliografía en Zotero', alto: 90,
      html: () => maletaBoton({ href: MALETA_LINKS.zotero, icono: MALETA_Z, kicker: 'Bibliografía', titulo: '3. BIBLIOGRAFÍA EN ZOTERO' }) },
    { grupo: 'Recursos', id: 'videos', nombre: '4. Clases grabadas', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#videos', icono: 'fas fa-video', kicker: 'Videos', titulo: '4. CLASES GRABADAS' }) },
    { grupo: 'Recursos', id: 'ia', nombre: '5. Herramientas de IA', alto: 90,
      html: () => maletaBoton({ href: MALETA_URL + '#cronograma', icono: 'fas fa-robot', kicker: 'Proyecto con IA', titulo: '5. HERRAMIENTAS DE IA DEL PROYECTO' }) },
    { grupo: 'Recursos', id: 'duolingo', nombre: '6. Inglés DUO UPDS', alto: 90,
      html: () => maletaBoton({ href: MALETA_LINKS.duolingo, icono: 'fas fa-globe', kicker: 'Inglés', titulo: '6. CLASE DUO UPDS EN DUOLINGO', claro: true }) }
];
