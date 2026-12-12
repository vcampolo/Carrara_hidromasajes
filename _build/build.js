/* Genera el sitio estático de Carrara.  Uso:  node _build/build.js
   Escribe los .html en la raíz del repo y assets/site.js. */
const fs = require("fs");
const path = require("path");
const S = require("./shared.js");
const { wa, A, esc, SPAS, BANERAS, RECEPT, plan, dims, priceBtn, spaCard, famCard, quizResult, recommend } = S;

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.carrarahidromasajes.com.ar/";
const VERSION = Date.now().toString(36);

const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13.4 13.4 0 0 1-5.1-4.5c-.4-.6-.9-1.5-.9-2.6s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.7c.1.1.1.3 0 .4l-.3.4-.3.3c-.1.1-.2.3-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.2z"/></svg>`;

const BUSINESS = {
  "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": "https://www.carrarahidromasajes.com.ar/#empresa", name: "Carrara Hidromasajes",
  description: "Fabricantes de spas, bañeras, hidromasajes y receptáculos desde 1992.",
  url: SITE, logo: SITE + "assets/carrara-logo.png", image: SITE + "assets/og-carrara.jpg",
  telephone: "+5491178130958", email: "valentin@carrarahidromasajes.com.ar", foundingDate: "1992", priceRange: "$$",
  address: { "@type": "PostalAddress", streetAddress: "Av. Intendente Nicolás Milazzo 3251, Parque Industrial Plátanos", addressLocality: "Plátanos", addressRegion: "Buenos Aires", postalCode: "B1885", addressCountry: "AR" },
  contactPoint: [{ "@type": "ContactPoint", telephone: "+5491178130958", contactType: "sales", availableLanguage: "es" }, { "@type": "ContactPoint", telephone: "+541135894707", contactType: "customer service", availableLanguage: "es" }],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" }],
  areaServed: { "@type": "Country", name: "Argentina" },
  knowsAbout: ["spas de hidromasaje", "jacuzzis", "bañeras con hidromasaje", "receptáculos para ducha", "platos de ducha", "acrílico termoformado"]
};
const crumbsLd = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })) });

const NAV = [["spas.html", "Spas"], ["baneras.html", "Bañeras"], ["receptaculos.html", "Receptáculos"], ["personalizar.html", "Personalizá"], ["revendedores.html", "Profesionales"], ["empresa.html", "Fábrica"], ["service.html", "Service"], ["contacto.html", "Contacto"]];

