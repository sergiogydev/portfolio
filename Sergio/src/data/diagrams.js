/*
 * Diagramas de arquitectura de los proyectos. Todo lo que aparece sale de
 * projects.js; no hay componentes ni flujos que no estén descritos allí.
 * Coordenadas en un viewBox de 440 de ancho.
 */

export const codecoachDiagram = {
  id: "codecoach",
  title: "Arquitectura de CodeCoach",
  desc: "El frontend en React habla con el backend Spring Boot mediante JWT. El backend se divide en cinco módulos (usuarios, cursos, ejercicios, entregas y workspaces) y usa PostgreSQL con Flyway. El módulo de IA es un servicio FastAPI independiente que usa DeepSeek.",
  viewBox: "0 0 440 412",
  groups: [
    { x: 20, y: 124, w: 400, h: 156, label: "Backend", sub: "Java 17 · Spring Boot 4" },
  ],
  nodes: [
    { x: 20, y: 16, w: 400, h: 60, label: "Frontend", sub: "React 19 · TypeScript · TanStack Query" },
    { x: 36, y: 178, w: 118, h: 40, label: "usuarios" },
    { x: 161, y: 178, w: 118, h: 40, label: "cursos" },
    { x: 286, y: 178, w: 118, h: 40, label: "ejercicios" },
    { x: 36, y: 226, w: 118, h: 40, label: "entregas" },
    { x: 161, y: 226, w: 118, h: 40, label: "workspaces" },
    { x: 20, y: 332, w: 190, h: 64, label: "PostgreSQL", sub: "Esquema con Flyway" },
    { x: 230, y: 332, w: 190, h: 64, label: "Servicio de IA", sub: "FastAPI · DeepSeek" },
  ],
  notes: [{ x: 286, y: 252, text: "Se hablan solo", text2: "por su capa Service" }],
  edges: [
    { d: "M220 76 V124", label: "JWT", lx: 232, ly: 104 },
    { d: "M115 280 V332" },
    { d: "M325 280 V332" },
  ],
};

export const sueldinDiagram = {
  id: "sueldin",
  title: "Arquitectura de Sueldin",
  desc: "Un script idempotente importa el Excel original. Dentro de un docker-compose, el frontend React con TypeScript habla con la API FastAPI, que usa DeepSeek para la parte de IA y guarda cuentas, categorías y movimientos en PostgreSQL.",
  viewBox: "0 0 440 468",
  groups: [
    { x: 20, y: 124, w: 400, h: 332, label: "docker-compose" },
  ],
  nodes: [
    { x: 20, y: 8, w: 400, h: 60, label: "Excel original", sub: "La hoja de cálculo que sustituye la app" },
    { x: 40, y: 164, w: 360, h: 60, label: "Frontend", sub: "React · TypeScript · Vite" },
    { x: 40, y: 262, w: 360, h: 72, label: "API", sub: "FastAPI · SQLAlchemy 2 · IA con DeepSeek" },
    { x: 40, y: 372, w: 360, h: 64, label: "PostgreSQL", sub: "Cuentas · categorías · movimientos" },
  ],
  edges: [
    { d: "M220 68 V124", label: "script idempotente", lx: 232, ly: 102 },
    { d: "M220 224 V262" },
    { d: "M220 334 V372", label: "Alembic", lx: 232, ly: 358 },
  ],
};

export const docspilotDiagram = {
  id: "docspilot",
  title: "Diseño de DocsPilot",
  desc: "La documentación de FastAPI se limpia, se trocea y se convierte en embeddings que se guardan en PostgreSQL con pgvector. Cada pregunta recupera los fragmentos más parecidos, el modelo de lenguaje redacta la respuesta y el código valida las citas antes de devolverla.",
  viewBox: "0 0 440 468",
  groups: [{ x: 20, y: 228, w: 400, h: 224, label: "Consulta" }],
  nodes: [
    { x: 20, y: 16, w: 400, h: 60, label: "Ingesta", sub: "Limpieza · chunking · embeddings" },
    { x: 20, y: 124, w: 400, h: 60, label: "PostgreSQL", sub: "Fragmentos y vectores con pgvector" },
    { x: 40, y: 272, w: 360, h: 48, label: "Recuperación y umbral" },
    { x: 40, y: 344, w: 170, h: 88, label: "LLM", sub: "Ollama en local" },
    { x: 230, y: 344, w: 170, h: 88, label: "Validación", sub: "Las citas existen" },
  ],
  edges: [
    { d: "M220 76 V124" },
    { d: "M220 184 V228", label: "fragmentos parecidos", lx: 232, ly: 211 },
    { d: "M125 320 V344" },
    { d: "M210 388 H230" },
  ],
};

export const diagramById = {
  codecoach: codecoachDiagram,
  sueldin: sueldinDiagram,
  docspilot: docspilotDiagram,
};
