import {
  ACESFilmicToneMapping,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type ExtrudeGeometryOptions,
  type Material,
  type Texture,
} from 'three';
import {
  JN_LOGO_BRACKETS,
  JN_LOGO_FACETS,
  JN_LOGO_PALETTE,
  type Point2D,
} from '../data/jnLogo';

const SVG_CENTER = 256;
const SCALE = 1 / 128;
const FACET_INSET_SVG = 2.2;
const EXTRUDE_DEPTH = 26 * SCALE;
const BEVEL_THICKNESS = 3.4 * SCALE;
const BEVEL_SIZE = 1.5 * SCALE;
const Z_STEP = 0.45 * SCALE;
const BRACKET_RADIUS = 5.0 * SCALE;

function svgToWorld(x: number, y: number): [number, number] {
  return [(x - SVG_CENTER) * SCALE, (SVG_CENTER - y) * SCALE];
}

/**
 * Exact perpendicular inward offset for a convex 2D polygon in SVG coordinates.
 * Produces uniform CNC-milled bevel seams between adjacent facets without overlap.
 */
function insetConvexPolygon(points: readonly Point2D[], inset: number): Point2D[] {
  const n = points.length;
  if (n < 3) return [...points];

  let signedArea = 0;
  for (let i = 0; i < n; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % n];
    signedArea += x1 * y2 - x2 * y1;
  }
  const orientation = signedArea >= 0 ? 1 : -1;

  interface OffsetLine {
    px: number;
    py: number;
    dx: number;
    dy: number;
  }

  const lines: OffsetLine[] = [];
  for (let i = 0; i < n; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % n];
    const ex = x2 - x1;
    const ey = y2 - y1;
    const len = Math.hypot(ex, ey) || 1;
    const dx = ex / len;
    const dy = ey / len;
    // Inward unit normal perpendicular to edge
    const nx = -dy * orientation;
    const ny = dx * orientation;
    lines.push({
      px: x1 + nx * inset,
      py: y1 + ny * inset,
      dx,
      dy,
    });
  }

  const result: Point2D[] = [];
  for (let i = 0; i < n; i += 1) {
    const l1 = lines[(i + n - 1) % n];
    const l2 = lines[i];
    const det = l1.dx * l2.dy - l1.dy * l2.dx;
    if (Math.abs(det) < 1e-6) {
      result.push([l2.px, l2.py]);
    } else {
      const rx = l2.px - l1.px;
      const ry = l2.py - l1.py;
      const t = (rx * l2.dy - ry * l2.dx) / det;
      result.push([l1.px + t * l1.dx, l1.py + t * l1.dy]);
    }
  }

  return result;
}

function buildStudioEnvironment(renderer: WebGLRenderer): Texture {
  const pmrem = new PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new Scene();
  envScene.background = new Color(0x0b1d7a);

  const panels: Array<{
    color: number;
    intensity: number;
    size: [number, number];
    pos: [number, number, number];
    lookAt: [number, number, number];
  }> = [
    // Crisp paper-white overhead studio softbox
    { color: 0xf6f3ec, intensity: 3.4, size: [9, 6], pos: [0, 7.5, 3], lookAt: [0, 0, 0] },
    // Cool ice-blue architectural rim panel
    { color: 0xa9c4ff, intensity: 2.8, size: [6, 8], pos: [-7.5, 2.5, -4], lookAt: [0, 0, 0] },
    // Warm chalk-gold side kicker
    { color: 0xffe08a, intensity: 2.5, size: [4.5, 7], pos: [7.5, -1.2, 3.2], lookAt: [0, 0, 0] },
    // Deep Klein cobalt floor bounce
    { color: 0x1b43ff, intensity: 1.8, size: [12, 12], pos: [0, -7, 0], lookAt: [0, 0, 0] },
  ];

  const disposableGeos: BufferGeometry[] = [];
  const disposableMats: Material[] = [];

  for (const panel of panels) {
    const geo = new PlaneGeometry(panel.size[0], panel.size[1]);
    const color = new Color(panel.color).multiplyScalar(panel.intensity);
    const mat = new MeshBasicMaterial({ color, side: DoubleSide });
    const mesh = new Mesh(geo, mat);
    mesh.position.set(panel.pos[0], panel.pos[1], panel.pos[2]);
    mesh.lookAt(panel.lookAt[0], panel.lookAt[1], panel.lookAt[2]);
    envScene.add(mesh);
    disposableGeos.push(geo);
    disposableMats.push(mat);
  }

  const renderTarget = pmrem.fromScene(envScene, 0.04);

  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());
  pmrem.dispose();

  return renderTarget.texture;
}

