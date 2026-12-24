import {
  ACESFilmicToneMapping, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShadowMaterial, Shape, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PIEZA, PUNTO, girar } from "./Marca";

/* La S de Marca.jsx en volumen. Misma luz y mismos materiales que la A de Asturica. */
const FONDO = 6;
const BISEL = 0.22;
const CENTRO = 14;

const suave = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
const mezcla = (a, b, t) => a + (b - a) * t;

function volumen(puntos, fondo) {
  const forma = new Shape();
  puntos.forEach(([x, y], i) => (i ? forma.lineTo(x - CENTRO, 24 - y) : forma.moveTo(x - CENTRO, 24 - y)));
  forma.closePath();
  const g = new ExtrudeGeometry(forma, {
    depth: fondo - 2 * BISEL, bevelEnabled: true, bevelThickness: BISEL, bevelSize: BISEL, bevelOffset: -BISEL, bevelSegments: 4,
  });
  g.translate(0, 0, -(fondo - 2 * BISEL) / 2);
  return g;
}

/** Dibuja solo cuando algo cambia. `quieta` deja la pieza montada, sin movimiento. */
export function crearEscena(lienzo, quieta) {
  const caja = lienzo.parentElement;
  const render = new WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true });
  render.setPixelRatio(Math.min(devicePixelRatio, 2));
  render.toneMapping = ACESFilmicToneMapping;
  render.shadowMap.enabled = true;
  render.shadowMap.type = PCFShadowMap;

  const escena = new Scene();
  const pmrem = new PMREMGenerator(render);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04);
  escena.environment = entorno.texture;
  escena.environmentIntensity = 0.75;
  pmrem.dispose();

  const luz = new DirectionalLight(0xfff4e6, 2.6);
  luz.position.set(-16, 38, 26);
  luz.target.position.set(0, 8, 0);
  luz.castShadow = true;
  luz.shadow.mapSize.set(1024, 1024);
  luz.shadow.radius = 9;
  luz.shadow.bias = -0.0006;
  luz.shadow.normalBias = 0.05;
  Object.assign(luz.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 100 });
  escena.add(luz, luz.target);

  const grafito = new MeshPhysicalMaterial({ color: 0x2b2d31, roughness: 0.46, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const piedra = new MeshPhysicalMaterial({ color: 0xe6c3b4, roughness: 0.7, metalness: 0 });
  const arriba = new Mesh(volumen(PIEZA, FONDO), grafito);
  const abajo = new Mesh(volumen(girar(PIEZA), FONDO), grafito);
  const punto = new Mesh(volumen(PUNTO, 4.6), piedra);
  const conjunto = new Group();
  for (const m of [arriba, abajo, punto]) { m.castShadow = m.receiveShadow = true; conjunto.add(m); }
  const suelo = new Mesh(new PlaneGeometry(200, 200), new ShadowMaterial({ opacity: 0.16 }));
  suelo.rotation.x = -Math.PI / 2;
  suelo.receiveShadow = true;
  escena.add(conjunto, suelo);

  const camara = new PerspectiveCamera(24, 1, 1, 300);
  let inicio = 0;
  let bajada = 0;
  let visible = false;
  let empezada = quieta;
  let pendiente = 0;
  let antes = 0;

  /* De 0 a 1 según se baja: 0 arriba del todo, 1 cuando la pieza sale de la pantalla. */
  const meta = () => (quieta ? 0 : Math.min(1, Math.max(0, scrollY / (caja.getBoundingClientRect().bottom + scrollY))));

  const colocar = (seg) => {
    const unir = quieta ? 1 : suave(seg / 1.5);
    const caer = quieta ? 1 : suave((seg - 0.75) / 0.9);
    const abre = bajada * 3.4;
    arriba.position.set(mezcla(-9, 0, unir), 0, mezcla(16, 0, unir) + abre);
    abajo.position.set(mezcla(9, 0, unir), 0, mezcla(-16, 0, unir) - abre);
    punto.position.y = mezcla(26, 0, caer);
    conjunto.rotation.y = mezcla(-1.25, -0.5, unir) + bajada * 1.2;
  };

  const cuadro = (ahora) => {
    pendiente = 0;
    if (!visible || !empezada) return;
    inicio ||= ahora;
    const paso = Math.min(0.05, (ahora - (antes || ahora)) / 1000);
    antes = ahora;
    const m = meta();
    bajada += (m - bajada) * (1 - Math.exp(-paso * 7));
    if (Math.abs(m - bajada) < 0.0005) bajada = m;
    const seg = (ahora - inicio) / 1000;
    colocar(seg);
    lienzo.style.opacity = String(quieta ? 1 : Math.min(1, seg * 3));
    render.render(escena, camara);
    if (!quieta && (seg < 1.8 || bajada !== m)) pedir();
    else antes = 0;
  };
  const pedir = () => { if (visible && empezada) pendiente ||= requestAnimationFrame(cuadro); };

  const medir = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = caja;
    if (!w || !h) return;
    render.setSize(w, h, false);
    camara.aspect = w / h;
    const d = Math.max(32, 35 / camara.aspect) / 2 / Math.tan((camara.fov * Math.PI) / 360);
    camara.position.set(0, 11 + d * 0.2, d);
    camara.lookAt(0, 11, 0);
    camara.updateProjectionMatrix();
    pedir();
  });
  const ver = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    empezada ||= e.intersectionRatio >= 0.35;
    antes = 0;
    pedir();
  }, { threshold: [0, 0.35] });
  medir.observe(caja);
  ver.observe(caja);
  if (!quieta) addEventListener("scroll", pedir, { passive: true });

  return () => {
    cancelAnimationFrame(pendiente);
    removeEventListener("scroll", pedir);
    medir.disconnect();
    ver.disconnect();
    for (const m of [arriba, abajo, punto, suelo]) m.geometry.dispose();
    grafito.dispose(); piedra.dispose(); suelo.material.dispose(); entorno.dispose();
    render.dispose();
  };
}
