/**
 * Cena do espaço: estrelas, Terra (dia, noite, oceano e relevo) e atmosfera.
 *
 * A rolagem conduz a câmera em três momentos:
 *  1. Abertura: a Terra gira sozinha à direita; arrastar gira com inércia.
 *  2. Mapa: a Terra cresce, mergulha em Paulínia e depois abre o quadro para mostrar os pins.
 *  3. Saída: a Terra sobe e sai de cena; ficam as estrelas.
 *
 * Os pins são botões HTML (acessíveis por teclado) posicionados a cada quadro pela projeção 3D.
 */
import * as THREE from "three";

interface Place {
  id: string;
  lat: number;
  lng: number;
}

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Trecho [a, b] de um progresso 0–1, já suavizado. */
const span = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)));

/** Mesma convenção da textura equirretangular numa SphereGeometry. */
function latLngToVec(lat: number, lng: number, r = 1) {
  const phi = (90 - lat) * DEG;
  const theta = (lng + 180) * DEG;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/** Rotação (Euler XYZ) que deixa lat/lng de frente para a câmera. */
const facing = (lat: number, lng: number) => ({ x: lat * DEG, y: Math.PI / 2 - (lng + 180) * DEG });

/** Mesmo ângulo, na volta mais próxima de `ref` (evita a Terra dar voltas inteiras). */
const nearestTurn = (angle: number, ref: number) => angle + TAU * Math.round((ref - angle) / TAU);

const earthVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const earthFragment = /* glsl */ `
  uniform sampler2D uDay;
  uniform sampler2D uNight;
  uniform sampler2D uWater;
  uniform sampler2D uBump;
  uniform vec3 uSun;
  uniform float uTexel;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    // Relevo: inclina a normal pela variação da altura.
    float h  = texture2D(uBump, vUv).r;
    float hx = texture2D(uBump, vUv + vec2(uTexel, 0.0)).r;
    float hy = texture2D(uBump, vUv + vec2(0.0, uTexel)).r;
    vec3 n = normalize(vNormalW);
    vec3 t = normalize(cross(vec3(0.0, 1.0, 0.0), n) + 1e-4);
    vec3 b = cross(n, t);
    n = normalize(n - (t * (hx - h) + b * (hy - h)) * 2.2);

    float sunDot = dot(n, uSun);
    float dayMix = smoothstep(-0.18, 0.28, sunDot);

    vec3 day = texture2D(uDay, vUv).rgb;
    day = pow(day, vec3(0.92)) * 1.08;
    // Só as luzes das cidades: o fundo azulado da textura noturna vira preto.
    vec3 nightTex = texture2D(uNight, vUv).rgb;
    float lights = smoothstep(0.16, 0.7, dot(nightTex, vec3(0.3, 0.55, 0.15)));
    vec3 night = vec3(1.0, 0.72, 0.42) * lights * 1.25 + day * 0.025;

    vec3 color = mix(night, day * (0.3 + 0.95 * sqrt(clamp(sunDot, 0.0, 1.0))), dayMix);

    // Brilho do sol só no oceano.
    float water = texture2D(uWater, vUv).r;
    vec3 halfV = normalize(uSun + vViewDir);
    float spec = pow(max(dot(normalize(vNormalW), halfV), 0.0), 110.0) * water * dayMix;
    color += vec3(1.0, 0.92, 0.78) * spec * 0.35;

    // Borda azulada (atmosfera vista de lado).
    float fres = pow(1.0 - max(dot(normalize(vNormalW), vViewDir), 0.0), 3.0);
    color += vec3(0.32, 0.58, 1.0) * fres * (0.25 + 0.75 * dayMix);

    // Faixa alaranjada no terminador.
    float dusk = smoothstep(-0.25, 0.0, sunDot) * (1.0 - smoothstep(0.0, 0.25, sunDot));
    color += vec3(1.0, 0.38, 0.12) * dusk * 0.06;

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const atmoVertex = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    vNormalV = normalize(normalMatrix * normal);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmoFragment = /* glsl */ `
  uniform vec3 uSun;
  uniform float uOpacity;
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    // Lado de trás da esfera maior: mais forte rente à borda da Terra, some para fora.
    // d vai de 0 (borda de fora) a ~0.5 (rente à Terra, raio 1/1.16).
    float d = clamp(-vNormalV.z / 0.5, 0.0, 1.0);
    float i = pow(d, 2.6);
    float lit = 0.25 + 0.75 * smoothstep(-0.4, 0.5, dot(vNormalW, uSun));
    gl_FragColor = vec4(vec3(0.3, 0.6, 1.0) * i * lit * 1.3 * uOpacity, 1.0);
    #include <colorspace_fragment>
  }