function createLogoSculpture(): Group {
  const root = new Group();

  const faceMaterials = {
    top: new MeshPhysicalMaterial({
      color: new Color(JN_LOGO_PALETTE.top),
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.65,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.15,
    }),
    left: new MeshPhysicalMaterial({
      color: new Color(JN_LOGO_PALETTE.left),
      roughness: 0.26,
      metalness: 0.28,
      clearcoat: 0.55,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.2,
    }),
    right: new MeshPhysicalMaterial({
      color: new Color(JN_LOGO_PALETTE.right),
      emissive: new Color(JN_LOGO_PALETTE.rightEmissive),
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.42,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.25,
    }),
  };

  const bevelMaterial = new MeshPhysicalMaterial({
    color: new Color(JN_LOGO_PALETTE.bevel),
    roughness: 0.28,
    metalness: 0.55,
    clearcoat: 0.5,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.3,
  });

  const bracketMaterial = new MeshPhysicalMaterial({
    color: new Color(JN_LOGO_PALETTE.bracket),
    emissive: new Color(JN_LOGO_PALETTE.bracketEmissive),
    emissiveIntensity: 0.22,
    metalness: 0.65,
    roughness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.35,
  });

  const extrudeSettings: ExtrudeGeometryOptions = {
    depth: EXTRUDE_DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL_THICKNESS,
    bevelSize: BEVEL_SIZE,
    bevelSegments: 5,
    curveSegments: 12,
  };

  const count = JN_LOGO_FACETS.length;

  JN_LOGO_FACETS.forEach((facet, idx) => {
    const insetPts = insetConvexPolygon(facet.points, FACET_INSET_SVG);
    const shape = new Shape();
    insetPts.forEach(([px, py], i) => {
      const [wx, wy] = svgToWorld(px, py);
      if (i === 0) shape.moveTo(wx, wy);
      else shape.lineTo(wx, wy);
    });
    shape.closePath();

    const geometry = new ExtrudeGeometry(shape, extrudeSettings);
    geometry.translate(0, 0, -EXTRUDE_DEPTH * 0.5);

    const mesh = new Mesh(geometry, [faceMaterials[facet.tone], bevelMaterial]);
    // Subtle painter's-order Z step prevents z-fighting on overlapping joints (e.g. N diagonal)
    mesh.position.z = (idx - count * 0.5) * Z_STEP;
    root.add(mesh);
  });

  // 4 Hexagonal frame brackets built from smooth 3D metallic tubes + sphere joints
  const jointGeo = new SphereGeometry(BRACKET_RADIUS, 20, 16);
  const upAxis = new Vector3(0, 1, 0);

  for (const bracket of JN_LOGO_BRACKETS) {
    const worldPts = bracket.points.map(([px, py]) => {
      const [wx, wy] = svgToWorld(px, py);
      return new Vector3(wx, wy, 0);
    });

    for (const pt of worldPts) {
      const joint = new Mesh(jointGeo, bracketMaterial);
      joint.position.copy(pt);
      root.add(joint);
    }

    for (let i = 0; i < worldPts.length - 1; i += 1) {
      const start = worldPts[i];
      const end = worldPts[i + 1];
      const delta = new Vector3().subVectors(end, start);
      const length = delta.length();
      if (length <= 1e-5) continue;

      const cylGeo = new CylinderGeometry(BRACKET_RADIUS, BRACKET_RADIUS, length, 20);
      const segment = new Mesh(cylGeo, bracketMaterial);
      segment.position.copy(start).add(end).multiplyScalar(0.5);
      segment.quaternion.setFromUnitVectors(upAxis, delta.normalize());
      root.add(segment);
    }
  }

  return root;
}