function layout({ file, title, description, image = "assets/og-carrara.jpg", nav, body, ld = [], robots }) {
  const canonical = SITE + (file === "index.html" ? "" : file);
  const navLinks = NAV.map(([h, t]) => `<a href="${h}"${h === nav ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18254020421"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-18254020421');</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Carrara Hidromasajes">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#10201F">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="assets/site.css?v=${VERSION}">
${[BUSINESS, ...ld].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n")}
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="wordmark" href="index.html"><span class="logo" role="img" aria-label="Carrara"></span><small>HIDROMASAJES<br>DESDE 1992</small></a>
    <nav class="main" aria-label="Principal">${navLinks}</nav>
    <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Abrir menú"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 5h14M2 9h14M2 13h14"/></svg></button>
  </div>
  <nav class="mnav wrap" id="mnav" hidden aria-label="Menú móvil">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="spas.html#elegir">Ayudame a elegir</a></nav>
</header>
<main>
${body}
</main>
<footer class="site">
  <div class="wrap">
    <div class="brand"><span class="logo" role="img" aria-label="Carrara Hidromasajes"></span>
      <p style="margin-top:16px;font-size:15px;max-width:36ch">Spas, bañeras y receptáculos de acrílico termoformado. Fabricamos en Plátanos, Buenos Aires, desde 1992.</p></div>
    <div><h2 class="fh">Productos</h2><a href="spas.html">Spas</a><a href="baneras.html">Bañeras</a><a href="receptaculos.html">Receptáculos</a><a href="personalizar.html">Personalizá tu bañera o spa</a><a href="spas.html#elegir">Ayudame a elegir</a><a href="spas.html#comparar">Comparar spas</a></div>
    <div><h2 class="fh">Empresa</h2><a href="revendedores.html">Profesionales</a><a href="empresa.html">Fábrica</a><a href="service.html">Service técnico</a><a href="contacto.html#preguntas">Preguntas frecuentes</a><a href="contacto.html">Contacto</a></div>
    <div><h2 class="fh">Planta</h2><a href="contacto.html">Av. Int. Nicolás Milazzo 3251</a><a href="contacto.html">Parque Industrial Plátanos</a><a href="${esc(wa("Hola! Quiero hacer una consulta."))}" target="_blank" rel="noopener">WhatsApp: +54 11 7813-0958</a><a href="tel:+541135894707">Llamadas: 11 3589-4707</a><span class="fsmall">Lunes a viernes, 8 a 17 h</span></div>
    <div class="legal">© 2026 Carrara Hidromasajes · Fábrica de spas, jacuzzis, bañeras y receptáculos en Plátanos, Berazategui · Envíos a todo el país</div>
  </div>
</footer>
<a class="fab" href="${esc(wa("Hola! Quiero hacer una consulta."))}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${WA_ICON}</a>
<script src="assets/site.js?v=${VERSION}"></script>
</body>
</html>
`;
}

/* ---------- Bloques ---------- */
const pageHead = (crumbs, h, p, facts) => `<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a> / ${crumbs}</nav><h1>${h}</h1><p>${p}</p><div class="facts">${facts.map(f => `<span class="chip">${f}</span>`).join("")}</div></div></div>`;

const QUICK = `<div class="quick"><div class="wrap">
 <a href="spas.html#elegir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><div><b>Ayudame a elegir</b><span>3 preguntas, un modelo</span></div></a>
 <a href="spas.html#comparar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/></svg><div><b>Comparar spas</b><span>Medidas lado a lado</span></div></a>
 <a target="_blank" rel="noopener" href="${esc(wa("Hola! Quiero recibir el catálogo de Carrara."))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/></svg><div><b>Pedir catálogo</b><span>Fichas técnicas y fotos</span></div></a>
 <a href="personalizar.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg><div><b>Personalizá la tuya</b><span>Modelo, opcionales y color</span></div></a>
</div></div>`;

const defaultPick = recommend("chico", 2, "espacio");
const QUIZ = `<section class="block" id="elegir"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Ayudame a elegir</div><h2>Tres preguntas y te decimos qué spa va.</h2></div><p>Respondé según tu espacio y cómo lo vas a usar. La recomendación cambia en vivo.</p></div>
 <form class="quiz" id="quiz">
  <div class="qs">
   <fieldset><legend>¿Dónde va a estar?</legend><div class="opts">
    <input type="radio" name="lugar" id="l1" value="chico" checked><label for="l1">Terraza o patio chico</label>
    <input type="radio" name="lugar" id="l2" value="deck"><label for="l2">Deck, jardín o terraza amplia</label>
    <input type="radio" name="lugar" id="l3" value="interior"><label for="l3">Interior o galería</label></div></fieldset>
   <fieldset><legend>¿Cuántos lo van a usar a la vez?</legend><div class="opts">
    <input type="radio" name="gente" id="g1" value="2" checked><label for="g1">1 o 2</label>
    <input type="radio" name="gente" id="g2" value="4"><label for="g2">3 o 4</label>
    <input type="radio" name="gente" id="g3" value="6"><label for="g3">5 o 6</label></div></fieldset>
   <fieldset><legend>¿Qué es lo más importante?</legend><div class="opts">
    <input type="radio" name="prio" id="p1" value="espacio" checked><label for="p1">Que ocupe poco</label>
    <input type="radio" name="prio" id="p2" value="prof"><label for="p2">Sumergirme bien</label>
    <input type="radio" name="prio" id="p3" value="social"><label for="p3">Compartir y charlar</label>
    <input type="radio" name="prio" id="p4" value="diseno"><label for="p4">Que se integre al diseño</label></div></fieldset>
  </div>
  <div class="res" id="quiz-res" aria-live="polite">${quizResult(defaultPick)}</div>
 </form></div></section>`;

const COMPARE = `<section class="block" id="comparar"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Comparador</div><h2>Los cuatro spas, lado a lado.</h2></div><p>Forma, medidas y superficie de cada modelo, para que veas cuál entra en tu espacio.</p></div>
 <div class="cmp-wrap"><table class="cmp"><thead><tr><th></th>${SPAS.map(s => `<th><a href="spa-${s.id}.html"><img src="${A(s.imgs[0])}" alt="" loading="lazy"></a>${s.n}</th>`).join("")}</tr></thead><tbody>
  <tr><th>Forma</th>${SPAS.map(s => `<td>${s.forma}</td>`).join("")}</tr>
  <tr><th>Planta</th>${SPAS.map(s => `<td>${plan(s)} cm</td>`).join("")}</tr>
  <tr><th>Profundidad</th>${SPAS.map(s => `<td>${s.h} cm</td>`).join("")}</tr>
  <tr><th>Superficie</th>${SPAS.map(s => `<td>${(s.round ? Math.PI * (s.l / 200) ** 2 : s.l * s.a / 1e4).toFixed(2).replace(".", ",")} m²</td>`).join("")}</tr>
  <tr><th></th>${SPAS.map(s => `<td>${priceBtn("Spa " + s.n, dims(s))}</td>`).join("")}</tr>
 </tbody></table></div></div></section>`;

const TECH = `<section class="block tech"><div class="wrap tech-grid">
 <div><div class="eyebrow">Nuestro diferencial</div><h2>Termoformado en una sola pieza.</h2>
  <p>La cuba de cada spa sale de una sola placa de acrílico, formada en nuestro horno de termoformado de 4 × 4 m, uno de los pocos de ese tamaño en el país. Después se refuerza con fibra de vidrio, se arma el hidromasaje y se prueba en la misma planta.</p>
  <p>Tenemos matricería propia: el spa número 1 y el número 200 salen iguales. Y como lo hacemos acá, el service también lo hacemos nosotros, no un proveedor a 11.000 km.</p>
  <dl><div><dt>4×4 m</dt><dd>Horno propio</dd></div><div><dt>1</dt><dd>Pieza por cuba</dd></div><div><dt>5 años</dt><dd>Garantía de fábrica</dd></div></dl></div>
 <svg class="oven" viewBox="0 0 520 380" role="img" aria-label="Esquema: la cuba del Tango 225 entra completa en el horno de 4 por 4 metros">
  <rect x="40" y="20" width="340" height="340" fill="none" stroke="var(--band-accent)" stroke-width="2"/>
  <text class="t" x="48" y="44">Horno de termoformado</text><text x="48" y="62">400 × 400 cm</text>
  <rect x="97" y="77" width="226" height="226" rx="10" fill="color-mix(in srgb,var(--band-accent) 18%,transparent)" stroke="var(--band-fg)" stroke-width="1.5"/>
  <rect x="127" y="107" width="166" height="166" rx="40" fill="none" stroke="var(--band-fg)" stroke-opacity=".5" stroke-dasharray="4 4"/>
  <text class="t" x="210" y="186" text-anchor="middle">Tango 225</text><text x="210" y="204" text-anchor="middle">1 sola pieza</text>
  <line x1="97" x2="323" y1="320" y2="320" stroke="var(--band-muted)"/><line x1="97" x2="97" y1="314" y2="326" stroke="var(--band-muted)"/><line x1="323" x2="323" y1="314" y2="326" stroke="var(--band-muted)"/>
  <text x="210" y="342" text-anchor="middle">225 cm</text>
  <line x1="400" x2="400" y1="20" y2="360" stroke="var(--band-muted)"/><line x1="394" x2="406" y1="20" y2="20" stroke="var(--band-muted)"/><line x1="394" x2="406" y1="360" y2="360" stroke="var(--band-muted)"/>
  <text x="412" y="194">400 cm</text>
 </svg>
</div></section>`;

const PRO = `<section class="block pro" id="profesionales"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Canal profesional</div><h2>Directo de fábrica para quien vende, proyecta y construye.</h2></div><p>Sin cadena de intermediarios: precio de fábrica, plazos que se pueden comunicar y alguien que conoce el producto del otro lado del teléfono.</p></div>
 <div class="pro-grid">
  <article class="pro-col" id="revendedores"><div class="who">Locales · Sanitarios · Piscineros</div><h3>Revendedores y distribuidores</h3><ul>
   <li>Lista de precios de revendedor con margen real.</li><li>Fabricado en Argentina.</li><li>Catálogo con fichas técnicas y fotos para tu local y tus redes.</li><li>Capacitación sobre cada línea: usos, instalación y preguntas frecuentes.</li></ul>
   <a class="btn" target="_blank" rel="noopener" href="${esc(wa("Hola! Tengo un local y quiero recibir la lista de revendedores de Carrara."))}">Quiero ser revendedor</a></article>
  <article class="pro-col" id="arquitectos"><div class="who">Estudios · Interioristas</div><h3>Arquitectos y diseñadores</h3><ul>
   <li>Medidas exactas de cada modelo para especificar en pliego y planos.</li><li>Buscador por medida de bañeras y receptáculos.</li><li>Asesoramiento sobre instalación, desagües y conexión eléctrica.</li></ul>
   <a class="btn" target="_blank" rel="noopener" href="${esc(wa("Hola! Soy arquitecto/a y quiero especificar productos Carrara en un proyecto."))}">Consultar para un proyecto</a></article>
  <article class="pro-col" id="constructoras"><div class="who">Desarrollos · Hoteles · Cabañas</div><h3>Constructoras y hotelería</h3><ul>
   <li>Cotización por volumen para edificios, barrios y complejos.</li><li>Entregas coordinadas con el avance de obra.</li><li>Receptáculos antideslizantes de serie, para uso intensivo.</li><li>Spas para áreas wellness, terrazas y unidades premium.</li></ul>
   <a class="btn" target="_blank" rel="noopener" href="${esc(wa("Hola! Quiero cotizar productos Carrara para una obra."))}">Cotizar una obra</a></article>
 </div>
 <div class="steps"><div class="step"><span class="k">Paso 1</span><p>Nos contás qué negocio o proyecto tenés y en qué zona trabajás.</p></div><div class="step"><span class="k">Paso 2</span><p>Te enviamos el catálogo con precios y condiciones para tu perfil.</p></div><div class="step"><span class="k">Paso 3</span><p>Definimos el primer pedido o la planilla de obra y coordinamos fabricación y entrega.</p></div></div>
</div></section>`;

const FAB = `<section class="block"><div class="wrap factory">
 <div class="photos"><img src="${A("spa-tango225-3")}" alt="Spa Tango 225 con terminación granito azul en una terraza" loading="lazy"><img src="${A("banera-minimalista")}" alt="Bañera Minimalista" loading="lazy"><img src="${A("recept-cuadrado-1")}" alt="Receptáculo cuadrado antideslizante" loading="lazy"></div>
 <div><div class="eyebrow">Fabricación propia desde 1992</div><h2 class="h2">Lo que hace un fabricante y no un importador.</h2>
  <p class="muted" style="margin-top:18px;max-width:54ch">Producimos en Av. Nicolás Milazzo 3251, Parque Industrial Plátanos. Todo el proceso pasa por nuestra planta: por eso podemos sostener repuestos y responder por cada unidad.</p>
  <ol class="proc">
   <li><span class="k">01</span><div><b>Termoformado</b><span>La lámina de acrílico se forma en nuestro horno de 4 × 4 m. La cuba sale de una sola pieza.</span></div></li>
   <li><span class="k">02</span><div><b>Armado del hidromasaje</b><span>Montamos jets, bomba y comandos en planta, según el modelo y la configuración pedida.</span></div></li>
   <li><span class="k">03</span><div><b>Prueba y control</b><span>Cada equipo se prueba antes de salir de fábrica.</span></div></li>
   <li><span class="k">04</span><div><b>Entrega</b><span>Coordinamos el despacho con el local, la obra o el cliente final.</span></div></li>
  </ol></div></div></section>`;

const FAQS = [
  ["¿Venden directo de fábrica?", "Sí. Atendemos a particulares y a profesionales: revendedores, distribuidores, estudios de arquitectura, constructoras y hoteles. Cada perfil tiene sus condiciones."],
  ["¿Qué garantía tienen los productos?", "5 años de garantía de fábrica en el casco de acrílico y 1 año en la bomba del hidromasaje. Como fabricamos acá, también sostenemos repuestos y service."],
  ["¿Todas las bañeras pueden llevar hidromasaje?", "Sí. Las 12 familias se fabrican con o sin sistema de hidromasaje incorporado."],
  ["¿Hacen entregas fuera de Buenos Aires?", "Coordinamos la entrega según el destino. Escribinos con tu localidad y te confirmamos plazo y forma de envío."],
  ["¿Qué necesito para pedir una cotización?", "El producto que te interesa, las medidas aproximadas del espacio y, si podés, una foto del lugar. Con eso te respondemos con precio y plazo."],
  ["¿Cómo me sumo como revendedor?", "Nos contás qué tipo de local tenés y en qué zona. Te enviamos el catálogo con precios de revendedor y coordinamos una capacitación sobre la línea."]
];
const FAQ = `<section class="block" id="preguntas"><div class="wrap faq"><div><div class="eyebrow">Preguntas frecuentes</div><h2 class="h2">Antes de cotizar.</h2><p class="muted" style="margin-top:14px">¿No está tu pregunta? Escribinos por WhatsApp.</p></div>
 <div>${FAQS.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>`;
const FAQ_LD = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

const CTA = `<section class="cta-band"><div class="wrap"><div><h2>¿Ya sabés qué necesitás?</h2><p>Contanos el producto, la medida y la zona. Te respondemos en el día hábil.</p></div>
 <div class="ctas"><a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(wa("Hola! Quiero hacer una consulta."))}">${WA_ICON} Escribir por WhatsApp</a><a class="btn btn-ghost" href="contacto.html">Dejar una consulta</a></div></div></section>`;

/* ---------- Páginas ---------- */
const pages = [];

pages.push({ file: "index.html", nav: "", title: "Carrara Hidromasajes | Fábrica de spas, jacuzzis y bañeras",
  description: "Fábrica de spas, jacuzzis, bañeras con hidromasaje y receptáculos en Plátanos, Buenos Aires, desde 1992. Venta directa de fábrica y envíos a todo el país.",
  ld: [FAQ_LD],
  body: `<section class="hero"><img src="${A("hero-spa-real")}" alt="Spa Carrara empotrado en deck junto a la pileta" fetchpriority="high" width="1448" height="1086">
  <div class="spec">SPA TANGO 225<br>225 × 225 × 90 CM</div>
  <div class="wrap"><div class="eyebrow" style="color:#9EE6E8">El spa se fabrica acá · Plátanos, desde 1992</div>
   <h1 style="margin-top:14px">Fábrica de spas, jacuzzis y bañeras de hidromasaje.</h1>
   <p>Spas, bañeras y receptáculos de acrílico termoformado, hechos de cero en nuestra planta de Plátanos. Directo de fábrica para tu casa, tu local o tu obra, con envíos a todo el país.</p>
   <div class="ctas"><a class="btn btn-primary" href="personalizar.html">Personalizá la tuya</a><a class="btn btn-ghost" href="spas.html#elegir">Ayudame a elegir</a></div></div></section>
 ${QUICK}
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Nuestras líneas</div><h2>Tres líneas, todas fabricadas en Plátanos.</h2></div><p>Del spa para la terraza al receptáculo para un edificio entero.</p></div>
  <div class="lines">
   <a class="line-card" href="spas.html"><img src="${A("spa-tango225-1")}" alt="Spa de hidromasaje Tango 225 Carrara" loading="lazy"><div class="tx"><span class="n">4 MODELOS</span><h3>Spas</h3><p>De 195 × 195 a 225 × 225 cm. Interior y exterior.</p></div></a>
   <a class="line-card" href="baneras.html"><img src="${A("banera-duo")}" alt="Bañera con hidromasaje Duo para dos personas" loading="lazy"><div class="tx"><span class="n">12 FAMILIAS</span><h3>Bañeras</h3><p>Más de 30 medidas, con o sin hidromasaje.</p></div></a>
   <a class="line-card" href="receptaculos.html"><img src="${A("product-shower")}" alt="Receptáculo para ducha antideslizante Carrara" loading="lazy"><div class="tx"><span class="n">7 MEDIDAS</span><h3>Receptáculos</h3><p>Antideslizantes de serie, de 78 × 78 a 150 × 80 cm.</p></div></a>
  </div></div></section>
 <section class="block" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Pensado para</div><h2>Empezá por lo que necesitás.</h2></div></div>
  <div class="uses">
   <a class="use" href="spa-minimalista-195.html"><img src="${A("spa-minimalista195-1")}" alt="" loading="lazy"><div><b>Interiores y galerías</b><span>Perfil bajo de 62 cm, se integra a la arquitectura.</span><em>Spa Minimalista 195 →</em></div></a>
   <a class="use" href="spa-fiesta-195.html"><img src="${A("spa-redondo-1")}" alt="" loading="lazy"><div><b>Reuniones con amigos</b><span>Planta circular: todos mirando al centro.</span><em>Spa Fiesta 195 →</em></div></a>
   <a class="use" href="spa-tango-225.html"><img src="${A("spa-tango225-1")}" alt="" loading="lazy"><div><b>Inmersión total</b><span>90 cm de profundidad, para 5 o 6 personas.</span><em>Spa Tango 225 →</em></div></a>
   <a class="use" href="personalizar.html?m=banera-minimalista"><img src="${A("banera-minimalista")}" alt="" loading="lazy"><div><b>Reforma de baño</b><span>Armá tu Minimalista con los opcionales que quieras.</span><em>Personalizar →</em></div></a>
   <a class="use" href="receptaculos.html"><img src="${A("recept-cuadrado-2")}" alt="" loading="lazy"><div><b>Hoteles y cabañas</b><span>Receptáculos antideslizantes para uso intensivo.</span><em>Receptáculos →</em></div></a>
   <a class="use" href="revendedores.html"><img src="${A("banera-plus")}" alt="" loading="lazy"><div><b>Obras en serie</b><span>Cotización por volumen y entregas por etapa.</span><em>Profesionales →</em></div></a>
  </div></div></section>
 ${TECH}${PRO}${FAQ}${CTA}` });

/* ---------- Spas: bloques propios ---------- */
const TEL = "+541135894707";
const TEL_TXT = "11 3589-4707";
const TEL_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`;
const WA_SPAS = "Hola, vi los spas en la web y quiero consultar";
const WA_ALOJ = "Hola, tengo un alojamiento y quiero una propuesta de spas";
const telBtn = cls => `<a class="btn ${cls}" href="tel:${TEL}">${TEL_ICON} Llamanos: ${TEL_TXT}</a>`;
const alojBtn = cls => `<a class="btn ${cls}" target="_blank" rel="noopener" href="${esc(wa(WA_ALOJ))}">Pedí propuesta para tu complejo</a>`;

const SPA_HEAD = `<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a> / Spas</nav>
 <h1>Spas y jacuzzis de hidromasaje, para exterior e interior</h1>
 <p>Fabricamos spas de hidromasaje desde 1992 en Plátanos, provincia de Buenos Aires. Cuatro modelos, de 195 × 195 a 225 × 225 cm, en acrílico sanitario reforzado con fibra de vidrio y termoformado en una sola pieza. Todos son monofásicos: no necesitás instalación trifásica. Lo que muchos buscan como jacuzzi, nosotros lo fabricamos y lo probamos en planta antes de que salga.</p>
 <div class="ctas spa-ctas"><a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(wa(WA_SPAS))}">${WA_ICON} Escribinos por WhatsApp</a>${telBtn("btn-ghost")}</div>
 <div class="facts"><span class="chip">4 modelos</span><span class="chip">Exterior e interior</span><span class="chip">Monofásicos</span><span class="chip">Envío a todo el país</span></div></div></div>`;

const TRUST = `<div class="trust"><div class="wrap">
 <div><b>Desde 1992</b><span>34 años fabricando en la misma planta.</span></div>
 <div><b>Garantía de fábrica</b><span>5 años el casco de acrílico y 1 año la bomba.</span></div>
 <div><b>Una semana de fabricación</b><span>Desde que confirmás el pedido.</span></div>
 <div><b>Logística propia</b><span>Envío a todo el país.</span></div>
