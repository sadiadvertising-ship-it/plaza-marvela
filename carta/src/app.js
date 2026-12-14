/* Plaza MarVela · /carta — mapa 3D + lista de cocinas + carta.
   Fuente. Se compila a ../app.js con:
     npx esbuild carta/src/app.js --bundle --minify --format=esm --outfile=carta/app.js
   Los datos (marcas, cartas, plano) están en ../datos.js, que NO se compila. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight,
  Mesh, Group, BoxGeometry, CylinderGeometry, IcosahedronGeometry, ExtrudeGeometry, Shape,
  MeshLambertMaterial, CanvasTexture, RepeatWrapping, SRGBColorSpace, Vector3, Vector2,
  Raycaster, PCFShadowMap, PlaneGeometry
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const D = window.MARVELA, P = window.PLANO, S = P.escala;
const CX = 680, CY = 752;                       // centro del predio en unidades del plano
const X = (x) => (x - CX) / S, Z = (y) => (y - CY) / S;

const marcaDeLocal = {};
D.marcas.forEach((m) => { if (m.local) marcaDeLocal[m.local] = m; });
const localPorId = Object.fromEntries(P.locales.map((l) => [l.id, l]));

/* ---------------------------------------------------------------- textos */
const CANDADO = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="1.5" fill="currentColor"/><path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const WC = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="2.6" r="1.6" fill="currentColor"/><circle cx="11.5" cy="2.6" r="1.6" fill="currentColor"/><path d="M3 5.2h3v5H5.2V15H3.8v-4.8H3zM9.6 5.2h3.8l1.2 5.2h-1.4V15h-3.4v-4.6H8.4z" fill="currentColor"/></svg>';
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function donde(l) {
  if (!l) return "";
  if (l.forma === "contenedor") return "Contenedor del costado " + l.tipo.split("costado ")[1];
  if (l.forma === "cocina") return "Cocinas del costado norte";
  if (l.forma === "terraza") return "Terraza norte";
  return "Dentro de la casa";
}

/* logo de la marca; si no hay archivo, el nombre en letras */
const logo = (m, alt = "") => m.logo
  ? `<img src="${m.logo}" alt="${esc(alt)}">`
  : `<b class="sinlogo">${esc(m.nombre)}</b>`;
const sub = (m, l) => [m.categoria, l ? donde(l) : ""].filter(Boolean).map(esc).join(" · ");

/* ---------------------------------------------------------------- inauguración */
const ESTRELLA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c.5 4.2 3.8 7.5 8 8-4.2.5-7.5 3.8-8 8-.5-4.2-3.8-7.5-8-8 4.2-.5 7.5-3.8 8-8z" fill="currentColor"/></svg>';
(function franja() {
  const I = D.inauguracion, f = document.getElementById("franja");
  if (!I || !f) return;
  const ahora = new Date();
  if (ahora >= new Date(I.hasta)) return;
  /* días que faltan, contados en la hora de Colombia */
  const hoyCO = new Date(ahora.getTime() - 5 * 3600e3).toISOString().slice(0, 10);
  const faltan = Math.round((Date.parse(I.dia) - Date.parse(hoyCO)) / 864e5);
  const fecha = new Date(I.dia + "T12:00:00-05:00").toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", timeZone: "America/Bogota" });
  const texto = faltan <= 0 ? "Hoy es la inauguración de MarVela"
    : faltan === 1 ? `Mañana, ${fecha}, es la inauguración` : `Inauguración el ${fecha} · faltan ${faltan} días`;
  f.innerHTML = ESTRELLA + `<span>${esc(texto)}</span>`;
  f.hidden = false;
})();

/* ---------------------------------------------------------------- lista */
/* las que ya venden van primero; las que todavía no abren, al final (orden de datos.js dentro de cada grupo) */
const orden = [...D.marcas].sort((a, b) => (a.estado === "proximamente") - (b.estado === "proximamente"));
const lista = document.getElementById("lista");
lista.innerHTML = orden.map((m) => {
  const l = localPorId[m.local];
  const chip = m.estado === "proximamente" ? '<span class="chip">Próximamente</span>' : "";
  return `<li><button class="fila" data-id="${m.id}">
    <span class="fila__logo" style="background:${m.fondo}">${logo(m)}</span>
    <span class="fila__txt"><strong>${esc(m.nombre)}</strong>
      <span>${sub(m, l)}</span></span>
    ${chip}<span class="fila__ir" aria-hidden="true">›</span></button></li>`;
}).join("");
lista.addEventListener("click", (e) => {
  const b = e.target.closest(".fila"); if (!b) return;
  abrir(b.dataset.id, { volar: true });
});