function shortestAngleToZero(angle: number): number {
  const twoPi = Math.PI * 2;
  let wrapped = ((angle + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
  if (wrapped < -Math.PI) wrapped += twoPi;
  return -wrapped;
}

export function initHeroLogo3D(): void {
  const bay = document.querySelector<HTMLElement>('[data-jn-logo-bay]');
  const stage = document.querySelector<HTMLElement>('[data-jn-logo-stage]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-jn-logo-canvas]');
  if (!bay || !stage || !canvas) return;

  const markFallback = () => {
    bay.classList.remove('is-3d-ready');
    bay.classList.add('is-fallback');
  };

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    markFallback();
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = reducedMotionQuery.matches;

  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const envTexture = buildStudioEnvironment(renderer);
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0, 7.25);

  // 3-point architectural studio lighting + hemisphere bounce
  const keyLight = new DirectionalLight(0xfffcf5, 2.25);
  keyLight.position.set(4.5, 5.5, 6.5);
  scene.add(keyLight);

  const rimLight = new DirectionalLight(0xa9c4ff, 1.5);
  rimLight.position.set(-5.0, 2.5, -4.5);
  scene.add(rimLight);

  const goldKick = new PointLight(0xffe08a, 1.4, 18);
  goldKick.position.set(4.5, -2.5, 3.5);
  scene.add(goldKick);

  const hemiLight = new HemisphereLight(0xedf1ff, 0x08155c, 0.65);
  scene.add(hemiLight);

  const pivot = new Group();
  const sculpture = createLogoSculpture();
  pivot.add(sculpture);
  scene.add(pivot);

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  resize();

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (isReducedMotion) {
      renderer.render(scene, camera);
    }
  });
  resizeObserver.observe(stage);

  // Interaction & motion state
  let isDragging = false;
  let activePointerId: number | null = null;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let userRotY = 0;
  let userRotX = 0;
  let velY = 0;
  let velX = 0;
  let lastReleaseTime = 0;

  let parallaxTargetX = 0;
  let parallaxTargetY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  const heroSection = document.getElementById('inicio');
  if (heroSection) {
    heroSection.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        if (isReducedMotion || e.pointerType === 'touch') return;
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        parallaxTargetY = nx * 0.14;
        parallaxTargetX = ny * 0.09;
      },
      { passive: true }
    );

    heroSection.addEventListener(
      'pointerleave',
      () => {
        parallaxTargetX = 0;
        parallaxTargetY = 0;
      },
      { passive: true }
    );
  }

  let rafId: number | null = null;
  let isVisible = true;
  let isTabVisible = !document.hidden;
  let clockStart = performance.now();
  let lastFrameTime = clockStart;

  const renderFrame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    const elapsed = (now - clockStart) / 1000;
    const step60 = dt * 60;

    if (!isDragging) {
      // Inertia coast
      userRotY += velY * step60;
      userRotX += velX * step60;
      userRotX = Math.max(-1.15, Math.min(1.15, userRotX));

      const damp = Math.pow(0.92, step60);
      velY *= damp;
      velX *= damp;
      if (Math.abs(velY) < 0.00015) velY = 0;
      if (Math.abs(velX) < 0.00015) velX = 0;

      // Shortest-angle gentle spring return after user finishes orbiting
      const settled = Math.abs(velY) < 0.004 && Math.abs(velX) < 0.004 && now - lastReleaseTime > 1200;
      if (settled) {
        const deltaY = shortestAngleToZero(userRotY);
        const deltaX = -userRotX;
        const spring = 1 - Math.exp(-2.8 * dt);
        if (Math.abs(deltaY) > 0.0008) {
          userRotY += deltaY * spring;
        } else {
          userRotY = 0;
        }
        if (Math.abs(deltaX) > 0.0008) {
          userRotX += deltaX * spring;
        } else {
          userRotX = 0;
        }
      }
    }

    // Smooth parallax lerp
    const pLerp = 1 - Math.exp(-5.0 * dt);
    parallaxX += (parallaxTargetX - parallaxX) * pLerp;
    parallaxY += (parallaxTargetY - parallaxY) * pLerp;

    // Gentle architectural float (disabled under prefers-reduced-motion)
    const floatY = isReducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.075;
    const idleRotY = isReducedMotion ? 0 : Math.sin(elapsed * 0.72) * 0.14;
    const idleRotX = isReducedMotion ? 0 : Math.cos(elapsed * 0.56) * 0.055;

    pivot.position.y = floatY;
    pivot.rotation.y = idleRotY + parallaxY + userRotY;
    pivot.rotation.x = idleRotX + parallaxX + userRotX;

    renderer.render(scene, camera);

    if (isReducedMotion) {
      const stillMoving =
        isDragging ||
        Math.abs(velY) > 0.0002 ||
        Math.abs(velX) > 0.0002 ||
        Math.abs(shortestAngleToZero(userRotY)) > 0.001 ||
        Math.abs(userRotX) > 0.001;
      if (!stillMoving) {
        rafId = null;
        return;
      }
    }

    if (isVisible && isTabVisible) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  };

  const ensureLoop = () => {
    if (rafId !== null || !isVisible || !isTabVisible) return;
    lastFrameTime = performance.now();
    rafId = window.requestAnimationFrame(renderFrame);
  };

  const stopLoop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  // Drag-to-orbit 360° pointer controls
  canvas.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    activePointerId = e.pointerId;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    velY = 0;
    velX = 0;
    bay.classList.add('is-dragging', 'is-interacted');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
    ensureLoop();
  });

  canvas.addEventListener('pointermove', (e: PointerEvent) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    const sensitivity = 0.0115;
    const stepY = dx * sensitivity;
    const stepX = dy * sensitivity;
    userRotY += stepY;
    userRotX = Math.max(-1.15, Math.min(1.15, userRotX + stepX));
    velY = stepY;
    velX = stepX;
  });

  const endDrag = (e: PointerEvent) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    lastReleaseTime = performance.now();
    bay.classList.remove('is-dragging');
    try {
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // Pause GPU rendering when scrolled off-screen
  if ('IntersectionObserver' in window) {
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible && isTabVisible) {
          if (isReducedMotion) {
            renderer.render(scene, camera);
          } else {
            ensureLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(stage);
  }

  // Pause GPU rendering when browser tab is hidden
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    if (isTabVisible && isVisible) {
      if (isReducedMotion) {
        renderer.render(scene, camera);
      } else {
        ensureLoop();
      }
    } else {
      stopLoop();
    }
  });

  reducedMotionQuery.addEventListener('change', (e) => {
    isReducedMotion = e.matches;
    if (isReducedMotion) {
      stopLoop();
      pivot.position.y = 0;
      pivot.rotation.set(userRotX, userRotY, 0);
      renderer.render(scene, camera);
    } else {
      ensureLoop();
    }
  });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stopLoop();
    markFallback();
  });

  // First crisp frame, then reveal canvas over 2D fallback
  renderer.render(scene, camera);
  bay.classList.add('is-3d-ready');

  if (!isReducedMotion) {
    ensureLoop();
  }
}