</div></div>`;

const SPA_BUY = `<section class="block pro" id="comprar"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Cómo se compra</div><h2>Cómo comprar tu spa</h2></div><p><b>Formas de pago:</b> contado o transferencia. Si querés pagar con tarjeta en cuotas, consultanos las opciones vigentes.</p></div>
 <div class="steps" style="margin-top:20px">
  <div class="step"><span class="k">Paso 1</span><p><b>Elegís el modelo y los opcionales.</b> Si tenés dudas, te asesoramos por WhatsApp con las medidas del lugar.</p></div>
  <div class="step"><span class="k">Paso 2</span><p><b>Confirmás el pedido.</b> Se fabrica en una semana.</p></div>
  <div class="step"><span class="k">Paso 3</span><p><b>Lo enviamos con logística propia</b> a tu casa, a la obra o a tu complejo, en cualquier punto del país. También podés retirarlo en planta con turno.</p></div>
 </div></div></section>`;

const SPA_ALOJ = `<section class="block" id="alojamientos"><div class="wrap aloj">
 <div><div class="eyebrow">Cabañas · Hoteles · Glampings</div><h2 class="h2">Spas para cabañas, hoteles y glampings</h2></div>
 <div><p>Un spa en cada unidad cambia cómo se elige un alojamiento, sobre todo fuera de temporada. Fabricamos para complejos turísticos con propuesta por lote, envío con logística propia y service directo de fábrica: si algo falla en plena temporada, lo resuelve el que lo hizo.</p>
  <p>Contanos cuántas unidades tenés y en qué localidad, y te armamos la propuesta.</p>
  <div class="ctas" style="margin-top:22px">${alojBtn("btn-primary")}</div></div>
