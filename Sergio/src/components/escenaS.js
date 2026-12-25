import {
  CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Raycaster, Scene, Shape, SpotLight,
  SRGBColorSpace, Vector2, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PIEZA, PUNTO, girar } from "./Marca";

const ALTO = 24;
const FONDO = 6;
const BISEL = 0.22;
const CENTRO = 14;
const TAU = Math.PI * 2;
/** Altura de los ojos: algo por encima de la mitad de la S, para que se vea el suelo. */
const OJOS = 16;
const PARED = -26;
const CURVA = 17;
/** Hacia dónde se separa cada pieza al señalarla: arriba, abajo y punto. */
const SALIDA = [[-1.3, 1.5, 1.4], [1.1, 0, 2.8], [1.7, 1.5, 1.4]];

const suave = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
const mezcla = (a, b, t) => a + (b - a) * t;

function volumen(puntos, fondo) {
  const forma = new Shape();
  puntos.forEach(([x, y], i) => (i ? forma.lineTo(x - CENTRO, ALTO - y) : forma.moveTo(x - CENTRO, ALTO - y)));
  forma.closePath();
  const g = new ExtrudeGeometry(forma, {
    depth: fondo - 2 * BISEL, bevelEnabled: true, bevelThickness: BISEL, bevelSize: BISEL, bevelOffset: -BISEL, bevelSegments: 4,
  });
  g.translate(0, 0, -(fondo - 2 * BISEL) / 2);
  return g;
}

/** Suelo y pared en una sola hoja, unidos por una curva, como en un estudio de fotos. */
function estudio() {
  const g = new PlaneGeometry(420, 1, 1, 60);
  const p = g.attributes.position;
  const arco = (CURVA * Math.PI) / 2;
  for (let i = 0; i < p.count; i++) {
    const fila = Math.floor(i / 2);
    let y = 0;
    let z = 70;
    if (fila >= 1 && fila <= 59) {
      const a = (((fila - 1) / 58) * arco) / CURVA;
      z = PARED + CURVA - Math.sin(a) * CURVA;
      y = CURVA - Math.cos(a) * CURVA;
    } else if (fila === 60) { z = PARED; y = 160; }
    p.setXYZ(i, p.getX(i), y, z);
  }
  // La primera fila de un plano es la de arriba: al invertir el orden hay que invertir también las caras.
  g.index.array.reverse();
  g.computeVertexNormals();
  return g;
}

/** Lo que deja pasar la ventana: seis cristales y la sombra de una rama. Es pequeña a propósito: así los bordes salen suaves. */
function ventana() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const t = c.getContext("2d");
  t.fillStyle = "#000";
  t.fillRect(0, 0, 256, 256);
  t.fillStyle = "#fff";
  for (let col = 0; col < 2; col++) for (let fila = 0; fila < 3; fila++) t.fillRect(46 + col * 85, 24 + fila * 71, 79, 65);
  t.fillStyle = t.strokeStyle = "rgb(0 0 0 / 0.72)";
  t.lineWidth = 2.5;
  t.beginPath();
  t.moveTo(256, 8);
  t.quadraticCurveTo(190, 26, 128, 84);
  t.stroke();
  for (let i = 0; i < 20; i++) {
    const k = i / 19;
    const x = (1 - k) ** 2 * 256 + 2 * k * (1 - k) * 190 + k * k * 128;
    const y = (1 - k) ** 2 * 8 + 2 * k * (1 - k) * 26 + k * k * 84;
    const a = 2.55 + (i % 2 ? 0.8 : -0.8);
    const largo = 13 - k * 5;
    t.beginPath();
    t.ellipse(x + Math.cos(a) * largo, y + Math.sin(a) * largo, largo, 3.4 - k, a, 0, TAU);
    t.fill();
  }
  const mapa = new CanvasTexture(c);
  mapa.colorSpace = SRGBColorSpace;
  return mapa;
}

/**
 * La S de la portada: se monta al entrar, mira al cursor, gira al arrastrarla y separa la pieza señalada.
 * Dibuja solo cuando algo cambia.
 * - quieta: sin entrada ni movimiento al bajar; arrastrar y señalar sigue funcionando.
 * - hueco: el sitio de la S. Su altura es la de la S y su base, el suelo. El lienzo ocupa la portada entera.
 * - alSenalar(pieza | null) y alPulsar(pieza): 0 arriba, 1 abajo, 2 punto.
 */