`;

const starVertex = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixel;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aSeed * 1.8) + aSeed * 40.0);
    vAlpha = tw * (0.35 + aSeed * 0.65);
    gl_PointSize = aSize * uPixel * (300.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const starFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(0.86, 0.9, 1.0), a * a * vAlpha);
  }
`;

export interface GlobeOptions {
  canvas: HTMLCanvasElement;
  textures: { day: string; night: string; water: string; bump: string };
  places: Place[];
  /** Onde a Terra para no fim do voo (Paulínia). */
  focus: { lat: number; lng: number };
  /** Centro do quadro aberto, para caberem todos os pins. */
  frame: { lat: number; lng: number };
  /** Elemento que recebe o arraste na abertura. */
  dragArea: HTMLElement;
  /** Seções que marcam os momentos da rolagem. */
  sections: { hero: HTMLElement; map: HTMLElement };
  pins: Map<string, HTMLElement>;
  /** Avisa quando o mapa sai do quadro original (para mostrar "voltar a Paulínia"). */
  onMapMoved?: (moved: boolean) => void;
  /** Leitura de coordenadas no HUD. */
  onReadout?: (lat: number, lng: number) => void;
}

export function startGlobe(o: GlobeOptions) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = matchMedia("(max-width: 51.24rem)");

  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  camera.position.set(0, 0, 5.4);

  // Estrelas
  const STARS = 5200;
  const starPos = new Float32Array(STARS * 3);
  const starSize = new Float32Array(STARS);
  const starSeed = new Float32Array(STARS);
  for (let i = 0; i < STARS; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(40 + Math.random() * 50);
    starPos.set([v.x, v.y, v.z], i * 3);
    const big = Math.random() < 0.04;
    starSize[i] = big ? 2.2 + Math.random() * 1.8 : 0.6 + Math.random() * 1.1;
    starSeed[i] = Math.random();
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSize, 1));
  starGeo.setAttribute("aSeed", new THREE.BufferAttribute(starSeed, 1));
  const starMat = new THREE.ShaderMaterial({
    vertexShader: starVertex,
    fragmentShader: starFragment,
    uniforms: { uTime: { value: 0 }, uPixel: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Terra
  const loader = new THREE.TextureLoader();
  const load = (url: string, srgb = false) => {
    const t = loader.load(url, () => o.canvas.classList.add("is-ready"));
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const sun = new THREE.Vector3(-1.4, 0.55, 1.1).normalize();
  const earthMat = new THREE.ShaderMaterial({
    vertexShader: earthVertex,
    fragmentShader: earthFragment,
    uniforms: {
      uDay: { value: load(o.textures.day, true) },
      uNight: { value: load(o.textures.night, true) },
      uWater: { value: load(o.textures.water) },
      uBump: { value: load(o.textures.bump) },
      uSun: { value: sun },
      uTexel: { value: 1 / 2048 },
    },
  });
  const globe = new THREE.Group();
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 128), earthMat);
  globe.add(earth);

  const atmoMat = new THREE.ShaderMaterial({
    vertexShader: atmoVertex,
    fragmentShader: atmoFragment,
    uniforms: { uSun: { value: sun }, uOpacity: { value: 1 } },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.16, 96, 96), atmoMat);
  scene.add(globe, atmo);

  // Pontos dos pins na superfície (só para projetar).
  const anchors = o.places.map((p) => ({ id: p.id, local: latLngToVec(p.lat, p.lng, 1.005) }));

  // Giro livre da abertura (gira sozinho) e giro do mapa (deslocamento sobre o quadro dos pins).
  const free = { x: 0.32, y: facing(10, -40).y, vx: 0, vy: 0 };
  const look = { x: 0, y: 0, vx: 0, vy: 0 };
  const AUTO = reduce ? 0 : 0.045;
  type Spin = typeof free;
  let spin: Spin | null = null;
  let grabbed: HTMLElement | null = null;
  let last = { x: 0, y: 0, t: 0 };
  // Inclinação máxima: na abertura, pouca; no mapa, dá para ver os polos.
  const tiltLimit = (s: Spin) => (s === free ? 0.9 : 1.3);

  const isInteractive = (el: EventTarget | null) =>
    el instanceof Element && !!el.closest("a, button, dialog, input, .panel-card");
  /** Qual giro a área controla agora (null quando a Terra não está em cena para ela). */
  const spinFor = (area: HTMLElement): Spin | null => {
    if (area === o.dragArea) return heroWeight() >= 0.5 ? free : null;
    // No celular o mapa é só fundo: ele se mexe quando a pessoa toca numa empresa, não no arrasto.
    if (narrow.matches) return null;
    return mapActive() ? look : null;
  };

  [o.dragArea, o.sections.map].forEach((area) => {
    area.addEventListener("pointerdown", (e) => {
      const target = spinFor(area);
      if (!target || isInteractive(e.target)) return;
      spin = target;
      grabbed = area;
      last = { x: e.clientX, y: e.clientY, t: performance.now() };
      area.setPointerCapture(e.pointerId);
      document.documentElement.classList.add("is-dragging");
    });
    area.addEventListener("pointermove", (e) => {
      if (!spin || grabbed !== area) return;
      const now = performance.now();
      const dt = Math.max(8, now - last.t) / 1000;
      // No mapa a Terra está mais perto: o mesmo gesto gira menos.
      const gain = spin === free ? 1 : 0.55;
      const dx = ((e.clientX - last.x) / innerHeight) * 3.2 * gain;
      const dy = ((e.clientY - last.y) / innerHeight) * 2.4 * gain;
      spin.y += dx;
      spin.x = clamp(spin.x + dy, -tiltLimit(spin), tiltLimit(spin));
      // Velocidade do gesto vira inércia: arrastar rápido gira rápido.
      spin.vy = lerp(spin.vy, dx / dt, 0.5);
      spin.vx = lerp(spin.vx, dy / dt, 0.5);
      last = { x: e.clientX, y: e.clientY, t: now };
    });
    const endDrag = (e: PointerEvent) => {
      if (grabbed !== area) return;
      spin = null;
      grabbed = null;
      document.documentElement.classList.remove("is-dragging");
      if (area.hasPointerCapture(e.pointerId)) area.releasePointerCapture(e.pointerId);
    };
    area.addEventListener("pointerup", endDrag);
    area.addEventListener("pointercancel", endDrag);

    // Teclado: setas giram quando a área está em foco.
    area.addEventListener("keydown", (e) => {
      const k = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      const target = spinFor(area);
      if (!k || !target || isInteractive(e.target)) return;
      e.preventDefault();
      target.vy += k[1] * 1.6;
      target.vx += k[0] * 0.8;
    });
  });

  // Zoom do mapa: 0 quadro aberto → 1 perto de um lugar.
  let zoom = 0;
  let zoomS = 0;
  /**
   * Viagem até um lugar, como num app de mapas: afasta, gira e aproxima.
   * `dip` é quanto a câmera recua no meio do caminho (maior quanto mais longe).
   */
  let trip: { fx: number; fy: number; tx: number; ty: number; fz: number; tz: number; dip: number; t: number; dur: number } | null = null;
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const travel = (tx: number, ty: number, tz: number) => {
    look.vx = look.vy = 0;
    const dist = Math.hypot(tx - look.x, ty - look.y);
    zoom = tz;
    trip = {
      fx: look.x,
      fy: look.y,
      tx,
      ty,
      fz: zoomS,
      tz,
      dip: tz > 0 ? clamp(0.25 + dist * 0.9, 0.25, 0.85) : 0,
      t: 0,
      dur: reduce ? 0.01 : clamp(1.1 + dist * 0.8, 1.1, 2.2),
    };
  };

  /** Volta o mapa para o quadro dos pins, com animação. */
  const recenter = () => {
    look.y -= TAU * Math.round(look.y / TAU);
    travel(0, 0, 0);
  };

  /** Gira até o lugar ficar no centro da Terra e aproxima. */
  const focusOn = (id: string) => {
    const p = o.places.find((pl) => pl.id === id);
    if (!p) return;
    const r = facing(p.lat, p.lng);
    travel(r.x - frameRot.x, nearestTurn(r.y - frameRot.y, look.y), 1);
  };

  // Progresso da rolagem
  let fly = 0; // 0 abertura → 1 quadro dos pins
  let leave = 0; // 0 mapa em cena → 1 Terra fora
  let flyS = 0;
  let leaveS = 0;
  const readScroll = () => {
    const vh = innerHeight;
    const hero = o.sections.hero.getBoundingClientRect();
    const map = o.sections.map.getBoundingClientRect();
    // Voo: termina um pouco antes de o mapa encostar no topo da tela, para que o link
    // "Por onde passei" (que para exatamente ali) já mostre o quadro aberto e o zoom funcione.
    fly = clamp(-hero.top / (hero.height * 0.92));
    // Saída: só quando o painel do mapa (preso) começa a sair da tela.
    leave = clamp((vh - map.bottom) / (vh * 0.7));
  };
  const heroWeight = () => 1 - span(flyS, 0, 0.2);
  const mapActive = () => flyS > 0.85 && leaveS < 0.3;

  // Tamanho e layout
  let wide = true;
  const resize = () => {
    const w = o.canvas.clientWidth;
    const h = o.canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    starMat.uniforms.uPixel.value = dpr;
    wide = w / h > 1.05 && w >= 820;
  };
  new ResizeObserver(resize).observe(o.canvas);
  resize();

  const focusRot = facing(o.focus.lat, o.focus.lng);
  const frameRot = facing(o.frame.lat, o.frame.lng);
  // Maior distância angular entre o centro do quadro e um pin (com folga para a etiqueta).
  const frameVec = latLngToVec(o.frame.lat, o.frame.lng);
  const spread = Math.min(1.3, Math.max(...o.places.map((p) => frameVec.angleTo(latLngToVec(p.lat, p.lng)))) + 0.12);
  const tmp = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const clock = new THREE.Clock();
  let raf = 0;
  let readoutT = 0;

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    readScroll();

    const k = reduce ? 1 : 1 - Math.pow(0.0015, dt);
    flyS = lerp(flyS, fly, k);
    leaveS = lerp(leaveS, leave, k);

    // Giro livre com inércia
    if (spin !== free) {
      free.y += (free.vy + AUTO) * dt;
      free.x = clamp(free.x + free.vx * dt, -0.9, 0.9);
      const damp = Math.pow(0.12, dt);
      free.vy *= damp;
      free.vx *= damp;
      // Volta devagar para a inclinação de repouso.
      free.x = lerp(free.x, 0.32, 1 - Math.pow(0.6, dt));
    }
    if (spin !== look) {
      look.y += look.vy * dt;
      look.x = clamp(look.x + look.vx * dt, -1.3, 1.3);
      const damp = Math.pow(0.12, dt);
      look.vy *= damp;
      look.vx *= damp;
    }
    if (spin === look) trip = null; // arrastar cancela a viagem
    if (trip) {
      trip.t = Math.min(1, trip.t + dt / trip.dur);
      const e = easeInOut(trip.t);
      look.x = lerp(trip.fx, trip.tx, e);
      look.y = lerp(trip.fy, trip.ty, e);
      zoomS = clamp(lerp(trip.fz, trip.tz, e) - trip.dip * Math.sin(Math.PI * trip.t), -0.35, 1);
      if (trip.t >= 1) trip = null;
    } else {
      zoomS = lerp(zoomS, zoom, 1 - Math.pow(0.03, dt));
    }
    o.onMapMoved?.(Math.abs(look.x) + Math.abs(nearestTurn(look.y, 0)) > 0.08 || zoomS > 0.05);

    // Momento 2: mergulho em Paulínia (0.15–0.65) e abertura do quadro (0.65–1).
    const dive = span(flyS, 0.12, 0.62);
    const open = span(flyS, 0.62, 1);
    const fy = nearestTurn(focusRot.y, free.y);
    // No mapa, o giro do usuário soma ao quadro dos pins (a Terra não sai do lugar).
    const ry = lerp(lerp(free.y, fy, dive), nearestTurn(frameRot.y, fy) + look.y, open);
    const rx = clamp(lerp(lerp(free.x, focusRot.x, dive), frameRot.x + look.x, open), -1.45, 1.45);
    globe.rotation.set(rx, ry, 0);

    // Posição e distância: abertura à direita → perto em Paulínia → quadro aberto à esquerda.
    // Em tela estreita a distância sai da largura visível; a Terra fica na metade de cima no mapa.
    const tanH = Math.tan((camera.fov * DEG) / 2);
    const fitW = (halfWidth: number) => halfWidth / (tanH * camera.aspect);
    const heroZ = wide ? 5.4 : Math.max(6.6, fitW(1.25));
    const diveZ = wide ? 2.1 : Math.max(2.6, fitW(0.55));
    // Afasta o bastante para caberem todos os pins (ângulo do pin mais distante do centro do quadro).
    const fitAll = (share: number) => Math.sin(spread) / (tanH * share) + Math.cos(spread);
    const mapZOpen = wide ? Math.max(3.3, fitAll(0.62)) : Math.max(4.6, fitW(0.95), fitAll(0.5));
    const focusZ = wide ? 2.15 : Math.max(2.9, fitW(0.55));
    const mapZ = lerp(mapZOpen, focusZ, zoomS);
    const cz = lerp(lerp(heroZ, diveZ, dive), mapZ, open);

    // Onde o "assunto" aparece na tela (fração da meia-largura/altura, -1 a 1):
    //  - abertura: a Terra inteira à direita (ou embaixo, no celular);
    //  - mergulho, mapa e zoom: no meio da área livre à esquerda do painel (ou na metade de cima).
    // O assunto é o centro da Terra no quadro aberto e o ponto da superfície de frente para a câmera
    // no mergulho e no zoom; esse ponto está 1 unidade mais perto, por isso a profundidade "d".
    const sx = wide ? lerp(0.35, -0.38, dive) : 0;
    const sy = wide ? 0 : lerp(-0.42, 0.5, dive);
    const d = lerp(lerp(0, 1, dive), Math.max(0, zoomS), open);
    const gx = sx * (cz - d) * tanH * camera.aspect;
    let gy = sy * (cz - d) * tanH;

    // Momento 3: a Terra sobe e sai.
    const out = span(leaveS, 0, 1);
    gy += out * 3.4;
    globe.position.set(gx - out * 0.4, gy, 0);
    atmo.position.copy(globe.position);
    atmoMat.uniforms.uOpacity.value = 1 - out;
    camera.position.set(0, 0, cz + out * 0.8);
    camera.lookAt(0, 0, 0);
    globe.visible = atmo.visible = out < 0.999;

    // Estrelas: parallax lento com o tempo e a rolagem.
    stars.rotation.y = t * 0.004 + flyS * 0.25 + leaveS * 0.35;
    stars.rotation.x = flyS * 0.08 + leaveS * 0.12;
    starMat.uniforms.uTime.value = reduce ? 0 : t;

    renderer.render(scene, camera);

    // Pins: aparecem no fim do mergulho, um a um, e somem na saída.
    globe.updateMatrixWorld();
    camera.getWorldDirection(camDir);
    const w = o.canvas.clientWidth;
    const h = o.canvas.clientHeight;
    anchors.forEach((a, i) => {
      const el = o.pins.get(a.id);
      if (!el) return;
      tmp.copy(a.local).applyMatrix4(globe.matrixWorld);
      const normal = tmp.clone().sub(globe.position).normalize();
      const toCam = camera.position.clone().sub(tmp).normalize();
      const front = normal.dot(toCam);
      const reveal = span(flyS, 0.55 + i * 0.05, 0.75 + i * 0.05) * (1 - span(leaveS, 0, 0.45));
      const vis = reveal * clamp((front - 0.05) * 6);
      tmp.project(camera);
      el.style.transform = `translate3d(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px, 0)`;
      el.style.opacity = vis.toFixed(3);
      const on = vis > 0.4;
      if (el.dataset.on !== String(on)) {
        el.dataset.on = String(on);
        el.tabIndex = on ? 0 : -1;
        el.setAttribute("aria-hidden", String(!on));
      }
    });

    // Leitura de coordenadas do centro da Terra visível.
    readoutT += dt;
    if (o.onReadout && readoutT > 0.1) {
      readoutT = 0;
      const lat = rx / DEG;
      let lng = (Math.PI / 2 - ry) / DEG - 180;
      lng = ((((lng + 180) % 360) + 360) % 360) - 180;
      o.onReadout(lat, lng);
    }
  };

  const onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else {
      clock.getDelta();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frame);
  return { recenter, focusOn };
}