</div></section>`;

const SPA_FAQS = [
  ["¿Cuál es la diferencia entre un spa y un jacuzzi?", "Ninguna en la práctica. \"Jacuzzi\" es una marca que quedó como nombre genérico. Lo que fabricamos es un spa de hidromasaje: una cuba de acrílico con jets, bomba y, si lo pedís, calefactor."],
  ["¿Se puede instalar al aire libre?", "Sí. Todos los modelos se pueden instalar en exterior o en interior. Para exterior recomendamos sumar la cubierta térmica, que conserva el calor del agua y la protege."],
  ["¿Qué instalación eléctrica necesito?", "Todos los spas son monofásicos: no hace falta trifásica. Te pasamos el requerimiento exacto según el equipo que elijas, para que tu electricista prepare el circuito."],
  ["¿Sobre qué base va?", "Sobre una superficie firme y nivelada: una platea de hormigón, una losa o un deck preparado para el peso con agua y personas. Si nos mandás fotos del lugar, te decimos si sirve."],
  ["¿Cuánto tarda?", "Una semana de fabricación desde que confirmás el pedido. El envío depende de la distancia; te lo decimos al cotizar."],
  ["¿Qué cubre la garantía?", "5 años el casco de acrílico y 1 año la bomba. Como somos fabricantes, el service lo hacemos nosotros."],
  ["¿Hacen envíos al interior?", "Sí, a todo el país, con logística propia."],
  ["¿Cuánto cuesta?", "Depende del modelo y los opcionales. Escribinos por WhatsApp y te pasamos el precio en el día."]
];
const SPA_FAQ = `<section class="block" id="preguntas"><div class="wrap faq"><div><div class="eyebrow">Preguntas frecuentes</div><h2 class="h2">Preguntas frecuentes sobre spas</h2><p class="muted" style="margin-top:14px">¿No está tu pregunta? Escribinos por WhatsApp.</p></div>
 <div>${SPA_FAQS.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>`;
const SPA_FAQ_LD = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SPA_FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

const SPA_CTA = `<section class="cta-band"><div class="wrap"><div><h2>¿Cuál es el tuyo?</h2><p>Contanos dónde lo vas a poner y para cuántas personas, y te decimos qué modelo te conviene. Respondemos en el día.</p></div>
 <div class="ctas"><a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(wa(WA_SPAS))}">${WA_ICON} Escribinos por WhatsApp</a>${telBtn("btn-ghost")}${alojBtn("btn-ghost")}</div></div></section>`;

pages.push({ file: "spas.html", nav: "spas.html", title: "Spas y jacuzzis de hidromasaje | Carrara, fábrica desde 1992",
  description: "Spas y jacuzzis de exterior e interior, fabricados en Plátanos desde 1992. 4 modelos, monofásicos, garantía de 5 años en el casco. Envío a todo el país.",
  image: "assets/spa-tango225-1.webp",
  ld: [crumbsLd([["Inicio", ""], ["Spas", "spas.html"]]), SPA_FAQ_LD],
  body: `${SPA_HEAD}${TRUST}
 <section class="block" style="padding-top:40px"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Los modelos</div><h2>Cuatro spas, de 195 a 225 cm.</h2></div><p><b>Tango 225</b> (225 × 225 × 90 cm), el más grande, para 5 o 6 personas. <b>Tango 195</b> (195 × 195 × 75), cuadrado y profundo, para patio o terraza. <b>Fiesta 195</b> (Ø 195 × 75), circular, para que todos queden mirándose. <b>Minimalista 195</b> (195 × 195 × 62), líneas rectas y el perfil más bajo, para interiores y galerías.</p></div>
  <div class="toolbar" id="spa-filter" role="group" aria-label="Filtrar por forma">
   <button class="chipf" type="button" data-f="all" aria-pressed="true">Todos</button><button class="chipf" type="button" data-f="Cuadrado" aria-pressed="false">Cuadrados</button><button class="chipf" type="button" data-f="Circular" aria-pressed="false">Circular</button>
   <a class="link" href="#comparar" style="margin-left:auto">Comparar los 4 →</a></div>
  <div class="grid" id="spa-grid">${SPAS.map(spaCard).join("")}</div>
  <p class="note" style="margin-top:22px;max-width:80ch">En todos los modelos, la cantidad de jets se define según lo que pidas. Opcionales: calefactor y control de temperatura, cromoterapia LED, cabecera y apoyabrazos, faldón y revestimiento perimetral, cubierta térmica, colores y terminaciones.</p></div></section>
 ${QUIZ}${COMPARE}${TECH}${SPA_BUY}${SPA_ALOJ}${SPA_FAQ}${SPA_CTA}` });