/* fila de logos bajo el mapa */
const ruta = document.getElementById("ruta");
ruta.innerHTML = orden.map((m) => `<button type="button" data-id="${m.id}"${m.estado === "proximamente" ? ' class="pr"' : ""}>
  <span class="ruta__logo" style="background:${m.fondo}">${logo(m)}</span><span>${esc(m.nombre.replace("Pizzería ", "").replace(" Texas BBQ", ""))}</span></button>`).join("");
ruta.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  abrir(b.dataset.id, { volar: true });
});

/* ---------------------------------------------------------------- hoja (carta) */
const hoja = document.getElementById("hoja"), hojaCont = document.getElementById("hoja-cont");
let abierta = null;
const existe = (id) => D.marcas.some((m) => m.id === id);
/* El botón «atrás» del celular cierra la carta: abrir agrega una entrada al historial
   y todo cierre pasa por history.back(); el cierre de verdad lo hace el popstate. */
function abrir(id, op = {}) {
  if (!existe(id)) return;
  if (history.state && history.state.hoja) history.replaceState({ hoja: id }, "", "#" + id);
  else history.pushState({ hoja: id }, "", "#" + id);
  mostrar(id, op);
}
function cerrar() {
  if (!abierta) return;
  if (history.state && history.state.hoja) history.back();
  else ocultar();
}
addEventListener("popstate", () => {
  const id = location.hash.slice(1);
  if (existe(id)) { if (id !== abierta) mostrar(id, { volar: true }); }
  else ocultar();
});
function mostrar(id, { volar } = {}) {
  const m = D.marcas.find((x) => x.id === id);
  abierta = id;
  /* cada carta abierta cuenta como una página aparte en Vercel Analytics (el plan Hobby no tiene eventos propios) */
  if (window.va) window.va("pageview", { route: "/carta/[marca]", path: "/carta/" + id });
  const l = localPorId[m.local];
  const ig = m.ig ? `<a class="btn btn--claro" href="https://instagram.com/${m.ig}" target="_blank" rel="noopener">Instagram @${esc(m.ig)}</a>` : "";
  let cuerpo;
  if (m.estado === "proximamente") {
    cuerpo = `<p class="aviso">${esc(m.nombre)} está montando su local en MarVela. Todavía no está vendiendo.</p>`;
  } else if (Array.isArray(m.carta) && m.carta.length) {
    const tam = (it) => it.tamanos ? `<div class="tam">${it.tamanos.map(([n, v]) => `<span>${esc(n)} <b>${esc(v)}</b></span>`).join("")}</div>` : "";
    /* atajos a las secciones cuando la carta es larga */
    const atajos = m.carta.length > 3 ? `<nav class="atajos">${m.carta.map((s, i) => `<button type="button" data-sec="${i}">${esc(s.seccion)}</button>`).join("")}</nav>` : "";
    const foto = (it) => it.foto ? `<span class="foto"><img src="${esc(it.foto)}" alt="" width="96" height="64" loading="lazy" decoding="async"></span>` : "";
    cuerpo = atajos + m.carta.map((s, i) => `<section class="sec" id="sec-${i}"><h3>${esc(s.seccion)}</h3>${s.nota ? `<p class="sec__nota">${esc(s.nota)}</p>` : ""}<ul>` +
      s.items.map((it) => `<li><div><div class="it"><span class="it__n">${esc(it.nombre)}</span>${it.precio ? `<span class="it__p">${esc(it.precio)}</span>` : ""}</div>${it.desc ? `<p>${esc(it.desc)}</p>` : ""}${tam(it)}</div>${foto(it)}</li>`).join("") +
      `</ul></section>`).join("");
  } else {
    cuerpo = `<p class="aviso">Estamos subiendo la carta de ${esc(m.nombre)}.${m.ig ? " Mientras tanto, vea sus platos en Instagram." : ""}</p>`;
  }
  /* cómo se pide (Diego, 14-dic): en el local de cada marca */
  const pedido = m.estado !== "proximamente" && l
    ? `<div class="pedido"><span>Se pide y se paga en el local de ${esc(m.nombre)}.</span><button type="button" id="ver-local">Ver dónde queda</button></div>` : "";
  hojaCont.innerHTML = `
    <div class="h-cab">
      <span class="h-logo" style="background:${m.fondo}">${logo(m, m.nombre)}</span>
      <div><h2>${esc(m.nombre)}</h2><p>${sub(m, l)}</p></div>
    </div>
    ${pedido}
    ${cuerpo}
    <div class="h-acc">${ig}</div>`;
  hoja.hidden = false;
  panel.style.transform = "";
  requestAnimationFrame(() => hoja.classList.add("on"));
  ruta.querySelectorAll("button").forEach((b) => b.classList.toggle("sel", b.dataset.id === id));
  if (mapa) mapa.resaltar(m.local, volar);
  panel.scrollTop = 0; secAct = -1;
  const nav0 = hojaCont.querySelector(".atajos button"); if (nav0) nav0.classList.add("act"), (secAct = 0);
  document.getElementById("cerrar").focus({ preventScroll: true });
}
let dejarMarcado = false;
function ocultar() {
  if (!abierta) return;
  abierta = null;
  hoja.classList.remove("on");
  panel.style.transform = "";
  setTimeout(() => { if (!abierta) hoja.hidden = true; }, 260);
  if (!dejarMarcado) {
    ruta.querySelectorAll("button").forEach((b) => b.classList.remove("sel"));
    if (mapa) mapa.resaltar(null);
  }
  dejarMarcado = false;
}
const panel = hoja.querySelector(".h-panel");
document.getElementById("cerrar").addEventListener("click", cerrar);
hojaCont.addEventListener("click", (e) => {
  if (e.target.closest("#ver-local")) {            // cierra la carta y deja el local marcado en el mapa
    dejarMarcado = true; cerrar();
    caja.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const b = e.target.closest("[data-sec]"); if (!b) return;
  const sec = document.getElementById("sec-" + b.dataset.sec);
  const nav = hojaCont.querySelector(".atajos");
  panel.scrollTo({ top: sec.offsetTop - (nav ? nav.offsetHeight : 0) - 8, behavior: "smooth" });
});

/* atajos: se marca la sección en la que va el cliente */
let secAct = -1;
panel.addEventListener("scroll", () => {
  const nav = hojaCont.querySelector(".atajos"); if (!nav) return;
  const tope = panel.scrollTop + nav.offsetHeight + 24;
  let i = 0;
  hojaCont.querySelectorAll(".sec").forEach((s, k) => { if (s.offsetTop <= tope) i = k; });
  if (i === secAct) return;
  secAct = i;
  const bs = nav.querySelectorAll("button");
  bs.forEach((b, k) => b.classList.toggle("act", k === i));
  nav.scrollTo({ left: bs[i].offsetLeft - 18, behavior: "smooth" });   // scrollTo y no scrollIntoView: no mueve la hoja
}, { passive: true });

/* deslizar hacia abajo para cerrar: solo cuando la carta está arriba del todo */
let arr = null;
panel.addEventListener("touchstart", (e) => {
  if (e.touches.length !== 1 || e.target.closest(".atajos")) { arr = null; return; }
  arr = { y0: e.touches[0].clientY, x0: e.touches[0].clientX, dy: 0, activo: false, top: panel.scrollTop <= 0 };
}, { passive: true });
panel.addEventListener("touchmove", (e) => {
  if (!arr) return;
  const dy = e.touches[0].clientY - arr.y0, dx = e.touches[0].clientX - arr.x0;
  if (!arr.activo) {
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { arr = null; return; }   // gesto de lado
    if (dy < -4 || !arr.top) { arr = null; return; }                                // está leyendo la carta
    if (dy < 8) return;
    arr.activo = true; panel.classList.add("arrastre");
  }
  e.preventDefault();
  arr.dy = Math.max(0, dy);
  panel.style.transform = `translateY(${arr.dy}px)`;
}, { passive: false });
panel.addEventListener("touchend", () => {
  if (!arr || !arr.activo) { arr = null; return; }
  panel.classList.remove("arrastre");
  if (arr.dy > 110) cerrar(); else panel.style.transform = "";
  arr = null;
});
hoja.addEventListener("click", (e) => { if (e.target === hoja) cerrar(); });
addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

/* ---------------------------------------------------------------- mapa */
const caja = document.getElementById("mapa");
let mapa = null;
try { mapa = crearMapa3D(caja); } catch (err) { console.warn("Sin 3D:", err); mapa = crearMapa2D(caja); }

const inicial = location.hash.slice(1);
if (existe(inicial)) {
  history.replaceState(null, "", location.pathname + location.search);
  setTimeout(() => abrir(inicial, { volar: true }), 350);
}

/* ======================================================================= 3D */
function crearMapa3D(el) {
  if (new URLSearchParams(location.search).has("2d")) throw new Error("2d pedido");
  const prueba = document.createElement("canvas");
  if (!(prueba.getContext("webgl2") || prueba.getContext("webgl"))) throw new Error("sin webgl");

  const renderer = new WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.outputColorSpace = SRGBColorSpace;
  el.prepend(renderer.domElement);

  const scene = new Scene();
  scene.background = new Color("#2b2a25");
  scene.fog = new Fog("#2b2a25", 70, 150);

  const camera = new PerspectiveCamera(36, 1, 0.5, 400);
  scene.add(new HemisphereLight("#fffaf0", "#b9ad94", 1.6));
  const sol = new DirectionalLight("#fff3dc", 2.2);
  sol.position.set(-22, 40, 18);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1536, 1536);
  Object.assign(sol.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 });
  sol.shadow.bias = -0.0006;
  scene.add(sol);

  const mat = (c, extra) => new MeshLambertMaterial({ color: c, ...extra });
  const M = {
    calle: mat("#d6cfbf"), lote: mat("#eee8db"), casaPiso: mat("#e2d9c6"), muro: mat("#f6f2ea"),
    zocalo: mat("#8c7e66"), deck: mat("#c4a77c"), verde: mat("#a9b98f"), copa: mat("#7d9466"),
    copa2: mat("#6d8459"), tronco: mat("#6b5640"), mesa: mat("#5c564b"), fuente: mat("#9fb4bb"),
    servicio: mat("#d3d2ce"), vecino: mat("#d1c9b8"), libre: mat("#d6d5d1"), libreTecho: mat("#c4c3be"),
    /* la casa todavía no abre: sin color, como bloqueada */
    casaGris: mat("#d4d3cf"), muroGris: mat("#e2e1dd"), zocaloGris: mat("#a6a5a0"), tejaGris: mat("#b3b2ad"),
    oro: mat("#c9a15a"), oroTecho: mat("#b8954f"), teja: mat("#a8583c")
  };

  /* textura de contenedor (lámina corrugada) */
  function corrugado(base, raya) {
    const c = document.createElement("canvas"); c.width = 64; c.height = 8;
    const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, 64, 8);
    g.fillStyle = raya; for (let i = 0; i < 64; i += 8) g.fillRect(i, 0, 3, 8);
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t;
  }
  const texCont = corrugado("#3b3c37", "#2f302b"), texContGris = corrugado("#a3a29d", "#979691");
  const madera = mat("#a0623a"), maderaGris = mat("#b9b8b3");

  const add = (geo, m, x, y, z, { sombra = true, recibe = true } = {}) => {
    const o = new Mesh(geo, m); o.position.set(x, y, z); o.castShadow = sombra; o.receiveShadow = recibe; scene.add(o); return o;
  };
  const caja3 = (r, h, m, y0 = 0, op) => add(new BoxGeometry(r.w / S, h, r.h / S), m, X(r.x + r.w / 2), y0 + h / 2, Z(r.y + r.h / 2), op);
  const poligono = (pts) => { const s = new Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(X(x), -Z(y)) : s.moveTo(X(x), -Z(y)))); return s; };
  const losa = (pts, h, m, y0 = 0) => {
    const g = new ExtrudeGeometry(poligono(pts), { depth: h, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); return add(g, m, 0, y0, 0, { sombra: false });
  };

  /* suelo, predio, colindante */
  const piso = add(new PlaneGeometry(400, 400), M.calle, 0, -0.02, 0, { sombra: false });
  piso.rotation.x = -Math.PI / 2;
  losa(P.lote, 0.06, M.lote);
  caja3(P.vecino, 5.5, M.vecino);
  losa(P.casa, 0.12, M.casaGris, 0.06);

  /* muros de la casa: perímetro, sin techo (vista de maqueta) */
  const H_MURO = 3.4;
  const pc = P.casa;
  for (let i = 0; i < pc.length; i++) {
    const [x1, y1] = pc[i], [x2, y2] = pc[(i + 1) % pc.length];
    if (x1 === 970 && x2 === 895) continue;           // vano del acceso
    const largo = Math.hypot(x2 - x1, y2 - y1) / S;
    const cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2), ang = -Math.atan2(y2 - y1, x2 - x1);
    add(new BoxGeometry(largo + 0.28, H_MURO, 0.28), M.muroGris, cx, H_MURO / 2, cz).rotation.y = ang;
    add(new BoxGeometry(largo + 0.34, 0.5, 0.34), M.zocaloGris, cx, 0.25, cz, { sombra: false }).rotation.y = ang;
    add(new BoxGeometry(largo + 0.5, 0.22, 0.5), M.tejaGris, cx, H_MURO + 0.11, cz).rotation.y = ang;
  }

  P.verdes.forEach((r) => caja3(r, 0.14, M.verde, 0.06, { sombra: false }));
  P.decks.forEach((r) => caja3(r, 0.22, M.deck, 0.06, { sombra: false }));
  P.servicios.forEach((r) => caja3(r, r.nombre === "Tarima" ? 0.6 : 2.6, M.servicio, 0.18));

  /* mesas */
  const gMesa = new CylinderGeometry(0.5, 0.5, 0.06, 20), gPata = new CylinderGeometry(0.06, 0.06, 0.72, 8);
  P.mesasRedondas.forEach(([x, y]) => { add(gMesa, M.mesa, X(x), 0.78, Z(y)); add(gPata, M.mesa, X(x), 0.4, Z(y), { recibe: false }); });
  const gMesaC = new BoxGeometry(1.0, 0.06, 1.0);
  P.mesasCuadradas.forEach(([x, y]) => { add(gMesaC, M.mesa, X(x + 23), 0.78, Z(y + 23)); add(gPata, M.mesa, X(x + 23), 0.4, Z(y + 23), { recibe: false }); });

  /* fuente */
  add(new CylinderGeometry(P.fuente.r / S, P.fuente.r / S + 0.1, 0.45, 28), M.fuente, X(P.fuente.x), 0.28, Z(P.fuente.y));

  /* árboles */
  P.arboles.forEach((a) => {
    const k = a.grande ? 1.9 : 1.1;
    add(new CylinderGeometry(0.18 * k, 0.26 * k, 3.2 * k, 8), M.tronco, X(a.x), 1.6 * k, Z(a.y));
    const g = new IcosahedronGeometry(1.6 * k, 1);
    [[0, 3.6, 0, 1], [0.9, 3.1, 0.5, 0.8], [-0.8, 3.2, -0.4, 0.85], [0.2, 4.3, -0.6, 0.7]].forEach(([dx, dy, dz, s], i) => {
      add(g, i % 2 ? M.copa2 : M.copa, X(a.x) + dx * k, dy * k, Z(a.y) + dz * k).scale.setScalar(s);
    });
  });

  /* locales */
  const tocables = [], anclas = {}, mallas = {};
  P.locales.forEach((l) => {
    const m = marcaDeLocal[l.id];
    const alto = l.forma === "cocina" ? 3.0 : l.forma === "interior" ? 2.9 : 2.6;
    const g = new Group();
    let cuerpoMat;
    if (l.forma === "contenedor") {
      const t = (m ? texCont : texContGris).clone(); t.needsUpdate = true;
      t.repeat.set(Math.max(l.w, l.h) / S / 0.5, 1);
      cuerpoMat = new MeshLambertMaterial({ map: t });
    } else cuerpoMat = (m ? M.oro : M.libre).clone();
    const techoMat = (m ? M.oroTecho : M.libreTecho).clone();
    const mats = [cuerpoMat, cuerpoMat, techoMat, techoMat, cuerpoMat, cuerpoMat];
    const cuerpo = new Mesh(new BoxGeometry(l.w / S - 0.12, alto, l.h / S - 0.12), mats);
    cuerpo.position.y = alto / 2 + 0.1; cuerpo.castShadow = cuerpo.receiveShadow = true;
    g.add(cuerpo);
    g.position.set(X(l.x + l.w / 2), 0, Z(l.y + l.h / 2));
    if (l.rot) g.rotation.y = -l.rot * Math.PI / 180;
    if (l.forma === "contenedor" && !l.rot) {          // panel de madera hacia el patio, como en las fotos
      const sur = l.w > l.h;                            // M-06: el frente mira al norte
      const pw = sur ? (l.w / S) * 0.45 : 0.08, pd = sur ? 0.08 : (l.h / S) * 0.45;
      const pan = new Mesh(new BoxGeometry(pw, alto * 0.82, pd), m ? madera : maderaGris);
      pan.position.set(sur ? -(l.w / S) * 0.2 : l.w / S / 2 - 0.02, alto * 0.41 + 0.1, sur ? -(l.h / S) / 2 + 0.02 : -(l.h / S) * 0.2);
      pan.castShadow = true; g.add(pan);
    }
    scene.add(g);
    mallas[l.id] = { mats: [cuerpoMat, techoMat] };
    if (m) { cuerpo.userData.marca = m.id; tocables.push(cuerpo); }
    anclas[l.id] = new Vector3(g.position.x, alto + 0.3, g.position.z);
  });

  /* etiquetas HTML sobre el mapa */
  const capa = document.createElement("div"); capa.className = "capa"; el.appendChild(capa);
  const pines = [];
  P.locales.forEach((l) => {
    const m = marcaDeLocal[l.id]; if (!m) return;
    const b = document.createElement("button");
    b.className = "pin"; b.dataset.id = m.id; b.setAttribute("aria-label", "Ver carta de " + m.nombre);
    b.innerHTML = `<span class="pin__logo" style="background:${m.fondo}">${logo(m)}</span><span class="pin__n">${esc(m.nombre)}</span>`;
    b.addEventListener("click", () => abrir(m.id, { volar: true }));
    capa.appendChild(b); pines.push({ el: b, p: anclas[l.id] });
  });
  P.servicios.filter((s) => s.etiqueta).forEach((s) => {
    const t = document.createElement("span");
    if (s.nombre === "Baños") { t.className = "wc"; t.innerHTML = WC + "Baños"; }
    else { t.className = "rot"; t.textContent = s.nombre; }
    capa.appendChild(t);
    pines.push({ el: t, p: new Vector3(X(s.x + s.w / 2), s.nombre === "Tarima" ? 1.2 : 3.1, Z(s.y + s.h / 2)) });
  });
  (P.proximamente || []).forEach((s) => {
    const t = document.createElement("span"); t.className = "bloq" + (s.grande ? " bloq--g" : "");
    t.innerHTML = CANDADO + esc(s.texto); capa.appendChild(t);
    pines.push({ el: t, p: new Vector3(X(s.x), s.grande ? 4.2 : 3.4, Z(s.y)) });
  });
  P.etiquetas.forEach((s) => {
    const t = document.createElement("span"); t.className = "rot rot--suave"; t.textContent = s.texto; capa.appendChild(t);
    pines.push({ el: t, p: new Vector3(X(s.x), 0.4, Z(s.y)) });
  });

  /* cámara y controles */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.09;
  controls.minPolarAngle = 0.12; controls.maxPolarAngle = 1.18;
  controls.minDistance = 14; controls.maxDistance = 110;
  controls.screenSpacePanning = false;

  /* arranca mirando desde el oriente hacia la fila de contenedores: así las 7 cocinas
     quedan de lado a lado en la pantalla (medido en 390×844 y 360×640) */
  const vista0 = { target: new Vector3(-12, 0, 2.5), dir: new Vector3(1, 1.4, 0.5).normalize(), ancho: 46, alto: 30 };
  const vq = new URLSearchParams(location.search).get("vista");          // solo para ajustar el encuadre en pruebas
  if (vq) { const n = vq.split(",").map(Number); vista0.target.set(n[0], 0, n[1]); vista0.dir.set(n[2], n[3], n[4]).normalize(); vista0.ancho = n[5]; }
  function encuadre() {
    const w = el.clientWidth, h = el.clientHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const hfov = 2 * Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
    const vfov = (camera.fov * Math.PI) / 180;           // en pantallas anchas manda el alto
    return Math.max((vista0.ancho / 2) / Math.tan(hfov / 2), (vista0.alto / 2) / Math.tan(vfov / 2), 30);
  }
  let dist0 = encuadre();
  camera.position.copy(vista0.target).addScaledVector(vista0.dir, dist0);
  controls.target.copy(vista0.target);
  controls.update();

  /* limitar el paneo al predio */
  controls.addEventListener("change", () => {
    const t = controls.target; t.x = Math.max(-22, Math.min(22, t.x)); t.z = Math.max(-21, Math.min(21, t.z)); t.y = 0;
    pedir();
  });

  /* tocar vs. arrastrar */
  const ray = new Raycaster(), v2 = new Vector2();
  let ini = null;
  renderer.domElement.addEventListener("pointerdown", (e) => { ini = [e.clientX, e.clientY]; ocultarAyuda(); vuelo = null; });
  /* se abre con "click" y no con "pointerup": en celular, el click que el navegador
     dispara después del toque caería sobre el fondo de la hoja recién abierta y la cerraría */
  renderer.domElement.addEventListener("click", (e) => {
    if (!ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v2, camera);
    const hit = ray.intersectObjects(tocables, false)[0];
    if (hit) abrir(hit.object.userData.marca, { volar: true });
  });

  /* animación de vuelo */
  let vuelo = null;
  function volarA(target, dist) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    if (dir.y < 0.75) { dir.y = 0.75; dir.normalize(); }
    vuelo = { t0: performance.now(), dur: 750, fromT: controls.target.clone(), toT: target.clone(),
      fromP: camera.position.clone(), toP: target.clone().addScaledVector(dir, dist) };
    pedir();
  }
  const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* resaltado */
  let sel = null, pulso = 0;
  function resaltar(localId, volar) {
    if (sel) mallas[sel].mats.forEach((m) => m.emissive.setHex(0));
    sel = localId && mallas[localId] ? localId : null;
    const idSel = sel ? marcaDeLocal[sel].id : null;
    pines.forEach((p) => p.el.classList.toggle("pin--sel", p.el.dataset.id === idSel && !!idSel));
    if (sel && volar) { const a = anclas[sel]; volarA(new Vector3(a.x, 0, a.z + 3), 34); }
    pedir();
  }

  /* bucle bajo demanda */
  let pendiente = false;
  const v = new Vector3();
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } }
  function cuadro(now) {
    pendiente = false;
    let sigue = false;
    if (vuelo) {
      const k = Math.min(1, (now - vuelo.t0) / vuelo.dur), e = suave(k);
      controls.target.lerpVectors(vuelo.fromT, vuelo.toT, e);
      camera.position.lerpVectors(vuelo.fromP, vuelo.toP, e);
      if (k >= 1) vuelo = null;
      sigue = true;
    }
    if (controls.update()) sigue = true;
    if (sel) {
      pulso = (pulso + 0.05) % (Math.PI * 2);
      const i = 0.1 + 0.1 * Math.sin(pulso);
      mallas[sel].mats.forEach((m) => m.emissive.setRGB(i, i * 0.75, i * 0.3));
      sigue = true;
    }
    renderer.render(scene, camera);
    const w = el.clientWidth, h = el.clientHeight;
    const marcas = [];
    for (const p of pines) {
      v.copy(p.p).project(camera);
      p.sx = ((v.x + 1) / 2) * w; p.sy = ((1 - v.y) / 2) * h; p.dy = 0;
      p.vis = v.z < 1 && v.x > -1.1 && v.x < 1.1 && v.y > -1.1 && v.y < 1.1;
      if (p.el.classList.contains("pin")) marcas.push(p);
    }
    /* que las etiquetas no se tapen: la de más arriba sube un poco */
    marcas.sort((a, b) => b.sy - a.sy);
    for (const q of marcas) { q.dy = 0; q.ww = q.el.offsetWidth || 120; }
    for (let i = 1; i < marcas.length; i++) for (let j = 0; j < i; j++) {
      const a = marcas[i], b = marcas[j];
      const cruzan = Math.abs(a.sx - b.sx) < (a.ww + b.ww) / 2 - 8;   // los círculos pueden montarse un poco
      const sep = (b.sy + b.dy) - (a.sy + a.dy);
      if (cruzan && sep < 44) a.dy -= 44 - sep;
    }
    for (const p of pines) {
      const ancho = (p.ww || p.el.offsetWidth || 60) / 2 + 4;   // que no se salga por los lados
      const x = Math.max(ancho, Math.min(w - ancho, p.sx));
      p.el.style.transform = `translate(${x}px,${p.sy + p.dy}px) translate(-50%,-100%)`;
      p.el.style.visibility = p.vis ? "visible" : "hidden";
    }
    if (sigue) pedir();
  }

  new ResizeObserver(() => { dist0 = encuadre(); pedir(); }).observe(el);

  document.getElementById("recentrar").addEventListener("click", () => {
    vuelo = { t0: performance.now(), dur: 700, fromT: controls.target.clone(), toT: vista0.target.clone(),
      fromP: camera.position.clone(), toP: vista0.target.clone().addScaledVector(vista0.dir, dist0) };
    pedir();
  });

  /* solo para pruebas automáticas: ?debug expone dónde cae cada local en pantalla */
  if (new URLSearchParams(location.search).has("debug")) {
    window.__proyectar = (id) => {
      const q = anclas[id].clone(); q.y = 1.2; q.project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return [r.left + ((q.x + 1) / 2) * r.width, r.top + ((1 - q.y) / 2) * r.height];
    };
  }

  pedir();
  el.classList.add("listo");
  return { resaltar };
}