export function crearEscena(lienzo, { quieta, hueco, alSenalar, alPulsar }) {
  const caja = lienzo.parentElement;
  const movil = matchMedia("(max-width: 48rem)").matches;
  const render = new WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true });
  render.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.75 : 2));
  render.toneMapping = NeutralToneMapping;
  render.shadowMap.enabled = true;
  render.shadowMap.type = PCFShadowMap;

  const escena = new Scene();
  const pmrem = new PMREMGenerator(render);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04);
  escena.environment = entorno.texture;
  escena.environmentIntensity = 0.58;
  pmrem.dispose();

  const cristal = ventana();
  const sol = new SpotLight(0xffe2bd, 4.8, 0, 0.44, 0.1, 0);
  sol.map = cristal;
  sol.position.set(-40, 42, 56);
  sol.target.position.set(1, 10, -4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048);
  sol.shadow.camera.near = 20;
  sol.shadow.camera.far = 160;
  sol.shadow.radius = 5;
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.06;
  escena.add(sol, sol.target);

  const azul = new MeshPhysicalMaterial({ color: 0x1a2ccc, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const amarillo = new MeshPhysicalMaterial({ color: 0xffb81c, roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.4 });
  const yeso = new MeshStandardMaterial({ color: 0xf4ab83, roughness: 0.95 });
  const arriba = new Mesh(volumen(PIEZA, FONDO), azul);
  const abajo = new Mesh(volumen(girar(PIEZA), FONDO), azul);
  const punto = new Mesh(volumen(PUNTO, 4.6), amarillo);
  const piezas = [arriba, abajo, punto];
  const conjunto = new Group();
  for (const m of piezas) { m.castShadow = m.receiveShadow = true; conjunto.add(m); }
  const fondo = new Mesh(estudio(), yeso);
  fondo.receiveShadow = true;
  escena.add(conjunto, fondo);

  const camara = new PerspectiveCamera(24, 1, 1, 400);
  const rayo = new Raycaster();
  const cursor = new Vector2();
  let inicio = 0;
  let bajada = 0;
  let visible = false;
  let empezada = quieta;
  let pendiente = 0;
  let antes = 0;
  let senalada = null;
  const alza = [0, 0, 0];
  const mira = { x: 0, y: 0, metaX: 0, metaY: 0 };
  let giro = 0;
  let impulso = 0;
  let agarre = null;

  /** 0 mientras la S está entera en pantalla; 1 cuando sale por arriba. */
  const meta = () => {
    if (quieta) return 0;
    const r = hueco.getBoundingClientRect();
    const desde = Math.max(0, r.top + scrollY + r.height / 2 - innerHeight * 0.5);
    return Math.min(1, Math.max(0, (scrollY - desde) / (r.bottom + scrollY - desde)));
  };

  const colocar = (seg) => {
    const unir = quieta ? 1 : suave(seg / 1.5);
    const caer = quieta ? 1 : suave((seg - 0.75) / 0.9);
    const abre = bajada * 3.4;
    arriba.position.set(mezcla(-9, 0, unir), 0, mezcla(16, 0, unir) + abre);
    abajo.position.set(mezcla(9, 0, unir), 0, mezcla(-8, 0, unir) - abre);
    punto.position.set(0, mezcla(34, 0, caer), 0);
    piezas.forEach((p, i) => {
      p.position.x += SALIDA[i][0] * alza[i];
      p.position.y += SALIDA[i][1] * alza[i];
      p.position.z += SALIDA[i][2] * alza[i];
    });
    conjunto.rotation.y = mezcla(-1.25, -0.42, unir) + bajada * 1.2 + mira.x * 0.36 + giro;
    // El sol entra girando y luego acompaña al cursor.
    sol.position.x = -40 - (1 - unir) * 26 + mira.x * 9;
    sol.position.y = 42 - mira.y * 6;
  };

  const cuadro = (ahora) => {
    pendiente = 0;
    if (!visible || !empezada) return;
    inicio ||= ahora;
    const paso = Math.min(0.033, (ahora - (antes || ahora)) / 1000);
    antes = ahora;
    let quieto = true;
    const seguir = (v, m, ritmo) => {
      const n = quieta ? m : v + (m - v) * (1 - Math.exp(-paso * ritmo));
      if (Math.abs(m - n) < 0.0008) return m;
      quieto = false;
      return n;
    };
    bajada = seguir(bajada, meta(), 7);
    mira.x = seguir(mira.x, quieta ? 0 : mira.metaX, 5);
    mira.y = seguir(mira.y, quieta ? 0 : mira.metaY, 5);
    alza.forEach((v, i) => { alza[i] = seguir(v, i === senalada ? 1 : 0, 11); });
    if (!agarre && (giro || impulso)) {
      // Al soltarla vuelve al frente; con un empujón fuerte da antes una vuelta entera.
      const frente = Math.round((giro + impulso * 0.22) / TAU) * TAU;
      if (quieta) giro = impulso = 0;
      else {
        impulso += (-26 * (giro - frente) - 6.5 * impulso) * paso;
        giro += impulso * paso;
        if (Math.abs(giro - frente) < 0.002 && Math.abs(impulso) < 0.01) giro = impulso = 0;
        else quieto = false;
      }
    }
    const seg = (ahora - inicio) / 1000;
    colocar(seg);
    lienzo.style.opacity = String(quieta ? 1 : Math.min(1, seg * 3));
    render.render(escena, camara);
    if (!quieto || (!quieta && seg < 1.8)) pedir();
    else antes = 0;
  };
  const pedir = () => { if (visible && empezada) pendiente ||= requestAnimationFrame(cuadro); };

  const senalar = (i) => {
    if (i === senalada) return;
    senalada = i;
    pedir();
  };
  const avisar = (i) => { if (i !== senalada) { senalar(i); alSenalar(i); } };
  const piezaEn = (e) => {
    const r = lienzo.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    rayo.setFromCamera(cursor, camara);
    const toque = rayo.intersectObjects(piezas, false)[0];
    return toque ? piezas.indexOf(toque.object) : null;
  };

  const mirar = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = caja.getBoundingClientRect();
    mira.metaX = ((e.clientX - r.left) / r.width) * 2 - 1;
    mira.metaY = ((e.clientY - r.top) / r.height) * 2 - 1;
    pedir();
  };
  const salir = () => { mira.metaX = mira.metaY = 0; pedir(); };
  const mover = (e) => {
    if (agarre?.id === e.pointerId) {
      const dx = e.clientX - agarre.x;
      const dt = Math.max(0.008, (e.timeStamp - agarre.t) / 1000);
      agarre.x = e.clientX;
      agarre.t = e.timeStamp;
      agarre.recorrido += Math.abs(dx);
      giro += dx * 0.009;
      impulso = mezcla(impulso, (dx * 0.009) / dt, 0.4);
      if (agarre.recorrido > 6) avisar(null);
      pedir();
    } else if (e.pointerType === "mouse") {
      const i = piezaEn(e);
      lienzo.style.cursor = i === null ? "grab" : "pointer";
      avisar(i);
    }
  };
  const agarrar = (e) => {
    if (e.button) return;
    agarre = { id: e.pointerId, x: e.clientX, t: e.timeStamp, recorrido: 0 };
    impulso = 0;
    lienzo.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") lienzo.style.cursor = "grabbing";
  };
  const soltar = (e) => {
    if (agarre?.id !== e.pointerId) return;
    const toque = agarre.recorrido <= 6;
    if (toque || e.timeStamp - agarre.t > 90) impulso = 0;
    impulso = Math.max(-16, Math.min(16, impulso));
    agarre = null;
    lienzo.style.cursor = "grab";
    if (toque && e.type === "pointerup") {
      const i = piezaEn(e);
      if (e.pointerType !== "mouse") avisar(i);
      else if (i !== null) alPulsar(i);
    }
    pedir();
  };
  // Con el dedo, la pieza tocada se queda señalada hasta tocar otra cosa.
  const dejar = (e) => { if (!agarre && e.pointerType === "mouse") avisar(null); };

  const medir = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = caja;
    const c = caja.getBoundingClientRect();
    const r = hueco.getBoundingClientRect();
    if (!w || !h || !r.width || !r.height) return;
    render.setSize(w, h, false);
    camara.aspect = r.width / r.height;
    const d = ALTO / 2 / Math.tan((camara.fov * Math.PI) / 360);
    camara.position.set(0, OJOS, d);
    camara.lookAt(0, OJOS, 0);
    // La base de la S coincide con la del hueco y el lienzo enseña también lo que hay alrededor.
    camara.setViewOffset(r.width, r.height, c.left - r.left, c.top - r.top + (OJOS - ALTO / 2) * (r.height / ALTO), w, h);
    pedir();
  });
  const ver = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    empezada ||= e.intersectionRatio >= 0.35;
    antes = 0;
    pedir();
  }, { threshold: [0, 0.35] });
  medir.observe(caja);
  medir.observe(hueco);
  ver.observe(caja);
  lienzo.style.cursor = "grab";
  if (!quieta) addEventListener("scroll", pedir, { passive: true });
  caja.addEventListener("pointermove", mirar);
  caja.addEventListener("pointerleave", salir);
  lienzo.addEventListener("pointermove", mover);
  lienzo.addEventListener("pointerdown", agarrar);
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);
  lienzo.addEventListener("pointerleave", dejar);

  const cerrar = () => {
    cancelAnimationFrame(pendiente);
    visible = false;
    removeEventListener("scroll", pedir);
    caja.removeEventListener("pointermove", mirar);
    caja.removeEventListener("pointerleave", salir);
    medir.disconnect();
    ver.disconnect();
    for (const m of [...piezas, fondo]) m.geometry.dispose();
    for (const x of [azul, amarillo, yeso, cristal, entorno, sol]) x.dispose();
    render.dispose();
  };
  return { cerrar, senalar };
}