const modelFaqs = s => [
  [`¿El spa ${s.n} se puede instalar al aire libre?`, `Sí. El ${s.n} se instala en exterior o en interior: deck, jardín, terraza, galería o un área wellness. Para exterior recomendamos sumar la cubierta térmica, que conserva el calor del agua y la protege.`],
  [`¿Qué medidas tiene el ${s.n}?`, `${s.round ? "Es circular, de " + s.l + " cm de diámetro" : "Mide " + s.l + " × " + s.a + " cm en planta"} y ${s.h} cm de profundidad. Para empotrarlo en un deck o en el piso, te pasamos la ficha técnica con las medidas de calado.`],
  [`¿Qué instalación eléctrica necesita?`, `Es monofásico: no hace falta instalación trifásica. Te pasamos el requerimiento exacto según los opcionales que elijas, para que tu electricista prepare el circuito.`],
  [`¿Cuánto tarda y cómo llega?`, `Se fabrica en una semana desde que confirmás el pedido y lo enviamos con logística propia a cualquier punto del país. También podés retirarlo en planta.`],
  [`¿Cuánto cuesta el spa ${s.n}?`, `Depende de los opcionales (calefactor, cromoterapia, cubierta, terminación). Escribinos por WhatsApp o llamanos al ${TEL_TXT} y te pasamos el precio en el día.`]
];
const modelFaqLd = s => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: modelFaqs(s).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const modelInfo = s => `<section class="block" style="padding-top:8px"><div class="wrap faq">
 <div><div class="eyebrow">Ficha completa</div><h2 class="h2">Spa ${s.n}: qué incluye y qué podés sumar</h2>
  <p class="muted" style="margin-top:14px">La cuba del ${s.n} sale de una sola placa de acrílico sanitario, termoformada en nuestro horno de 4 × 4 m y reforzada con fibra de vidrio. El hidromasaje (jets, bomba y comandos) se arma y se prueba en planta antes del despacho.</p>
  <p class="muted" style="margin-top:12px"><b>Opcionales:</b> calefactor y control de temperatura, cromoterapia LED, cabecera y apoyabrazos, faldón y revestimiento perimetral, cubierta térmica, colores y terminaciones. La cantidad de jets se define según lo que pidas.</p>
  <p class="muted" style="margin-top:12px"><b>Garantía:</b> 5 años en el casco de acrílico y 1 año en la bomba. El service lo hacemos nosotros: <a class="link" href="service.html">service técnico de spas</a>.</p>
  <div class="ctas spa-ctas" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${esc(wa(`Hola! Me interesa el spa ${s.n} (${dims(s)}). ¿Me pasan precio y plazo?`))}">${WA_ICON} Pedir precio</a><a class="btn btn-ghost btn-sm" href="tel:${TEL}">${TEL_ICON} ${TEL_TXT}</a></div></div>
 <div>${modelFaqs(s).map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>`;

SPAS.forEach(s => pages.push({ file: `spa-${s.id}.html`, nav: "spas.html",
  title: `Spa ${s.n}, jacuzzi de ${plan(s)} cm | Carrara`,
  description: `Spa de hidromasaje ${s.n}: ${dims(s)}, ${s.forma.toLowerCase()}, para exterior o interior. Monofásico, termoformado en una sola pieza. Fábrica en Plátanos, envío al país.`,
  image: A(s.imgs[0]),
  ld: [crumbsLd([["Inicio", ""], ["Spas", "spas.html"], [s.n, `spa-${s.id}.html`]]),
    { "@context": "https://schema.org", "@type": "Product", name: "Spa " + s.n, description: s.long, image: s.imgs.map(i => SITE + A(i)),
      brand: { "@type": "Brand", name: "Carrara Hidromasajes" }, manufacturer: { "@id": SITE + "#empresa" }, material: "Acrílico sanitario termoformado reforzado con fibra de vidrio",
      width: { "@type": "QuantitativeValue", value: s.l, unitCode: "CMT" }, depth: { "@type": "QuantitativeValue", value: s.a, unitCode: "CMT" }, height: { "@type": "QuantitativeValue", value: s.h, unitCode: "CMT" } },
    modelFaqLd(s)],
  body: `<div class="wrap"><div class="page-head" style="background:none;border:0;padding-bottom:0"><nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a> / <a href="spas.html">Spas</a> / ${s.n}</nav></div>
 <div class="detail"><div><div class="gal-main"><img id="gal-img" src="${A(s.imgs[0])}" alt="Spa ${s.n} Carrara" width="1200" height="900"></div>
   <div class="thumbs">${s.imgs.map((m, i) => `<button type="button" data-img="${m}" aria-pressed="${i === 0}" aria-label="Foto ${i + 1}"><img src="${A(m)}" alt="" loading="lazy"></button>`).join("")}</div></div>
  <div><div class="eyebrow">Spa · ${s.forma}</div><h1>${s.n}</h1><p class="lead">${s.long}</p>
   <div class="sheet"><div><span>Planta</span><b>${plan(s)} cm</b></div><div><span>Profundidad</span><b>${s.h} cm</b></div>${s.cap ? `<div><span>Capacidad</span><b>${s.cap}</b></div>` : ""}<div><span>Material</span><b>Acrílico termoformado</b></div><div><span>Cuba</span><b>Termoformada en 1 pieza</b></div><div><span>Hidromasaje</span><b>Armado en planta</b></div><div><span>Alimentación</span><b>Monofásica</b></div><div><span>Garantía</span><b>5 años casco · 1 año bomba</b></div></div>
   <div class="ctas"><a class="btn btn-primary btn-sm" href="personalizar.html?m=spa-${s.id}">Personalizar este spa</a><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${esc(wa(`Hola! Me interesa el spa ${s.n} (${dims(s)}). ¿Me pasan precio y plazo?`))}">${WA_ICON} Pedir precio por WhatsApp</a><a class="btn btn-ghost btn-sm" href="contacto.html?producto=${encodeURIComponent("Spa " + s.n)}">Dejar una consulta</a></div>
   <p class="note" style="margin-top:14px">¿No sabés cuál elegir? <a class="link" href="spas.html#comparar">Compará las medidas de los 4 spas</a>.</p></div></div></div>
 ${modelInfo(s)}
 <section class="block" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Otros modelos</div><h2>Seguí mirando.</h2></div></div><div class="grid">${SPAS.filter(x => x.id !== s.id).slice(0, 3).map(spaCard).join("")}</div></div></section>` }));

const medidasTxt = list => list.filter(f => f.s.length).map(f => `<li><b>${f.n}:</b> ${f.s.map(x => x.replace("×", " × ")).join(", ")} cm</li>`).join("");
const BAN_INFO = `<section class="block" style="padding-top:0"><div class="wrap faq">
 <div><div class="eyebrow">Medidas</div><h2 class="h2">Medidas de bañeras disponibles</h2><p class="muted" style="margin-top:14px">Todas las medidas se fabrican con o sin hidromasaje. Si tu baño tiene una medida distinta, mandanos el plano o una foto con las medidas y te decimos qué modelo entra.</p></div>
 <div><ul class="medidas">${medidasTxt(BANERAS)}</ul>
  <p class="muted" style="margin-top:14px"><b>Para baños chicos:</b> Plus 120 × 70 y Arosa 148 × 70. <b>Esquineras:</b> 145 × 145 y 148 × 148. <b>Para dos personas:</b> Duo 180 × 150. <b>Circulares:</b> Bahía Ø 150 y Ø 160. La más vendida es la <b>Minimalista</b>, de líneas rectas, en siete medidas de 170 × 70 a 183 × 130.</p></div></div></section>`;
const REC_INFO = `<section class="block" style="padding-top:0"><div class="wrap faq">
 <div><div class="eyebrow">Medidas</div><h2 class="h2">Medidas de receptáculos y platos de ducha</h2><p class="muted" style="margin-top:14px">Siete medidas estándar, cuadradas y rectangulares. Para elegir, medí el hueco de la ducha terminado (con revestimiento) y usá el buscador de arriba.</p></div>
 <div><ul class="medidas"><li><b>Cuadrados:</b> 78 × 78 y 90 × 90 cm</li><li><b>Rectangulares:</b> 90 × 70, 110 × 70 y 120 × 80 cm</li><li><b>Rectangulares largos:</b> 140 × 70 y 150 × 80 cm</li></ul>
  <p class="muted" style="margin-top:14px">El <b>90 × 90</b> es el más pedido para baños estándar. Para duchas angostas conviene el 90 × 70 o el 140 × 70; para baños principales y hoteles, el 150 × 80. Todos tienen superficie antideslizante de serie y desagüe centrado, y se fabrican en acrílico en nuestra planta de Plátanos.</p></div></div></section>`;
