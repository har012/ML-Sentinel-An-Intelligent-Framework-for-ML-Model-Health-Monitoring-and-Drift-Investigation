import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import './machine.css';

const TAU = Math.PI * 2;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

// Broad studio light strips give the turned metal surfaces something to reflect.
function studioReflection() {
  const width = 128;
  const height = 64;
  const pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const v = y / height;
      const strip = (center, spread) => Math.exp(-Math.pow((u - center) / spread, 2));
      const white = (strip(0.19, 0.055) + strip(0.78, 0.027)) * Math.sin(Math.PI * v);
      const cyan = strip(0.54, 0.083) * Math.sin(Math.PI * v) ** 2;
      const base = 12 + 32 * v;
      const offset = 4 * (y * width + x);
      pixels[offset] = Math.min(255, base + white * 210 + cyan * 26);
      pixels[offset + 1] = Math.min(255, base + white * 218 + cyan * 110);
      pixels[offset + 2] = Math.min(255, base + 7 + white * 223 + cyan * 139);
      pixels[offset + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(pixels, width, height);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function flutedTool() {
  const segments = 84;
  const levels = 16;
  const positions = [];
  const indices = [];
  for (let j = 0; j <= levels; j++) {
    const t = j / levels;
    for (let i = 0; i <= segments; i++) {
      const a = (TAU * i) / segments;
      const flute = (0.5 + 0.5 * Math.cos(3 * (a - 2.25 * t))) ** 0.7;
      const radius = 0.075 + 0.071 * flute;
      positions.push(radius * Math.cos(a), -1.81 + 0.59 * t, radius * Math.sin(a));
      if (j < levels && i < segments) {
        const k = j * (segments + 1) + i;
        indices.push(k, k + segments + 1, k + 1, k + 1, k + segments + 1, k + segments + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeMachine() {
  const assembly = new THREE.Group();
  const rotor = new THREE.Group();
  assembly.add(rotor);
  const metal = (color, metalness = 0.75, roughness = 0.32) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const blue = metal(0x35556a, 0.68, 0.37);
  const graphite = metal(0x263542, 0.65, 0.32);
  const black = metal(0x0d1c26, 0.42, 0.44);
  const aluminum = metal(0xadc0c7, 0.92, 0.26);
  const gunmetal = metal(0x5d7581, 0.84, 0.3);
  const polished = metal(0xdce4e4, 0.93, 0.19);
  const carbide = metal(0x879fa6, 0.89, 0.25);
  const lamp = new THREE.MeshStandardMaterial({
    color: 0x46d7c1,
    emissive: 0x23b5a7,
    emissiveIntensity: 0.8,
    roughness: 0.32,
  });
  function part(geometry, material, x, y, z, group = assembly) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }
  function box(width, height, depth, radius, material, x, y, z) {
    return part(new RoundedBoxGeometry(width, height, depth, 2, radius), material, x, y, z);
  }
  function cylinder(top, bottom, height, material, y, sides = 56, group = assembly) {
    return part(new THREE.CylinderGeometry(top, bottom, height, sides), material, 0, y, 0, group);
  }
  function turned(profile, material, group = assembly) {
    const points = profile.map(([r, y]) => new THREE.Vector2(r, y));
    return part(new THREE.LatheGeometry(points, 80), material, 0, 0, 0, group);
  }

  // Motor casting, cooling fins and brushed end plates.
  box(1.26, 1.47, 1.23, 0.13, blue, 0, 0.8, 0);
  box(1.35, 0.14, 1.31, 0.072, gunmetal, 0, 1.53, 0);
  box(1.27, 0.083, 1.25, 0.055, black, 0, 1.62, 0);
  box(1.24, 0.115, 1.19, 0.065, graphite, 0, 1.69, 0);
  box(1.45, 0.15, 1.39, 0.083, aluminum, 0, 0.085, 0);
  box(1.41, 0.075, 1.35, 0.052, graphite, 0, -0.018, 0);
  const finShape = new RoundedBoxGeometry(0.095, 0.059, 1.01, 2, 0.022);
  for (let n = 0; n < 9; n++) {
    for (const side of [-1, 1]) part(finShape, gunmetal, side * 0.64, 0.27 + n * 0.132, -0.048);
  }

  // Recessed front inspection cover with four socket-head fasteners.
  box(0.99, 1.09, 0.065, 0.075, black, 0, 0.83, 0.614);
  box(0.92, 1.02, 0.07, 0.066, blue, 0, 0.83, 0.653);
  const boltShape = new THREE.CylinderGeometry(0.055, 0.055, 0.032, 14);
  const socketShape = new THREE.CylinderGeometry(0.029, 0.029, 0.009, 6);
  for (const x of [-0.373, 0.373]) {
    for (const y of [0.416, 1.24]) {
      part(boltShape, aluminum, x, y, 0.694).rotation.x = Math.PI / 2;
      part(socketShape, black, x, y, 0.713).rotation.x = Math.PI / 2;
    }
  }
  const slit = new RoundedBoxGeometry(0.43, 0.025, 0.022, 2, 0.009);
  for (let n = 0; n < 5; n++) part(slit, black, 0, 0.55 + n * 0.079, 0.695);
  box(0.29, 0.056, 0.026, 0.015, lamp, 0, 1.074, 0.699);
  for (const x of [-0.49, 0.49]) {
    for (const z of [-0.46, 0.46]) part(boltShape, polished, x, 1.764, z);
  }

  // Machined cable gland with a short, curved supply lead.
  cylinder(0.31, 0.34, 0.11, gunmetal, 1.785, 8);
  cylinder(0.2, 0.23, 0.15, aluminum, 1.9);
  cylinder(0.165, 0.185, 0.095, black, 2.002);
  const leadPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.03, 0),
    new THREE.Vector3(0, 2.17, -0.06),
    new THREE.Vector3(0.17, 2.25, -0.32),
    new THREE.Vector3(0.46, 2.17, -0.6),
    new THREE.Vector3(0.58, 1.87, -0.71),
  ]);
  part(new THREE.TubeGeometry(leadPath, 28, 0.072, 10, false), graphite, 0, 0, 0);

  turned(
    [
      [0, -0.52],
      [0.39, -0.52],
      [0.49, -0.465],
      [0.49, -0.4],
      [0.55, -0.375],
      [0.55, -0.21],
      [0.61, -0.19],
      [0.61, -0.09],
      [0.55, -0.055],
      [0, -0.055],
    ],
    aluminum,
  );
  cylinder(0.58, 0.58, 0.044, black, -0.196);
  cylinder(0.49, 0.49, 0.032, gunmetal, -0.425);
  turned(
    [
      [0, -0.91],
      [0.267, -0.91],
      [0.283, -0.84],
      [0.34, -0.8],
      [0.34, -0.73],
      [0.38, -0.7],
      [0.41, -0.55],
      [0.4, -0.51],
      [0, -0.51],
    ],
    polished,
    rotor,
  );
  cylinder(0.355, 0.355, 0.042, graphite, -0.754, 60, rotor);
  cylinder(0.32, 0.32, 0.21, gunmetal, -0.962, 12, rotor);
  cylinder(0.3, 0.25, 0.073, graphite, -1.099, 12, rotor);
  cylinder(0.172, 0.164, 0.13, aluminum, -1.193, 40, rotor);
  const notch = new THREE.BoxGeometry(0.032, 0.106, 0.044);
  for (let i = 0; i < 6; i++) {
    const angle = (i * TAU) / 6 + Math.PI / 12;
    const slot = part(
      notch,
      black,
      0.305 * Math.sin(angle),
      -0.972,
      0.305 * Math.cos(angle),
      rotor,
    );
    slot.rotation.y = angle;
  }
  part(flutedTool(), carbide, 0, 0, 0, rotor);
  cylinder(0.12, 0.1, 0.028, carbide, -1.817, 24, rotor);
  return { assembly, rotor, lamp };
}

function createScene(canvas, context) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.23;
  const scene = new THREE.Scene();
  const reflection = studioReflection();
  scene.environment = reflection;
  const camera = new THREE.OrthographicCamera(-3, 3, 2.3, -2.3, 0.1, 40);
  camera.position.set(3.5, 2.05, 6.5);
  camera.lookAt(0, 0.1, 0);
  const { assembly, rotor, lamp } = makeMachine();
  scene.add(assembly);
  const key = new THREE.DirectionalLight(0xf0fcff, 3.9);
  key.position.set(-3, 6, 6);
  const edge = new THREE.DirectionalLight(0x70eff2, 3.15);
  edge.position.set(3, 2, -3);
  const fill = new THREE.DirectionalLight(0xdeecff, 1.45);
  fill.position.set(5, 1, 4);
  scene.add(key, edge, fill, new THREE.HemisphereLight(0xb9dce7, 0x294759, 1.25));

  const grid = new THREE.GridHelper(10, 20, 0x33777e, 0x347179);
  grid.position.y = -1.88;
  grid.material.transparent = true;
  grid.material.opacity = 0.21;
  grid.material.depthWrite = false;
  scene.add(grid);
  const idleColor = new THREE.Color(0x4ce1cf);
  const hotColor = new THREE.Color(0xffa04e);
  const color = new THREE.Color();
  return {
    resize(width, height, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      const halfHeight = Math.max(2.12, 1.85 / aspect);
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.updateProjectionMatrix();
    },
    render({ angle, tiltX, tiltY, scroll, risk }) {
      assembly.rotation.set(
        0.035 + tiltY * 0.1,
        -0.18 + tiltX * 0.22 + scroll * 0.28,
        -0.515 + scroll * 0.1,
      );
      rotor.rotation.y = angle;
      color.copy(idleColor).lerp(hotColor, clamp(risk * 1.8, 0, 1));
      lamp.color.copy(color);
      lamp.emissive.copy(color);
      renderer.render(scene, camera);
    },
    dispose() {
      const geometries = new Set();
      const materials = new Set();
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) materials.add(object.material);
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      reflection.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

// A vector-painted spindle preserves the dashboard illustration on software-only browsers.
function createDrawing(canvas) {
  const ctx = canvas.getContext('2d');
  let width = 1;
  let height = 1;
  let ratio = 1;
  function gradient(x1, y1, x2, y2, stops) {
    const shade = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([position, paint]) => shade.addColorStop(position, paint));
    return shade;
  }
  function polygon(points, fill, stroke) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function line(x1, y1, x2, y2, color, thickness = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = thickness;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  const steel = [
    [0, '#293f4c'],
    [0.12, '#637e8c'],
    [0.27, '#ccdce0'],
    [0.37, '#8ca2ac'],
    [0.54, '#405762'],
    [0.78, '#8ca4ab'],
    [0.92, '#c5d9db'],
    [1, '#4f6976'],
  ];
  const darkSteel = [
    [0, '#182a35'],
    [0.22, '#6a8490'],
    [0.42, '#344953'],
    [0.71, '#1d323e'],
    [0.9, '#66808a'],
    [1, '#203a47'],
  ];
  function collar(top, bottom, r1, r2, colors) {
    const fill = gradient(-r1, 0, r1, 0, colors);
    ctx.beginPath();
    ctx.moveTo(-r1, top);
    ctx.quadraticCurveTo(0, top + r1 * 0.36, r1, top);
    ctx.lineTo(r2, bottom);
    ctx.quadraticCurveTo(0, bottom + r2 * 0.42, -r2, bottom);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-r2, bottom);
    ctx.quadraticCurveTo(0, bottom + r2 * 0.42, r2, bottom);
    ctx.strokeStyle = 'rgba(187,213,219,.48)';
    ctx.lineWidth = 0.65;
    ctx.stroke();
  }
  return {
    resize(w, h, dpr) {
      width = w;
      height = h;
      ratio = dpr;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    },
    render({ angle, tiltX, tiltY, scroll, risk }) {
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const horizon = 0.62 * height;
      const vanishing = width * (0.53 + 0.025 * tiltX);
      const grid = gradient(0, horizon, 0, height, [
        [0, 'rgba(44,115,119,0)'],
        [0.35, 'rgba(59,123,133,.22)'],
        [1, 'rgba(59,123,133,.08)'],
      ]);
      for (let i = -8; i <= 8; i++)
        line(vanishing, horizon, vanishing + i * width * 0.2, height, grid, 0.8);
      for (const step of [0.055, 0.13, 0.25, 0.43, 0.67, 0.97]) {
        const y = horizon + step * (height - horizon);
        line(0, y, width, y, grid, 0.75);
      }
      const scale = Math.min(height / 222, width / 210);
      ctx.translate(width * 0.5, height * 0.515);
      ctx.scale(scale, scale);
      ctx.rotate(0.45 + tiltX * 0.035 - scroll * 0.08);
      ctx.transform(1, tiltY * 0.018, tiltX * 0.038, 1, 0, 0);

      // Helical cutting tool, collet, and stepped nose.
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-5.2, 67, 10.4, 30, 1);
      ctx.clip();
      ctx.fillStyle = gradient(-5.2, 0, 5.2, 0, darkSteel);
      ctx.fillRect(-6, 66, 12, 32);
      const rotation = (angle * 3) % 12;
      for (let y = 51 + rotation; y < 112; y += 12) {
        ctx.beginPath();
        ctx.moveTo(-6, y);
        ctx.bezierCurveTo(-2, y - 1, 2, y - 6, 6, y - 10);
        ctx.strokeStyle = '#ccdadc';
        ctx.lineWidth = 1.9;
        ctx.stroke();
      }
      ctx.restore();
      collar(64, 71, 6.8, 6.6, steel);
      collar(52, 63, 12, 9, darkSteel);
      for (const x of [-7.5, 1.7, 9]) line(x, 54, x - 0.8, 60, '#172a33', 1.4);
      collar(47, 54, 12, 12, steel);
      collar(36, 47, 17, 12, steel);
      collar(33, 36, 18, 16.9, darkSteel);
      collar(24, 33, 20, 18.5, steel);
      collar(21, 24, 22, 20, darkSteel);
      collar(8, 21, 25, 22, steel);

      // Cable arch and panel fasteners each keep a legible silhouette at small sizes.
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -84);
      ctx.bezierCurveTo(-5, -111, 35, -113, 39, -76);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#405563';
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#152530';
      ctx.stroke();
      ctx.lineCap = 'butt';
      polygon(
        [
          [-34, -66],
          [18, -56],
          [41, -68],
          [-10, -80],
        ],
        '#456170',
        '#78929c',
      );
      polygon(
        [
          [-34, -66],
          [18, -56],
          [18, 9],
          [-34, 0],
        ],
        gradient(-32, -40, 22, 0, [
          [0, '#536b7a'],
          [0.35, '#2f4859'],
          [1, '#1c333f'],
        ]),
        '#536e7d',
      );
      polygon(
        [
          [18, -56],
          [41, -68],
          [41, -3],
          [18, 9],
        ],
        gradient(15, 0, 43, 0, [
          [0, '#192e39'],
          [0.7, '#284651'],
          [1, '#496b72'],
        ]),
        '#4d7079',
      );
      for (let n = 0; n < 9; n++) {
        const y = -51 + n * 6.4;
        polygon(
          [
            [20, y],
            [41, y - 11],
            [42, y - 9],
            [20, y + 3],
          ],
          '#516b77',
          '#71909a',
        );
        line(20, y + 3, 41, y - 8, '#142d37', 1.0);
      }
      polygon(
        [
          [-28, -58],
          [11, -50],
          [11, 1],
          [-28, -6],
        ],
        '#152a35',
        '#77919b',
      );
      polygon(
        [
          [-26, -56],
          [9, -49],
          [9, -1],
          [-26, -8],
        ],
        gradient(-22, -50, 11, -3, [
          [0, '#3d5d70'],
          [1, '#304b59'],
        ]),
        '#243e4d',
      );
      for (const [x, y] of [
        [-22, -51],
        [5, -46],
        [-22, -14],
        [5, -8],
      ]) {
        ellipse(x, y, 1.9, 1.7, '#acbdc0');
        ellipse(x, y, 0.92, 0.92, '#1d3441');
      }
      for (let n = 0; n < 5; n++) line(-17, -32 + n * 3.1, 0, -28.6 + n * 3.1, '#152c36', 1.3);
      line(-16, -42, -3, -39.5, risk > 0.3 ? '#ffab5e' : '#6ee7cd', 2.1);
      // Top cap and gland are drawn after the lead so the cable sits inside the connector.
      polygon(
        [
          [-35, -67],
          [-10, -81],
          [42, -70],
          [18, -56],
        ],
        '#4f6874',
        '#a3b7bc',
      );
      polygon(
        [
          [-34, -70],
          [-9, -83],
          [41, -72],
          [18, -59],
        ],
        '#263e4d',
        '#658391',
      );
      ellipse(0, -73, 11, 4.2, '#1a2e39');
      collar(-83, -76, 7.4, 9.8, steel);
      collar(-88, -84, 6.0, 6.6, darkSteel);
      polygon(
        [
          [-36, -2],
          [18, 8],
          [44, -5],
          [44, 1],
          [18, 15],
          [-36, 4],
        ],
        gradient(-34, 0, 44, 0, steel),
        '#91a9ae',
      );
      polygon(
        [
          [-35, 4],
          [18, 14],
          [43, 1],
          [43, 4],
          [18, 18],
          [-35, 8],
        ],
        '#283f4a',
        '#69858c',
      );
    },
    dispose() {},
  };
}

export default function MachineScene({ rpm = 1450, risk = 0, running = false }) {
  const hostRef = useRef(null);
  const settings = useRef({ rpm, risk, running });
  const redraw = useRef(null);

  useEffect(() => {
    settings.current = {
      rpm: Number.isFinite(rpm) ? Math.max(0, rpm) : 1450,
      risk: Number.isFinite(risk) ? clamp(risk, 0, 1) : 0,
      running: Boolean(running),
    };
    redraw.current?.();
  }, [rpm, risk, running]);

  useEffect(() => {
    const host = hostRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let canvas = document.createElement('canvas');
    let view;
    try {
      const context = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      if (context) view = createScene(canvas, context);
    } catch {
      // A driver can expose a context and still fail during renderer initialization.
    }
    if (!view) {
      canvas = document.createElement('canvas');
      view = createDrawing(canvas);
    }
    host.appendChild(canvas);
    let visible = true;
    let pending = 0;
    let previous = 0;
    let disposed = false;
    let targetX = 0;
    let targetY = 0;
    let targetScroll = 0;
    const frame = { angle: 0.4, tiltX: 0, tiltY: 0, scroll: 0, risk: 0 };

    function requestDraw() {
      if (!pending && visible && !disposed) pending = window.requestAnimationFrame(draw);
    }
    function draw(now) {
      pending = 0;
      const dt = previous ? Math.min(0.08, (now - previous) / 1000) : 0.016;
      previous = now;
      const { rpm: speed, risk: value, running: spin } = settings.current;
      const blend = 1 - Math.exp(-dt * 8);
      const reduced = motion.matches;
      frame.tiltX += ((reduced ? 0 : targetX) - frame.tiltX) * blend;
      frame.tiltY += ((reduced ? 0 : targetY) - frame.tiltY) * blend;
      frame.scroll += ((reduced ? 0 : targetScroll) - frame.scroll) * blend;
      if (spin && !reduced) frame.angle = (frame.angle + Math.min(8, speed / 580) * dt) % TAU;
      frame.risk = value;
      view.render(frame);
      const moving =
        Math.abs(targetX - frame.tiltX) +
          Math.abs(targetY - frame.tiltY) +
          Math.abs(targetScroll - frame.scroll) >
        0.005;
      if (!reduced && ((spin && speed > 0) || moving)) requestDraw();
    }
    function onPointer(event) {
      if (event.pointerType === 'touch') return;
      const rect = host.getBoundingClientRect();
      targetX = clamp((2 * (event.clientX - rect.left)) / rect.width - 1, -1, 1);
      targetY = clamp((2 * (event.clientY - rect.top)) / rect.height - 1, -1, 1);
      requestDraw();
    }
    function onLeave() {
      targetX = 0;
      targetY = 0;
      requestDraw();
    }
    function onScroll() {
      const rect = host.getBoundingClientRect();
      targetScroll = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
      requestDraw();
    }
    function onResize() {
      view.resize(
        Math.max(1, host.clientWidth),
        Math.max(1, host.clientHeight),
        Math.min(window.devicePixelRatio || 1, 1.75),
      );
      onScroll();
    }
    function onContextLost(event) {
      event.preventDefault();
      if (disposed) return;
      canvas.removeEventListener('webglcontextlost', onContextLost);
      view.dispose();
      const replacement = document.createElement('canvas');
      canvas.replaceWith(replacement);
      canvas = replacement;
      view = createDrawing(canvas);
      onResize();
    }
    redraw.current = requestDraw;
    const resize = new ResizeObserver(onResize);
    resize.observe(host);
    const intersection = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) requestDraw();
      else {
        window.cancelAnimationFrame(pending);
        pending = 0;
        previous = 0;
      }
    });
    intersection.observe(host);
    canvas.addEventListener('webglcontextlost', onContextLost);
    host.addEventListener('pointermove', onPointer);
    host.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    motion.addEventListener('change', requestDraw);
    onResize();
    return () => {
      disposed = true;
      redraw.current = null;
      window.cancelAnimationFrame(pending);
      resize.disconnect();
      intersection.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      host.removeEventListener('pointermove', onPointer);
      host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', requestDraw);
      view.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="machine-scene"
      role="img"
      aria-label="Milling spindle with a fluted cutting tool"
    />
  );
}