/* ======================================================================= 2D (sin WebGL) */
function crearMapa2D(el) {
  const r = (o, cls) => `<rect class="${cls}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}"/>`;
  const pts = (a) => a.map((p) => p.join(",")).join(" ");
  let s = `<svg viewBox="52 160 1262 1252" class="plano2d" role="group" aria-label="Plano de Plaza MarVela">`;
  s += `<polygon class="p-lote" points="${pts(P.lote)}"/>` + r(P.vecino, "p-vec");
  s += P.verdes.map((o) => r(o, "p-verde")).join("") + P.decks.map((o) => r(o, "p-deck")).join("");
  s += `<polygon class="p-casa" points="${pts(P.casa)}"/>` + P.servicios.map((o) => r(o, "p-serv")).join("");
  P.locales.forEach((l) => {
    const m = marcaDeLocal[l.id];
    const tr = l.rot ? ` transform="rotate(${l.rot} ${l.x + l.w / 2} ${l.y + l.h / 2})"` : "";
    s += `<g${tr}${m ? ` class="p-marca" data-id="${m.id}" tabindex="0" role="button"` : ""}>${r(l, m ? "p-ocu" : "p-libre")}`;
    if (m) s += `<text x="${l.x + l.w / 2}" y="${l.y + l.h / 2 + 8}" text-anchor="middle" transform="rotate(${l.forma === "contenedor" && l.h > l.w ? -90 : 0} ${l.x + l.w / 2} ${l.y + l.h / 2})">${esc(m.nombre.replace("Pizzería ", "").replace("La Casa del Perro", "Casa del Perro").split(" ").slice(0, l.forma === "contenedor" ? 3 : 2).join(" ").replace("Texas BBQ", ""))}</text>`;
    s += "</g>";
  });
  s += (P.proximamente || []).map((z) => `<text class="p-prox" x="${z.x}" y="${z.y}" text-anchor="middle">Próximamente</text>`).join("");
  s += "</svg>";
  el.insertAdjacentHTML("afterbegin", s);
  el.classList.add("listo", "es2d");
  el.querySelector("svg").addEventListener("click", (e) => { const g = e.target.closest(".p-marca"); if (g) abrir(g.dataset.id); });
  document.getElementById("recentrar").hidden = true;
  document.getElementById("ayuda").hidden = true;
  return { resaltar(id) { el.querySelectorAll(".p-marca").forEach((g) => g.classList.toggle("sel", !!id && marcaDeLocal[id]?.id === g.dataset.id)); } };
}

/* ---------------------------------------------------------------- ayuda */
function ocultarAyuda() { const a = document.getElementById("ayuda"); if (a) a.classList.add("fuera"); }
setTimeout(ocultarAyuda, 7000);