const BAN_FAQS = [
  ["¿Todas las bañeras pueden llevar hidromasaje?", "Sí. Las 12 familias se fabrican con o sin sistema de hidromasaje. El equipo (jets, bomba y comandos) se arma y se prueba en planta."],
  ["¿Qué bañera entra en un baño chico?", "Las más compactas son la Plus de 120 × 70 y 140 × 70 y la Arosa de 148 × 70. Usá el buscador de arriba con el largo y el ancho disponibles y te marcamos las que entran."],
  ["¿Tienen bañeras esquineras y para dos personas?", "Sí. Las Esquineras miden 145 × 145 y 148 × 148 cm. Para dos personas está la Duo de 180 × 150 cm, y la Super Plus, la versión más amplia de la familia Plus."],
  ["¿Hacen envíos?", "Sí, a todo el país. Escribinos con tu localidad y te confirmamos plazo y forma de envío."],
  ["¿Qué garantía tienen?", "5 años de garantía de fábrica en el casco de acrílico y 1 año en la bomba del hidromasaje. Somos fabricantes, así que también tenemos repuestos y service."],
  ["¿Cuánto cuesta una bañera con hidromasaje?", "Depende del modelo, la medida y el equipo de hidromasaje. Escribinos por WhatsApp o llamanos y te pasamos el precio directo de fábrica en el día."]
];
const REC_FAQS = [
  ["¿Receptáculo y plato de ducha son lo mismo?", "Sí. Receptáculo, plato de ducha y base de ducha son nombres distintos para la misma pieza: la bandeja que recibe el agua de la ducha y la lleva al desagüe."],
  ["¿Qué medidas de receptáculo tienen?", "Siete: 78 × 78, 90 × 90, 90 × 70, 110 × 70, 120 × 80, 140 × 70 y 150 × 80 cm."],
  ["¿Son antideslizantes?", "Sí, todos los modelos tienen superficie antideslizante de serie, sin costo extra. Por eso se usan mucho en hoteles, cabañas y edificios."],
  ["¿Dónde está el desagüe?", "Centrado en todos los modelos, lo que simplifica la obra y el reemplazo de un plato existente."],
  ["¿Venden por cantidad para obras u hoteles?", "Sí. Cotizamos por volumen y coordinamos entregas según el avance de obra. Mirá la sección <a class=\"link\" href=\"revendedores.html\">Profesionales</a>."],
  ["¿Hacen envíos?", "Sí, a todo el país. Escribinos con tu localidad y te confirmamos plazo y forma de envío."]
];
const famFaq = (faqs, what) => `<section class="block" id="preguntas"><div class="wrap faq"><div><div class="eyebrow">Preguntas frecuentes</div><h2 class="h2">Preguntas frecuentes sobre ${what}</h2><p class="muted" style="margin-top:14px">¿No está tu pregunta? Escribinos por WhatsApp.</p></div>
 <div>${faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>`;
const faqLd = faqs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });
const famPage = (kind, list) => {
  const isB = kind === "banera";
  return `${isB ? pageHead("Bañeras", "Bañeras con hidromasaje, directo de fábrica", "Fabricamos bañeras (o bañaderas) de acrílico desde 1992 en Plátanos: doce familias y más de 30 medidas, desde 120 × 70 cm para baños chicos hasta la Duo de 180 × 150 para dos personas. Cualquier modelo se hace con o sin hidromasaje incorporado.", ["12 familias", "+30 medidas", "Con o sin hidromasaje", "Envíos a todo el país"])
    : pageHead("Receptáculos", "Receptáculos y platos de ducha de fábrica", "Fabricamos receptáculos para ducha, también llamados platos o bases de ducha, en 7 medidas: de 78 × 78 a 150 × 80 cm. Todos con base antideslizante de serie y desagüe centrado, para casas, reformas, hoteles y obras en serie.", ["7 medidas", "Antideslizante de serie", "Desagüe centrado", "Uso residencial y hotelero"])}
  <section class="block" style="padding-top:40px"><div class="wrap">
   <form class="finder" id="finder" data-kind="${kind}" novalidate><div class="t"><b>¿Qué entra en tu ${isB ? "baño" : "ducha"}?</b><span>Cargá el espacio disponible y marcamos las medidas que entran.</span></div>
    <label class="f" for="fl">Largo disponible (cm)<input id="fl" type="number" inputmode="numeric" min="50" max="300" placeholder="${isB ? "170" : "120"}"></label>
    <label class="f" for="fa">Ancho disponible (cm)<input id="fa" type="number" inputmode="numeric" min="50" max="300" placeholder="80"></label>
    <button class="btn btn-ink" type="button" id="fclear">Ver todo</button></form>
   <p class="note" id="fres" style="margin:-12px 0 20px" aria-live="polite"></p>
   <div class="grid${isB ? "" : " g4"}" id="fam-grid">${list.map(f => famCard(f, kind, null)).join("")}</div>
   <div class="ctas spa-ctas" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(wa(isB ? "Hola, vi las bañeras en la web y quiero consultar" : "Hola, vi los receptáculos en la web y quiero consultar"))}">${WA_ICON} Escribinos por WhatsApp</a>${telBtn("btn-ghost")}</div></div></section>
  ${isB ? BAN_INFO : REC_INFO}${famFaq(isB ? BAN_FAQS : REC_FAQS, isB ? "bañeras" : "receptáculos")}${CTA}`;
};
pages.push({ file: "baneras.html", nav: "baneras.html", title: "Bañeras con hidromasaje de fábrica: 12 modelos | Carrara",
  description: "Bañeras con y sin hidromasaje fabricadas en Plátanos desde 1992: 12 modelos y +30 medidas, esquineras y para dos. Precio directo de fábrica y envío al país.",
  image: "assets/banera-minimalista.webp", ld: [crumbsLd([["Inicio", ""], ["Bañeras", "baneras.html"]]), faqLd(BAN_FAQS)], body: famPage("banera", BANERAS) });
pages.push({ file: "receptaculos.html", nav: "receptaculos.html", title: "Receptáculos y platos de ducha de fábrica | Carrara",
  description: "Receptáculos y platos de ducha antideslizantes en 7 medidas, de 78 × 78 a 150 × 80 cm, con desagüe centrado. Fábrica en Plátanos, venta directa y envíos al país.",
  image: "assets/product-shower.webp", ld: [crumbsLd([["Inicio", ""], ["Receptáculos", "receptaculos.html"]]), faqLd(REC_FAQS)], body: famPage("recept", RECEPT) });

pages.push({ file: "personalizar.html", nav: "personalizar.html", robots: "noindex, follow", title: "Personalizá tu bañera o spa | Carrara Hidromasajes",
  description: "Armá tu bañera o spa Carrara: elegí modelo, medida, hidromasaje, opcionales como apoyacabeza, cascadas o luces, y el color. Pedí el presupuesto directo de fábrica.",
  image: "assets/banera-minimalista.webp", ld: [crumbsLd([["Inicio", ""], ["Personalizá", "personalizar.html"]])],
  body: `${pageHead("Personalizá", "Personalizá tu bañera o spa", "Elegí el modelo, sumá los opcionales que quieras y el color. Te mandamos el presupuesto directo de fábrica por WhatsApp.", ["Fabricado en Plátanos", "Opcionales instalados en planta", "5 años de garantía"])}
 <div id="cfg-box"><noscript><div class="wrap" style="padding-block:40px"><p>Para armar tu configuración necesitás JavaScript activado. También podés <a class="link" href="${esc(wa("Hola! Quiero personalizar una bañera / spa."))}">escribirnos por WhatsApp</a>.</p></div></noscript></div>` });

pages.push({ file: "revendedores.html", nav: "revendedores.html", title: "Revendedores, arquitectos y constructoras | Carrara Hidromasajes",
  description: "Revendé la línea Carrara o especificala en tu obra. Precio de fábrica, fabricación nacional y atención directa para revendedores, arquitectos, constructoras y hoteles.",
  ld: [crumbsLd([["Inicio", ""], ["Profesionales", "revendedores.html"]]), FAQ_LD],
  body: `${pageHead("Profesionales", "Directo de fábrica, para profesionales.", "Trabajamos con revendedores, distribuidores, estudios de arquitectura, constructoras y hoteles de todo el país.", ["Precio de fábrica", "Fabricado en Argentina", "Desde 1992", "5 años de garantía"])}${PRO}${FAQ}${CTA}` });

pages.push({ file: "empresa.html", nav: "empresa.html", title: "Nuestra fábrica | Carrara Hidromasajes",
  description: "Carrara Hidromasajes: fabricantes de spas, bañeras e hidromasajes desde 1992 en Plátanos, Buenos Aires. Horno de termoformado de 4 × 4 m y cuba de una sola pieza.",
  ld: [crumbsLd([["Inicio", ""], ["Fábrica", "empresa.html"]])],
  body: `${pageHead("Fábrica", "Fabricamos desde 1992 en Plátanos.", "Termoformamos el acrílico, armamos el hidromasaje y probamos cada equipo en nuestra planta del Parque Industrial Plátanos.", ["Desde 1992", "Horno de 4 × 4 m", "Cuba de 1 pieza", "5 años de garantía"])}${FAB}${TECH}${CTA}` });

pages.push({ file: "contacto.html", nav: "contacto.html", title: "Contacto | Carrara Hidromasajes",
  description: "Contactá a Carrara Hidromasajes: WhatsApp, mail y planta en Plátanos, Buenos Aires. Pedí tu cotización directo de fábrica de spas, bañeras y receptáculos.",
  ld: [crumbsLd([["Inicio", ""], ["Contacto", "contacto.html"]]), FAQ_LD],
  body: `<section class="block"><div class="wrap contact">
 <div><nav class="crumbs" aria-label="Ruta" style="font:12px var(--f-mono);color:var(--muted)"><a href="index.html" style="text-decoration:none">Inicio</a> / Contacto</nav><h1 class="h1c">Contanos qué estás armando.</h1>
  <p class="muted" style="margin-top:16px;max-width:44ch">Con el producto, una medida aproximada y la zona ya podemos cotizarte. Te respondemos el mismo día hábil.</p>
  <div class="info"><div><span class="l">WhatsApp / Teléfono</span><span class="v mono">+54 11 7813-0958</span></div><div><span class="l">Email</span><span class="v">valentin@carrarahidromasajes.com.ar</span></div><div><span class="l">Planta</span><span class="v">Av. Nicolás Milazzo 3251<br>Parque Industrial Plátanos, Buenos Aires</span></div><div><span class="l">Horario</span><span class="v">Lunes a viernes, 8 a 17 h</span></div></div>
  <a class="btn btn-wa" style="margin-top:24px" target="_blank" rel="noopener" href="${esc(wa("Hola! Quiero hacer una consulta."))}">${WA_ICON} Escribir por WhatsApp</a></div>
 <form class="form" id="contact-form" action="https://formspree.io/f/xdarykeq" method="POST">
  <div class="row2"><label class="f" for="k-nombre">Nombre *<input id="k-nombre" name="nombre" required autocomplete="name"></label>
   <label class="f" for="k-tel">Teléfono *<input id="k-tel" name="telefono" type="tel" required autocomplete="tel" minlength="8" pattern="[0-9+() -]{8,20}" title="Ingresá un teléfono válido, ej: 11 2345-6789"></label></div>
  <div class="row2"><label class="f" for="k-email">Email<input id="k-email" name="email" type="email" autocomplete="email"></label>
   <label class="f" for="k-zona">Localidad<input id="k-zona" name="localidad"></label></div>
  <div class="row2"><label class="f" for="k-perfil">Consulto como<select id="k-perfil" name="perfil"><option>Particular</option><option>Revendedor / distribuidor</option><option>Arquitecto / estudio</option><option>Constructora / hotel</option></select></label>
   <label class="f" for="k-prod">Producto<select id="k-prod" name="producto"><option>Spa</option><option>Bañera</option><option>Receptáculo</option><option>Otro / no estoy seguro</option></select></label></div>
  <label class="f" for="k-msg">Mensaje<textarea id="k-msg" name="mensaje" placeholder="Modelos, medidas, cantidad, plazo de obra…"></textarea></label>
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
  <input type="hidden" name="_subject" value="Nueva consulta desde carrarahidromasajes.com.ar">
  <button class="btn btn-primary" type="submit" style="justify-self:start">Enviar consulta</button>
  <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
 </form></div></section>${FAQ}` });

pages.push({ file: "service.html", nav: "service.html", title: "Service y reparación de jacuzzis e hidromasajes | Carrara",
  description: "Service técnico y reparación de jacuzzis, bañeras de hidromasaje y spas en CABA, GBA y La Plata. Bomba, pérdidas, jets y repuestos. Carrara y otras marcas.",
  image: "assets/service-tecnico.webp", ld: [crumbsLd([["Inicio", ""], ["Service", "service.html"]])],
  body: `${pageHead("Service", "Service y reparación de jacuzzis, hidromasajes y spas.", "Contanos qué equipo tenés y qué le pasa. Con las medidas, el problema y la zona te confirmamos visita, presupuesto y repuestos.", ["Equipos Carrara y otras marcas", "Repuestos de fábrica", "Desde 1992"])}
 <section class="block" style="padding-top:24px"><div class="wrap contact">
 <div><img class="svc-img" src="assets/service-tecnico.webp" alt="Técnico de Carrara revisando la bomba y el filtro de un spa" width="1400" height="1050" loading="eager"><h2 style="font-size:28px">Cómo funciona</h2>
  <ol class="svc-steps"><li><b>Completás el formulario.</b> Cuanto más detalle, mejor diagnóstico.</li><li><b>Se abre WhatsApp con tu pedido ya escrito.</b> Lo enviás y, si podés, sumás fotos o un video en el mismo chat.</li><li><b>Te respondemos el mismo día hábil</b> para confirmar cobertura en tu zona.</li><li><b>Coordinamos la visita</b> o te mandamos el repuesto, según el caso.</li></ol>
  <p class="muted" style="margin-top:20px;max-width:44ch">Las fotos o un video del equipo nos ayudan a llevar el repuesto correcto.</p>
  <h2 style="font-size:22px;margin-top:28px">Qué reparamos</h2>
  <p class="muted" style="margin-top:10px;max-width:48ch">Bombas que no arrancan, pérdidas de agua, jets sin fuerza, ruidos, equipos que no calientan, luces y comandos, térmica que salta, rajaduras o daños en el acrílico y agua turbia o con olor. Hacemos mantenimiento, cambio de repuestos e instalación de bañeras de hidromasaje, jacuzzis y spas, Carrara y de otras marcas.</p>
  <a class="btn btn-wa" data-noconv style="margin-top:20px" target="_blank" rel="noopener" href="${esc(wa("Hola! Necesito service para mi hidromasaje / spa."))}">${WA_ICON} Pedir service por WhatsApp</a></div>
 <form class="form" id="service-form" data-ok="service-enviado.html" action="https://formspree.io/f/xdarykeq" method="POST">
  <fieldset class="fs"><legend>¿Tu equipo es Carrara? *</legend><div class="opts"><input type="radio" name="marca" required id="ma-0" value="Sí, es Carrara"><label for="ma-0">Sí, es Carrara</label><input type="radio" name="marca" id="ma-1" value="No, es de otra marca"><label for="ma-1">No, es de otra marca</label><input type="radio" name="marca" id="ma-2" value="No sé"><label for="ma-2">No sé</label></div></fieldset>
  <fieldset class="fs"><legend>¿Qué equipo es? *</legend><div class="opts"><input type="radio" name="equipo" required id="eq-0" value="Bañera con hidromasaje"><label for="eq-0">Bañera con hidromasaje</label><input type="radio" name="equipo" id="eq-1" value="Spa"><label for="eq-1">Spa</label><input type="radio" name="equipo" id="eq-2" value="Bañera sin hidromasaje"><label for="eq-2">Bañera sin hidromasaje</label><input type="radio" name="equipo" id="eq-3" value="Otro"><label for="eq-3">Otro</label></div></fieldset>
  <div class="row2"><label class="f" for="s-modelo">Modelo (si lo sabés)<input id="s-modelo" name="modelo" placeholder="Ej: Minimalista, Tango 225"></label>
   <label class="f" for="s-anio">Año aproximado de compra<input id="s-anio" name="anio_compra" inputmode="numeric" placeholder="Ej: 2019"></label></div>
  <div class="row2"><label class="f" for="s-largo">Largo (cm)<input id="s-largo" name="largo_cm" type="number" min="40" max="400" inputmode="numeric" placeholder="170"></label>
   <label class="f" for="s-ancho">Ancho (cm)<input id="s-ancho" name="ancho_cm" type="number" min="40" max="400" inputmode="numeric" placeholder="80"></label></div>
  <fieldset class="fs"><legend>¿Qué necesitás? *</legend><div class="opts"><input type="radio" name="servicio" required id="se-0" value="Reparación"><label for="se-0">Reparación</label><input type="radio" name="servicio" id="se-1" value="Mantenimiento / limpieza"><label for="se-1">Mantenimiento / limpieza</label><input type="radio" name="servicio" id="se-2" value="Repuestos"><label for="se-2">Repuestos</label><input type="radio" name="servicio" id="se-3" value="Instalación o reinstalación"><label for="se-3">Instalación o reinstalación</label></div></fieldset>
  <fieldset class="fs"><legend>¿Qué le pasa? <span class="muted" style="font-weight:400">Marcá todo lo que aplique</span></legend><div class="opts"><input type="checkbox" name="problemas" id="pr-0" value="No arranca la bomba"><label for="pr-0">No arranca la bomba</label><input type="checkbox" name="problemas" id="pr-1" value="Pierde agua"><label for="pr-1">Pierde agua</label><input type="checkbox" name="problemas" id="pr-2" value="Jets sin fuerza"><label for="pr-2">Jets sin fuerza</label><input type="checkbox" name="problemas" id="pr-3" value="Hace ruido"><label for="pr-3">Hace ruido</label><input type="checkbox" name="problemas" id="pr-4" value="No calienta"><label for="pr-4">No calienta</label><input type="checkbox" name="problemas" id="pr-5" value="Luces o comandos"><label for="pr-5">Luces o comandos</label><input type="checkbox" name="problemas" id="pr-6" value="Salta la térmica"><label for="pr-6">Salta la térmica</label><input type="checkbox" name="problemas" id="pr-7" value="Rajadura o daño en el acrílico"><label for="pr-7">Rajadura o daño en el acrílico</label><input type="checkbox" name="problemas" id="pr-8" value="Olor o agua turbia"><label for="pr-8">Olor o agua turbia</label></div></fieldset>
  <label class="f" for="s-msg">Contanos un poco más<textarea id="s-msg" name="detalle" placeholder="Desde cuándo pasa, si hace algún ruido, si salta la térmica, dónde ves la pérdida…"></textarea></label>
  <div class="row2"><label class="f" for="s-loc">Localidad / barrio *<input id="s-loc" name="localidad" required placeholder="Ej: Quilmes, Palermo"></label>
   <label class="f" for="s-zona">Zona *<select id="s-zona" name="zona" required><option value="">Elegí una opción</option><option>CABA</option><option>GBA Sur</option><option>GBA Oeste</option><option>GBA Norte</option><option>La Plata y alrededores</option><option>Interior de Buenos Aires</option><option>Otra provincia</option></select></label></div>
  <label class="f" for="s-acceso">Acceso al equipo<select id="s-acceso" name="acceso"><option>No sé / no lo revisé</option><option>Tiene tapa o frente desmontable</option><option>Está amurado o embutido</option><option>Al aire libre (spa)</option></select></label>
  <div class="row2"><label class="f" for="s-nombre">Nombre *<input id="s-nombre" name="nombre" required autocomplete="name"></label>
   <label class="f" for="s-tel">Teléfono / WhatsApp *<input id="s-tel" name="telefono" type="tel" required autocomplete="tel" minlength="8" pattern="[0-9+() -]{8,20}" title="Ingresá un teléfono válido, ej: 11 2345-6789"></label></div>
  <label class="f" for="s-email">Email<input id="s-email" name="email" type="email" autocomplete="email"></label>
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
  <input type="hidden" name="_subject" value="Pedido de SERVICE desde carrarahidromasajes.com.ar">
  <input type="hidden" name="tipo_consulta" value="Service técnico">
  <button class="btn btn-wa" type="submit" style="justify-self:start">${WA_ICON} Enviar pedido por WhatsApp</button>
  <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
 </form></div></section>` });

pages.push({ file: "service-enviado.html", nav: "", title: "Pedido de service enviado | Carrara Hidromasajes", robots: "noindex, nofollow",
  description: "Recibimos tu pedido de service. Te contactamos el mismo día hábil.",
  body: `<section class="block"><div class="wrap" style="max-width:760px">
  <div class="eyebrow">Pedido de service enviado</div><h1 class="h1c">Gracias, recibimos tu pedido.</h1>
  <p class="muted" style="margin-top:16px;font-size:18px">Se abrió WhatsApp con tu pedido ya escrito: acordate de tocar <b>enviar</b> y, si podés, sumá fotos o un video del equipo. Te respondemos el mismo día hábil para confirmar la cobertura en tu zona.</p>
  <div class="ctas" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn btn-wa" id="svc-reopen" data-noconv target="_blank" rel="noopener" href="${esc(wa("Hola! Acabo de pedir service en la web. Les mando fotos del equipo."))}">${WA_ICON} Abrir WhatsApp de nuevo</a><a class="btn btn-ghost" href="index.html">Volver al inicio</a></div>
 </div></section>` });

pages.push({ file: "gracias.html", nav: "", title: "Consulta enviada | Carrara Hidromasajes", robots: "noindex, nofollow",
  description: "Recibimos tu consulta. Te respondemos el mismo día hábil.",
  body: `<section class="block"><div class="wrap" style="max-width:760px">
  <div class="eyebrow">Consulta enviada</div><h1 class="h1c">Gracias, recibimos tu consulta.</h1>
  <p class="muted" style="margin-top:16px;font-size:18px">Te respondemos el mismo día hábil con modelos, medidas, precio y tiempos de entrega. Si querés adelantarlo, escribinos directo por WhatsApp.</p>
  <div class="ctas" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(wa("Hola! Acabo de dejar una consulta en la web."))}">${WA_ICON} Seguir por WhatsApp</a><a class="btn btn-ghost" href="spas.html">Ver productos</a></div>
 </div></section>` });

/* ---------- Escritura ---------- */
for (const p of pages) fs.writeFileSync(path.join(ROOT, p.file), layout(p));
fs.writeFileSync(path.join(ROOT, "assets/site.js"),
  "/* Generado por _build/build.js — no editar a mano */\n" + fs.readFileSync(path.join(__dirname, "shared.js"), "utf8").replace(/\nif \(typeof module[^\n]*\n?/, "\n") + "\n" + fs.readFileSync(path.join(__dirname, "client.js"), "utf8"));

const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter(p => !p.robots);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => `  <url><loc>${SITE}${p.file === "index.html" ? "" : p.file}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log("Generadas", pages.length, "páginas:", pages.map(p => p.file).join(", "));
