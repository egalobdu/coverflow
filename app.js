import * as THREE from "./vendor/three.module.js";

/* ─────────────────────────────────────────────────────────────
   The shelf
   Add, remove or re-title records here. Every file lives beside
   this page, in the coverFlow folder.
   ───────────────────────────────────────────────────────────── */

const ALBUMS = [
  {
    file: "cover2.png",
    title: "Nevermind",
    artist: "Nirvana",
    description:
      "失真吉他与少年心气撞开九十年代的大门，每一次重听都像第一次听见摇滚乐。",
  },
  {
    file: "a0826918622_2.jpg",
    title: "Hymn to the Immortal Wind",
    artist: "MONO",
    description:
      "弦乐像潮水漫过寂静，MONO 把汹涌的力量藏在最温柔的音墙深处。",
  },
  {
    file: "a2219315978_2.jpg",
    title: "Pilgrimage of the Soul",
    artist: "MONO",
    description:
      "缓慢攀升的器乐长河里，鼓点与弦乐最终汇成一束穿过云层的光。",
  },
  {
    file: "a0148913088_16.jpg",
    title: "Patch",
    artist: "Fayzz",
    description:
      "拼贴、噪声与旋律彼此撕扯，Fayzz 把混乱做成一幅斑斓的声响海报。",
  },
  {
    file: "images (11).jpeg",
    title: "造飞机的工厂",
    artist: "张楚",
    description:
      "九十年代中国摇滚的粗粝切片，荒诞、倔强，又带着不肯熄灭的浪漫。",
  },
  {
    file: "images (10).jpeg",
    title: "无题",
    artist: "佚名",
    description:
      "橙色的笔触像一次未完成的独白，留给听者自行补上最后的句子。",
  },
  {
    file: "cover1.png",
    title: "Abbey Road",
    artist: "The Beatles",
    description: "一条斑马线，四道身影，摇滚史上最从容的一次转身。",
  },
  {
    file: "swan.png",
    title: "Swan",
    artist: "Archive Selection",
    description: "月光落在结冰的湖面，白鹅与玫瑰共享同一片安静的夜。",
  },
  {
    file: "a1648609375_2.jpg",
    title: "A Single Flower",
    artist: "We Lost the Sea",
    description: "在黑白静默里，一朵红花替所有后摇的悲伤发声。",
  },
  {
    file: "a2348544983_2.jpg",
    title: "Maar",
    artist: "The Evpatoria Report",
    description:
      "火山口般的低频缓慢聚拢，The Evpatoria Report 的星空叙事。",
  },
  {
    file: "a3243028543_10.jpg",
    title: "Golevka",
    artist: "The Evpatoria Report",
    description: "一颗远离地球的探测器，把孤独的无线电回响留在宇宙里。",
  },
  {
    file: "a0784123385_2.jpg",
    title: "OATH",
    artist: "MONO",
    description: "MONO 以弦乐为誓，把宏大与细腻按在同一条呼吸线上。",
  },
  {
    file: "a0701687027_2.jpg",
    title: "pg.lost & Wang Wen",
    artist: "Split LP",
    description: "两支后摇滚乐队的对话，像潮汐一次次推倒又重建海岸。",
  },
  {
    file: "cover3.png",
    title: "Soft Form",
    artist: "Archive Selection",
    description:
      "柔软的形状里藏着秩序，电子纹理缓慢流动成一片淡紫色雾气。",
  },
  {
    file: "61UVjCNBrYL.jpg",
    title: "In Utero",
    artist: "Nirvana",
    description:
      "粗糙、尖锐、近乎赤裸，Nirvana 把最后的躁动留在录音室里。",
  },
  {
    file: "向下就是天空.jpg",
    title: "昆明时间",
    artist: "奇怪的日子",
    description: "暮色里的站台，人群与城市一起被酿成一杯温热的旧日时光。",
  },
 ];

const BOX1_ALBUMS = [
  {
    file: "box1-1.jpg",
    title: "1965–1969",
    artist: "The Velvet Underground",
    description:
      "香蕉、工厂与地下纽约，Lo-Fi 的粗粝里长出一整条另类摇滚的谱系。",
  },
  {
    file: "box1-2.jpeg",
    title: "冀西南林路行",
    artist: "万能青年旅店",
    description:
      "太行山下的时代切片，铜管与吉他一起在雾里缓缓轰鸣。",
  },
  {
    file: "box1-3.jpg",
    title: "In the Court of the Crimson King",
    artist: "King Crimson",
    description:
      "红黄撞色的前卫摇滚宣言，长笛、梅隆琴与不安的宫廷。",
  },
  {
    file: "box1-4.jpg",
    title: "The Bends",
    artist: "Radiohead",
    description:
      "英伦摇滚的另一种忧郁，吉他在失真与脆弱之间轻轻下坠。",
  },
  {
    file: "box1-5.jpg",
    title: "Black Ice",
    artist: "AC/DC",
    description:
      "黑冰上的高压电流，老派硬摇滚的 riff 一如既往直接。",
  },
  {
    file: "box1-6.jpg",
    title: "Drones",
    artist: "Muse",
    description:
      "关于无人机、控制与反抗的概念专辑，合唱与失真一起升空。",
  },
];

const BOX3_ALBUMS = [
  {
    file: "box3-1.jpg",
    title: "So Tonight That I Might See",
    artist: "Mazzy Star",
    description:
      "紫色绒面上的迷幻民谣，Hope Sandoval 的声音像一场缓慢的梦。",
  },
  {
    file: "box3-2.jpg",
    title: "Doppler Shift",
    artist: "SHAO",
    description:
      "菱形声场里的电子脉冲，SHAO 用合成器描出多普勒频移的冷光。",
  },
  {
    file: "box3-3.jpeg",
    title: "Chopin: The Nocturnes",
    artist: "Arthur Rubinstein",
    description:
      "鲁宾斯坦指尖下的肖邦夜曲，黑白琴键里流动着旧时代的呼吸。",
  },
  {
    file: "box3-4.jpeg",
    title: "The Evpatoria Report",
    artist: "The Evpatoria Report",
    description:
      "后摇滚的深空信号，缓慢的器乐段落在黑暗里持续发亮。",
  },
  {
    file: "box3-5.jpeg",
    title: "平等路",
    artist: "野孩子",
    description:
      "河酒吧时代的民谣底色，野孩子把西北的风唱进了城市的夜。",
  },
  {
    file: "box3-6.png",
    title: "x",
    artist: "Ed Sheeran",
    description:
      "绿色叉号与乘法符号，流行吉他被折进一张轻快的专辑里。",
  },
  {
    file: "box3-7.jpg",
    title: "Wet Leg",
    artist: "Wet Leg",
    description:
      "岛上的新浪潮玩笑，两个女孩用贝斯和冷幽默拆解摇滚。",
  },
];

const ALL_ALBUMS = [...ALBUMS, ...BOX1_ALBUMS, ...BOX3_ALBUMS];

/* ── tuning ─────────────────────────────────────────────────── */

const COVER_SIZE = 1.96;
const COVER_DEPTH = 0.03;
const SHELF_PITCH = 0.75;
const NEIGHBOR_PULL = 0.35;
let shelfPitch = SHELF_PITCH;
let shelfCenterY = 0;
let sleeveThickness = COVER_DEPTH;
const CAMERA_FOV = 35;
const CAMERA_POSITION = new THREE.Vector3(0.75, 0, 10.6);
const CAMERA_FOCUS_DISTANCE = 8.2;
const CAMERA_ROTATION_ORDER = "YXZ";
const CAMERA_DEFAULT_ROTATION = { x: 1, y: 4, z: 0 }; // degrees
const CAMERA_DEFAULT_AUTO_AIM = false;
const REST_TILT = -Math.PI / 2 + 0.045; // sleeves rest flat, just lifted toward the lens
const REST_YAW = 0.085;
const DEFAULT_TILT_UPPER = 85; // degrees
const DEFAULT_TILT_LOWER = 95; // degrees
const INITIAL_INDEX = 0;

let tiltUpper = DEFAULT_TILT_UPPER;
let tiltLower = DEFAULT_TILT_LOWER;

const TEXTURE_SIZE = 768;
const STORY_TEXTURE_SIZE = 768;
const STORY_PAD = 16;
const STORY_BOTTOM = 18;
const STORY_BUTTON = 46;
const STORY_GAP = 12;
// Story type is printed into each sleeve using the same proportions as the
// 402 x 874 design, so 14px / 24px on screen becomes 14px / 24px on the cover.
const STORY_REFERENCE_CARD =
  (COVER_SIZE /
    (2 *
      CAMERA_FOCUS_DISTANCE *
      Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)))) *
  874;
const DRAG_PX_PER_RECORD = 238;
const MAX_PIXEL_RATIO = 2;
const PAGE_RETRACT_MS = 500;
const PAGE_EXTRACT_MS = 500;
const PAGE_OVERLAP_AT = PAGE_RETRACT_MS * 0.5;

/* ── DOM ────────────────────────────────────────────────────── */

const app = document.getElementById("app");
const canvas = document.getElementById("stage");
const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loaderBar");
const loaderNumber = document.getElementById("loaderNumber");
const fallback = document.getElementById("fallback");
const washEls = [document.getElementById("washA"), document.getElementById("washB")];
const orbEls = [
  document.querySelector(".orb--a"),
  document.querySelector(".orb--b"),
  document.querySelector(".orb--c"),
];
const rail = document.getElementById("rail");
const crateLayer = document.getElementById("crateLayer");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const stateLabel = document.getElementById("stateLabel");
const hintText = document.getElementById("hintText");
const closeBtn = document.getElementById("closeBtn");
const headerBack = document.getElementById("headerBack");

const pad = (value) => String(value).padStart(2, "0");
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const damp = (current, target, lambda, dt) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

document.querySelector(".loader-count span:last-child").textContent =
  ` / ${pad(ALL_ALBUMS.length)}`;
loaderNumber.textContent = "00";

headerBack?.addEventListener("click", () => {
  if (app.classList.contains("is-camera-open")) {
    document.getElementById("cameraClose")?.click();
    return;
  }
  window.coverflow?.close?.();
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── tiny color helpers ─────────────────────────────────────── */

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h /= 6;
  }

  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 1) + 1) % 1;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }

  const hue = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue(p, q, h + 1 / 3) * 255),
    Math.round(hue(p, q, h) * 255),
    Math.round(hue(p, q, h - 1 / 3) * 255),
  ];
}

function vividTone(rgb, extraLightness = 0) {
  const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  const sat = clamp(s * 1.28 + 0.055, 0.065, 0.76);
  const light = clamp(l < 0.22 ? l + 0.24 : l, 0.34, 0.6) + extraLightness;
  return hslToRgb(h, sat, clamp(light, 0, 0.72));
}

const cssRgb = (rgb) => `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;

/**
 * A small, deterministic palette study of the artwork. The literal,
 * blurred cover remains the main atmosphere; these are the two pure
 * accents that make the room feel lit by the record.
 */
function extractPalette(canvasSource) {
  const sample = 60;
  const c = document.createElement("canvas");
  c.width = sample;
  c.height = sample;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(canvasSource, 0, 0, sample, sample);

  let pixels;
  try {
    pixels = ctx.getImageData(0, 0, sample, sample).data;
  } catch {
    return makeFallbackPalette();
  }

  const buckets = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const a = pixels[i + 3];
    if (a < 180) continue;

    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { n: 0, r: 0, g: 0, b: 0 };
      buckets.set(key, bucket);
    }
    bucket.n += 1;
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
  }

  const samples = [...buckets.values()].map((bucket) => {
    const rgb = [
      bucket.r / bucket.n,
      bucket.g / bucket.n,
      bucket.b / bucket.n,
    ].map(Math.round);
    const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    return { rgb, n: bucket.n, h, s, l };
  });

  if (!samples.length) return makeFallbackPalette();

  const colourful = samples.filter(
    (s) => s.n >= 5 && s.s > 0.14 && s.l > 0.075 && s.l < 0.93,
  );

  const luminousScore = (s) =>
    Math.pow(s.n, 0.56) *
    (0.34 + s.s * 1.65) *
    (1 - Math.abs(s.l - 0.5) * 0.44);

  const primary =
    colourful.length > 0
      ? colourful.slice().sort((a, b) => luminousScore(b) - luminousScore(a))[0]
      : samples.slice().sort((a, b) => b.n - a.n)[0];

  let secondary = null;
  let bestScore = -Infinity;

  for (const s of samples) {
    if (s === primary) continue;
    const distance = Math.hypot(
      s.rgb[0] - primary.rgb[0],
      s.rgb[1] - primary.rgb[1],
      s.rgb[2] - primary.rgb[2],
    );
    const score =
      distance *
      Math.pow(s.n, 0.26) *
      (0.46 + s.s * 0.92) *
      (1 - Math.abs(s.l - 0.5) * 0.25);
    if (score > bestScore) {
      bestScore = score;
      secondary = s;
    }
  }

  const primaryGlow = vividTone(primary.rgb);
  const secondaryGlow = vividTone(
    secondary ? secondary.rgb : primary.rgb,
    0.035,
  );
  const accentRgb = vividTone(primary.rgb, 0.075);

  return {
    primary: primaryGlow,
    secondary: secondaryGlow,
    accent: accentRgb,
    primaryCss: cssRgb(primaryGlow),
    secondaryCss: cssRgb(secondaryGlow),
    accentCss: cssRgb(accentRgb),
  };
}

function makeFallbackPalette() {
  const primary = [128, 121, 106];
  const secondary = [86, 79, 69];
  return {
    primary,
    secondary,
    accent: [170, 158, 138],
    primaryCss: cssRgb(primary),
    secondaryCss: cssRgb(secondary),
    accentCss: cssRgb([170, 158, 138]),
  };
}

/* ── renderer & scene ───────────────────────────────────────── */

let renderer;

try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
} catch (error) {
  console.error(error);
  showFatalError();
}

function showFatalError() {
  loader.style.display = "none";
  fallback.hidden = false;
}

async function init() {
  try {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090b, 0.022);

    // Every sleeve lives in this single container; the crate mask is applied
    // to the rendered canvas that carries this container.
    const shelfGroup = new THREE.Group();
    shelfGroup.name = "shelf";
    scene.add(shelfGroup);

    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 80);
    camera.rotation.order = CAMERA_ROTATION_ORDER;
    setDefaultCameraPose(camera);

    scene.environment = buildEnvironment();
    addLights(scene);

    const maxAnisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy(),
    );

    const boxGeometry = new THREE.BoxGeometry(
      COVER_SIZE,
      COVER_SIZE,
      COVER_DEPTH,
    );
    const storyGeometry = new THREE.PlaneGeometry(COVER_SIZE, COVER_SIZE);
    const glowTexture = makeGlowTexture();
    const glowGeometry = new THREE.PlaneGeometry(5.7, 5.7);
    const dustTexture = makeSoftDotTexture();

    const records = [];
    const clickableMeshes = [];
    let loadedCount = 0;

    const jobs = ALL_ALBUMS.map(async (album, rawIndex) => {
      try {
        const record = await createRecord({
          album,
          rawIndex,
          boxGeometry,
          storyGeometry,
          glowGeometry,
          glowTexture,
          maxAnisotropy,
        });
        records.push(record);
      } catch (error) {
        console.error(`Could not load ${album.file}`, error);
      } finally {
        loadedCount += 1;
        loaderNumber.textContent = pad(loadedCount);
        loaderBar.style.transform = `scaleX(${loadedCount / ALL_ALBUMS.length})`;
      }
    });

    await Promise.all(jobs);

    if (!records.length) {
      showFatalError();
      return;
    }

    records.sort((a, b) => a.rawIndex - b.rawIndex);
    records.forEach((record, index) => {
      record.index = index;
      record.mesh.userData.record = record;
      record.normalGeometry = boxGeometry;
      record.restGeometry = boxGeometry;
      record.mesh.geometry = boxGeometry;
      clickableMeshes.push(record.mesh);
      shelfGroup.add(record.group);
    });

    document.querySelector(".loader-count span:last-child").textContent =
      ` / ${pad(records.length)}`;

    const allRecords = records.slice();
    const centerStart = 0;
    const box1Start = ALBUMS.length;
    const box3Start = ALBUMS.length + BOX1_ALBUMS.length;
    const sequences = [
      {
        id: 0,
        records: allRecords.slice(box1Start, box3Start),
      },
      {
        id: 1,
        records: allRecords.slice(centerStart, box1Start),
      },
      {
        id: 2,
        records: allRecords.slice(box3Start),
      },
    ];
    const initialSequence = 1;
    const initialActive = sequences[initialSequence].records;

    // `records` and `clickableMeshes` are the mutable views used by all
    // interaction and layout code; only the active crate's sequence is in
    // these arrays at any time.
    records.splice(0, records.length, ...initialActive);
    clickableMeshes.splice(
      0,
      clickableMeshes.length,
      ...initialActive.map((record) => record.mesh),
    );
    initialActive.forEach((record, index) => {
      record.index = index;
    });
    const initialActiveSet = new Set(initialActive);
    for (const record of allRecords) {
      if (initialActiveSet.has(record)) continue;
      record.group.visible = false;
      record.storyOn = false;
      record.storyMix = 0;
      record.storyMaterial.opacity = 0;
      record.storyMesh.visible = false;
      record.glow.visible = false;
      record.glowMaterial.opacity = 0;
    }
    buildRail(records.length);

    const initialIndex = clamp(INITIAL_INDEX, 0, records.length - 1);
    const state = {
      ready: false,
      scroll: initialIndex,
      scrollTarget: initialIndex,
      selected: -1,
      focus: initialIndex,
      scrollVelocity: 0,
      paging: false,
      pagingPhase: "idle",
      pageMotion: null,
      boxActive: initialSequence,
      boxTransition: null,
      updateBoxTransition: null,
    };

    resize();
    recenterShelfForCamera(camera);
    resetRecordPositions(records, initialIndex);

    dustField = buildDust(scene, dustTexture);

    setFocus(initialIndex, records, true);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(app);
    window.addEventListener("resize", resize, { passive: true });

    bindInteractions({
      records,
      clickableMeshes,
      camera,
      state,
      allRecords,
      sequences,
    });
    setupCameraPanel(camera, allRecords);

    // Open the active crate on its first record, already lifted.
    if (records.length > 0 && window.coverflow) {
      window.coverflow.select(0);
    }

    let elapsed = 0;
    let last = performance.now();

    function render(now) {
      requestAnimationFrame(render);

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (dt <= 0) return;
      elapsed += dt;

      if (state.boxTransition) {
        if (state.updateBoxTransition) {
          state.updateBoxTransition(now, dt, elapsed);
        }
        updateDust(dt, elapsed);
      } else {
        updateShelf({
          records,
          state,
          camera,
          dt,
          time: elapsed,
          onFocusChange: (index) => setFocus(index, records),
        });
      }

      if (app.classList.contains("is-camera-open")) {
        updateAxisGizmo(camera);
      }

      renderer.render(scene, camera);
    }

    requestAnimationFrame(render);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        app.classList.add("is-ready");
        state.ready = true;
      });
    });

    /* ── helpers scoped to init ─────────────────────────────── */

    function resize() {
      const width = Math.max(1, app.clientWidth);
      const height = Math.max(1, app.clientHeight);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO),
      );
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function buildRail(count) {
      rail.replaceChildren();
      for (let i = 0; i < count; i += 1) {
        const tick = document.createElement("i");
        tick.dataset.index = String(i);
        rail.appendChild(tick);
      }
    }

    function resetRecordPositions(list, centerIndex) {
      list.forEach((record, index) => {
        record.group.position.set(
          0,
          shelfCenterY - (index - centerIndex) * shelfPitch,
          0,
        );
        record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
        record.group.rotation.set(
          record.tiltCurrent,
          REST_YAW,
          0,
          "YXZ",
        );
        record.dim = 0;
        record.glowMix = 0;
        record.storyOn = false;
        record.storyMix = 0;
        record.storyMaterial.opacity = 0;
        record.storyMesh.visible = false;
        record.glow.visible = false;
        record.glowMaterial.opacity = 0;
      });
    }

    function setFocus(index, list, force = false) {
      if (!list[index]) return;
      if (!force && state.focus === index) return;

      const changed = state.focus !== index;
      state.focus = index;
      const record = list[index];
      titleEl.textContent = record.album.title;
      artistEl.textContent = record.album.artist;

      if (changed && !force && !reducedMotion) {
        const enter = {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        };
        titleEl.getAnimations().forEach((animation) => animation.cancel());
        artistEl.getAnimations().forEach((animation) => animation.cancel());
        titleEl.animate(
          [
            { opacity: 0.25, transform: "translateY(4px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          enter,
        );
        artistEl.animate(
          [
            { opacity: 0, transform: "translateY(3px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          enter,
        );
      }

      [...rail.children].forEach((tick, i) => {
        tick.classList.toggle("is-active", i === index);
        tick.classList.toggle("is-near", Math.abs(i - index) === 1);
      });

      if (force || state.selected < 0) {
        applyTheme(record, force);
      }
    }

    function bindInteractions({
      records,
      clickableMeshes,
      camera,
      state,
      allRecords,
      sequences,
    }) {
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();

      let activePointer = null;
      let pointerStart = { x: 0, y: 0, t: 0 };
      let pointerLast = { x: 0, y: 0, t: 0 };
      let startScroll = state.scrollTarget;
      let isDragging = false;
      let dragVelocity = 0;
      let wheelTimer = 0;
      let gestureSelected = false;
      let lastWheelStep = 0;
      let pagePhaseTimer = 0;
      let pageEndTimer = 0;
      const useNormalGeometry = (record) => {
        if (!record) return;
        record.mesh.geometry = record.normalGeometry;
      };

      const setSelected = (index) => {
        if (!records[index]) return;

        if (index === state.selected) {
          clearSelected();
          return;
        }

        if (state.selected >= 0 && records[state.selected]) {
          records[state.selected].storyOn = false;
        }
        state.selected = index;
        state.scrollTarget = index;
        records[index].storyOn = true;
        useNormalGeometry(records[index]);
        app.classList.add("is-selected");
        stateLabel.textContent = "NOW VIEWING";
        hintText.textContent = "上下滑动切换 · 轻触收起";
        closeBtn.setAttribute("aria-hidden", "false");
        closeBtn.tabIndex = 0;
        setFocus(index, records, true);

        if (
          state.ready &&
          typeof navigator.vibrate === "function" &&
          !reducedMotion
        ) {
          navigator.vibrate(8);
        }
      };

      const clearSelected = () => {
        if (state.selected < 0 || state.paging) return;

        if (records[state.selected]) {
          records[state.selected].storyOn = false;
        }
        state.selected = -1;
        app.classList.remove("is-selected");
        stateLabel.textContent = "NOW BROWSING";
        hintText.textContent = "上下滑动 · 轻触唱片";
        closeBtn.setAttribute("aria-hidden", "true");
        closeBtn.tabIndex = -1;
        if (document.activeElement === closeBtn) closeBtn.blur();

        const current = clamp(
          Math.round(state.scroll),
          0,
          records.length - 1,
        );
        setFocus(current, records, true);
      };

      const selectedTargetPose = () => {
        const forward = new THREE.Vector3();
        camera.getWorldDirection(forward);
        const position = camera.position
          .clone()
          .addScaledVector(forward, CAMERA_FOCUS_DISTANCE);
        const dummy = new THREE.Object3D();
        dummy.position.copy(position);
        dummy.up.set(0, 1, 0);
        dummy.lookAt(camera.position);
        return { position, quaternion: dummy.quaternion.clone() };
      };

      const restTargetPose = (tiltRadians) => {
        const quaternion = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(tiltRadians, REST_YAW, 0, "YXZ"),
        );
        return {
          position: new THREE.Vector3(0, shelfCenterY, 0),
          quaternion,
          scale: 1,
        };
      };

      const stepSelection = (direction) => {
        if (state.selected < 0 || state.paging) return false;
        const fromIndex = state.selected;
        const next = clamp(
          fromIndex + direction,
          0,
          records.length - 1,
        );
        if (next === fromIndex) return false;

        const now = performance.now();
        const fromRecord = records[fromIndex];
        const oldTilt = THREE.MathUtils.degToRad(
          fromIndex < next ? tiltUpper : tiltLower,
        );
        fromRecord.tiltCurrent = oldTilt;
        const rest = restTargetPose(oldTilt);
        // The returning sleeve must travel all the way to its final row in
        // the shelf while it turns, not flatten at the screen centre and
        // then slide away afterwards.
        const finalDistance = fromIndex - next;
        rest.position.set(
          0,
          shelfCenterY +
            -finalDistance * shelfPitch -
            (fromIndex < next ? NEIGHBOR_PULL : -NEIGHBOR_PULL),
          -Math.min(Math.abs(finalDistance), 4) * 0.024,
        );
        rest.scale =
          1 - Math.min(Math.abs(finalDistance), 3) * 0.012;

        fromRecord.storyOn = false;
        state.paging = true;
        state.pagingPhase = "retract";
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        state.pageMotion = {
          old: {
            index: fromIndex,
            start: now,
            end: now + PAGE_RETRACT_MS,
            fromPosition: fromRecord.group.position.clone(),
            fromQuaternion: fromRecord.group.quaternion.clone(),
            fromScale: fromRecord.group.scale.x,
            toPosition: rest.position,
            toQuaternion: rest.quaternion,
            toScale: rest.scale,
          },
          next: null,
        };

        pagePhaseTimer = window.setTimeout(() => {
          if (state.selected !== fromIndex) {
            state.paging = false;
            state.pagingPhase = "idle";
            state.pageMotion = null;
            return;
          }

          const nextRecord = records[next];
          const nextStart = performance.now();
          const target = selectedTargetPose();

          state.pageMotion.next = {
            index: next,
            start: nextStart,
            end: nextStart + PAGE_EXTRACT_MS,
            fromPosition: nextRecord.group.position.clone(),
            fromQuaternion: nextRecord.group.quaternion.clone(),
            fromScale: nextRecord.group.scale.x,
            toPosition: target.position,
            toQuaternion: target.quaternion,
            toScale: 1,
          };

          setSelected(next);
          state.pagingPhase = "extract";

          pageEndTimer = window.setTimeout(() => {
            state.paging = false;
            state.pagingPhase = "idle";
            state.pageMotion = null;
          }, PAGE_EXTRACT_MS);
        }, PAGE_OVERLAP_AT);

        return true;
      };

      /* ── neighbouring record crates ───────────────────────── */

      const BOX_COLLAPSE_MS = 480;
      const BOX_CARRY_MS = 380;
      const BOX_OPEN_MS = 1120;
      const BOX_OPEN_ROTATE_MS = 430;
      const BOX_OPEN_FADE_START = 300;
      const BOX_OPEN_FADE_MS = 340;
      const BOX_OPEN_SPREAD_START = 260;
      const BOX_COMPACT_SCALE = 0.48;
      const CRATE_HALF_W = 88;

      const smoothStep = (edge0, edge1, value) => {
        const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
        return t * t * (3 - 2 * t);
      };
      const lerpNumber = (a, b, t) => a + (b - a) * t;

      const getCrateGeometry = () => {
        const width = app.clientWidth;
        const height = app.clientHeight;
        const peek = 33;
        return {
          width,
          height,
          centerX: width / 2,
          centerY: height / 2,
          leftX: -CRATE_HALF_W + peek,
          rightX: width + CRATE_HALF_W - peek,
          sideY: height * 0.54,
        };
      };

      const setCratePose = (el, pose) => {
        if (!el) return;
        const {
          x = 0,
          y = 0,
          rx = 0,
          ry = 0,
          scale = 1,
          opacity = 1,
        } = pose;
        el.style.opacity = String(clamp(opacity, 0, 1));
        el.style.transform =
          `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ` +
          `translate(-50%, -50%) perspective(1000px) ` +
          `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) ` +
          `scale(${scale.toFixed(4)})`;
      };

      const crates = sequences.map((sequence) => {
        const el = document.createElement("div");
        el.className = "crate-box";
        el.dataset.sequence = String(sequence.id);

        const covers = document.createElement("div");
        covers.className = "crate-covers";
        const preview = sequence.records.slice(0, 4);
        [...preview].reverse().forEach((record) => {
          const cover = document.createElement("div");
          cover.className = "crate-cover";
          const img = document.createElement("img");
          img.alt = "";
          img.draggable = false;
          img.src = encodeURI(record.album.file);
          cover.appendChild(img);
          covers.appendChild(cover);
        });

        const glass = document.createElement("div");
        glass.className = "crate-glass";
        el.append(covers, glass);
        crateLayer?.appendChild(el);
        return el;
      });

      const applyNormalCrates = (activeSequence) => {
        const g = getCrateGeometry();
        const left = (activeSequence + 2) % 3;
        const right = (activeSequence + 1) % 3;
        crates.forEach((el, id) => {
          if (id === left) {
            setCratePose(el, {
              x: g.leftX,
              y: g.sideY,
              rx: 2,
              ry: 14,
              scale: 0.96,
              opacity: 1,
            });
          } else if (id === right) {
            setCratePose(el, {
              x: g.rightX,
              y: g.sideY,
              rx: 2,
              ry: -14,
              scale: 0.96,
              opacity: 1,
            });
          } else {
            setCratePose(el, {
              x: g.centerX,
              y: g.centerY,
              rx: 0,
              ry: 0,
              scale: 1,
              opacity: 0,
            });
          }
        });
      };

      applyNormalCrates(state.boxActive ?? 1);
      window.addEventListener(
        "resize",
        () => {
          if (!state.boxTransition) {
            applyNormalCrates(state.boxActive ?? 1);
          }
        },
        { passive: true },
      );

      const compactOffset = (pose, index) =>
        new THREE.Vector3(
          0,
          0.02 * Math.min(index, 3),
          -0.028 * index,
        ).applyQuaternion(pose.quaternion);

      const targetFinalPose = (index, centerPose) => {
        if (index === 0) {
          return {
            position: centerPose.position.clone(),
            quaternion: centerPose.quaternion.clone(),
            scale: 1,
          };
        }
        const tilt = THREE.MathUtils.degToRad(tiltLower);
        return {
          position: new THREE.Vector3(
            0,
            shelfCenterY - index * shelfPitch + NEIGHBOR_PULL,
            -Math.min(index, 4) * 0.024,
          ),
          quaternion: new THREE.Quaternion().setFromEuler(
            new THREE.Euler(tilt, REST_YAW, 0, "YXZ"),
          ),
          scale: 1 - Math.min(index, 3) * 0.012,
        };
      };

      const finalizeBoxTransition = (transition) => {
        const toSeq = transition.toSeq;
        const activeList = sequences[toSeq].records;

        records.splice(0, records.length, ...activeList);
        clickableMeshes.splice(
          0,
          clickableMeshes.length,
          ...activeList.map((record) => record.mesh),
        );
        activeList.forEach((record, index) => {
          record.index = index;
        });
        buildRail(activeList.length);

        const activeSet = new Set(activeList);
        for (const record of allRecords) {
          record.glow.visible = false;
          record.glowMaterial.opacity = 0;
          if (activeSet.has(record)) {
            record.group.visible = true;
          } else {
            record.group.visible = false;
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
          }
        }

        activeList.forEach((record, index) => {
          if (index === 0) {
            record.dim = 0;
            record.storyOn = false; // setSelected() turns it back on just below
            for (const material of record.materials) {
              material.color.setScalar(1);
            }
          } else {
            record.dim = 1;
            record.tiltCurrent = THREE.MathUtils.degToRad(tiltLower);
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            for (const material of record.materials) {
              material.color.setScalar(0.5);
            }
          }
        });

        state.selected = -1;
        state.scroll = 0;
        state.scrollTarget = 0;
        state.focus = 0;
        state.scrollVelocity = 0;
        state.paging = false;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        state.boxActive = toSeq;
        state.boxTransition = null;
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);

        applyNormalCrates(toSeq);
        setSelected(0);
      };

      const updateBoxTransition = (now, dt, time) => {
        const transition = state.boxTransition;
        if (!transition) return;

        const elapsed = now - transition.start;
        const g = getCrateGeometry();
        const centerPose = transition.centerPose;
        const fromEl = crates[transition.fromSeq];
        const toEl = crates[transition.toSeq];
        const thirdEl = crates[transition.thirdSeq];

        const incoming =
          transition.swipeDir > 0
            ? { x: g.rightX, ry: -14 }
            : { x: g.leftX, ry: 14 };
        const outgoing =
          transition.swipeDir > 0
            ? { x: g.leftX, ry: 14 }
            : { x: g.rightX, ry: -14 };
        const thirdOld =
          transition.swipeDir > 0
            ? { x: g.leftX, ry: 14 }
            : { x: g.rightX, ry: -14 };
        const thirdNew =
          transition.swipeDir > 0
            ? { x: g.rightX, ry: -14 }
            : { x: g.leftX, ry: 14 };

        // 1 — collapse the active sequence into its crate
        if (elapsed < BOX_COLLAPSE_MS) {
          const raw = clamp(elapsed / BOX_COLLAPSE_MS, 0, 1);
          const progress = easeInOutCubic(raw);
          const storyFade =
            1 - clamp(elapsed / (BOX_COLLAPSE_MS * 0.5), 0, 1);

          for (const item of transition.fromData) {
            const record = item.record;
            record.group.visible = true;
            record.group.position.lerpVectors(
              item.fromPosition,
              item.toPosition,
              progress,
            );
            record.group.quaternion
              .copy(item.fromQuaternion)
              .slerp(item.toQuaternion, progress);
            record.group.scale.setScalar(
              lerpNumber(item.fromScale, item.toScale, progress),
            );
            const opacity = item.fromStory * storyFade;
            record.storyMix = opacity;
            record.storyMaterial.opacity = opacity;
            record.storyMesh.visible = opacity > 0.002;
          }

          const appear = smoothStep(0.68, 1, raw);
          setCratePose(fromEl, {
            x: g.centerX,
            y: g.centerY,
            rx: 0,
            ry: 0,
            scale: 0.98,
            opacity: appear,
          });
          setCratePose(toEl, {
            x: incoming.x,
            y: g.sideY,
            rx: 2,
            ry: incoming.ry,
            scale: 0.96,
            opacity: 1,
          });
          setCratePose(thirdEl, {
            x: thirdOld.x,
            y: g.sideY,
            rx: 2,
            ry: thirdOld.ry,
            scale: 0.96,
            opacity: 1,
          });
          return;
        }

        if (!transition.collapsed) {
          transition.collapsed = true;
          for (const item of transition.fromData) {
            const record = item.record;
            record.group.visible = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
          }
        }

        // 2 — shift the three crates around the carousel
        if (elapsed < BOX_COLLAPSE_MS + BOX_CARRY_MS) {
          const raw = clamp(
            (elapsed - BOX_COLLAPSE_MS) / BOX_CARRY_MS,
            0,
            1,
          );
          const progress = easeInOutCubic(raw);

          setCratePose(fromEl, {
            x: lerpNumber(g.centerX, outgoing.x, progress),
            y: lerpNumber(g.centerY, g.sideY, progress),
            rx: 2 * progress,
            ry: outgoing.ry * progress,
            scale: lerpNumber(0.98, 0.96, progress),
            opacity: 1,
          });
          setCratePose(toEl, {
            x: lerpNumber(incoming.x, g.centerX, progress),
            y: lerpNumber(g.sideY, g.centerY, progress),
            rx: 2 * (1 - progress),
            ry: incoming.ry * (1 - progress),
            scale: lerpNumber(0.96, 1, progress),
            opacity: 1,
          });
          if (raw < 0.5) {
            setCratePose(thirdEl, {
              x: thirdOld.x,
              y: g.sideY,
              rx: 2,
              ry: thirdOld.ry,
              scale: 0.96,
              opacity: 1 - raw / 0.5,
            });
          } else {
            setCratePose(thirdEl, {
              x: thirdNew.x,
              y: g.sideY,
              rx: 2,
              ry: thirdNew.ry,
              scale: 0.96,
              opacity: (raw - 0.5) / 0.5,
            });
          }
          return;
        }

        // 3 — rotate the incoming crate to the top-down view, fade it,
        // then let its records spread into the shelf sequence.
        if (!transition.openStarted) {
          transition.openStarted = true;
          for (const item of transition.toData) {
            const record = item.record;
            record.group.visible = true;
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.dim = 0;
            record.glowMix = 0;
            record.glow.visible = false;
            record.glowMaterial.opacity = 0;
            for (const material of record.materials) {
              material.color.setScalar(1);
            }
            record.group.position.copy(item.fromPosition);
            record.group.quaternion.copy(item.fromQuaternion);
            record.group.scale.setScalar(item.fromScale);
          }
        }

        const openElapsed = elapsed - BOX_COLLAPSE_MS - BOX_CARRY_MS;
        const openRaw = clamp(openElapsed / BOX_OPEN_MS, 0, 1);

        const rotateRaw = clamp(openElapsed / BOX_OPEN_ROTATE_MS, 0, 1);
        const rotateProgress = easeInOutCubic(rotateRaw);
        const boxRx = 68 * rotateProgress;
        const boxScale = 1 + 0.07 * rotateProgress;
        const fadeProgress = smoothStep(
          BOX_OPEN_FADE_START,
          BOX_OPEN_FADE_START + BOX_OPEN_FADE_MS,
          openElapsed,
        );

        setCratePose(toEl, {
          x: g.centerX,
          y: g.centerY,
          rx: boxRx,
          ry: 0,
          scale: boxScale,
          opacity: 1 - fadeProgress,
        });
        setCratePose(fromEl, {
          x: outgoing.x,
          y: g.sideY,
          rx: 2,
          ry: outgoing.ry,
          scale: 0.96,
          opacity: 1,
        });
        setCratePose(thirdEl, {
          x: thirdNew.x,
          y: g.sideY,
          rx: 2,
          ry: thirdNew.ry,
          scale: 0.96,
          opacity: 1,
        });

        const spreadRaw = clamp(
          (openElapsed - BOX_OPEN_SPREAD_START) /
            (BOX_OPEN_MS - BOX_OPEN_SPREAD_START),
          0,
          1,
        );
        const spreadProgress = easeInOutCubic(spreadRaw);
        const storyProgress = smoothStep(0.55, 1, spreadRaw);
        const dimProgress = smoothStep(0.25, 0.9, spreadRaw);

        for (const item of transition.toData) {
          const record = item.record;
          record.group.position.lerpVectors(
            item.fromPosition,
            item.toPosition,
            spreadProgress,
          );
          record.group.quaternion
            .copy(item.fromQuaternion)
            .slerp(item.toQuaternion, spreadProgress);
          record.group.scale.setScalar(
            lerpNumber(item.fromScale, item.toScale, spreadProgress),
          );

          if (item.index === 0) {
            record.storyMix = storyProgress;
            record.storyMaterial.opacity = storyProgress;
            record.storyMesh.visible = storyProgress > 0.002;
            for (const material of record.materials) {
              material.color.setScalar(1);
            }
            record.dim = 0;
          } else {
            const shade = 1 - 0.5 * dimProgress;
            for (const material of record.materials) {
              material.color.setScalar(shade);
            }
            record.dim = dimProgress;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
          }
        }

        if (openRaw >= 1) {
          finalizeBoxTransition(transition);
        }
      };

      state.updateBoxTransition = updateBoxTransition;

      const startBoxSwipe = (swipeDir) => {
        if (!state.ready || state.boxTransition || state.paging) return false;
        const fromSeq = state.boxActive;
        const toSeq = (fromSeq + swipeDir + 3) % 3;
        if (toSeq === fromSeq) return false;

        const fromSequence = sequences[fromSeq];
        const toSequence = sequences[toSeq];
        if (
          !fromSequence ||
          !toSequence ||
          !fromSequence.records.length ||
          !toSequence.records.length
        ) {
          return false;
        }

        const now = performance.now();
        const centerPose = selectedTargetPose();

        const fromData = fromSequence.records.map((record, index) => {
          const offset = compactOffset(centerPose, index);
          const stackIndex = Math.min(index, 3);
          return {
            record,
            index,
            fromPosition: record.group.position.clone(),
            fromQuaternion: record.group.quaternion.clone(),
            fromScale: record.group.scale.x,
            fromStory: record.storyMix || 0,
            toPosition: centerPose.position.clone().add(offset),
            toQuaternion: centerPose.quaternion.clone(),
            toScale:
              index < 4
                ? BOX_COMPACT_SCALE * (1 - 0.012 * stackIndex)
                : 0.05,
          };
        });

        const toData = toSequence.records.map((record, index) => {
          const offset = compactOffset(centerPose, index);
          const stackIndex = Math.min(index, 3);
          const finalPose = targetFinalPose(index, centerPose);
          return {
            record,
            index,
            fromPosition: centerPose.position.clone().add(offset),
            fromQuaternion: centerPose.quaternion.clone(),
            fromScale: BOX_COMPACT_SCALE * (1 - 0.012 * stackIndex),
            toPosition: finalPose.position,
            toQuaternion: finalPose.quaternion,
            toScale: finalPose.scale,
          };
        });

        for (const record of fromSequence.records) {
          record.storyOn = false;
        }

        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        state.paging = true;
        state.pagingPhase = "box";
        state.boxTransition = {
          start: now,
          swipeDir,
          fromSeq,
          toSeq,
          thirdSeq: 3 - fromSeq - toSeq,
          fromData,
          toData,
          centerPose: {
            position: centerPose.position.clone(),
            quaternion: centerPose.quaternion.clone(),
          },
          collapseEnd: now + BOX_COLLAPSE_MS,
          carryEnd: now + BOX_COLLAPSE_MS + BOX_CARRY_MS,
          openEnd: now + BOX_COLLAPSE_MS + BOX_CARRY_MS + BOX_OPEN_MS,
          collapsed: false,
          openStarted: false,
        };

        if (
          state.ready &&
          typeof navigator.vibrate === "function" &&
          !reducedMotion
        ) {
          navigator.vibrate(8);
        }
        return true;
      };


      const pickRecord = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        return hits.length ? hits[0].object.userData.record : null;
      };

      const tapProbe = new THREE.Vector3();
      const storyHitPoint = new THREE.Vector3();
      const storyHitEdge = new THREE.Vector3();

      const isStoryButtonTap = (clientX, clientY) => {
        if (state.selected < 0) return false;
        const record = records[state.selected];
        if (!record) return false;

        const rect = canvas.getBoundingClientRect();
        const nx =
          1 - (STORY_PAD + STORY_BUTTON / 2) / STORY_REFERENCE_CARD;
        const ny =
          1 - (STORY_BOTTOM + STORY_BUTTON / 2) / STORY_REFERENCE_CARD;
        const localX = (nx - 0.5) * COVER_SIZE;
        const localY = (0.5 - ny) * COVER_SIZE;
        const localZ = record.storyMesh.position.z;
        const radiusLocal =
          (STORY_BUTTON / 2 / STORY_REFERENCE_CARD) * COVER_SIZE;

        record.group.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);

        storyHitPoint
          .set(localX, localY, localZ)
          .applyMatrix4(record.group.matrixWorld)
          .project(camera);
        if (storyHitPoint.z < -1 || storyHitPoint.z > 1) return false;

        const px = (storyHitPoint.x * 0.5 + 0.5) * rect.width;
        const py = (-storyHitPoint.y * 0.5 + 0.5) * rect.height;

        storyHitEdge
          .set(localX + radiusLocal, localY, localZ)
          .applyMatrix4(record.group.matrixWorld)
          .project(camera);
        const ex = (storyHitEdge.x * 0.5 + 0.5) * rect.width;
        const ey = (-storyHitEdge.y * 0.5 + 0.5) * rect.height;
        const radius = Math.max(Math.hypot(ex - px, ey - py) + 9, 26);

        return (
          Math.hypot(clientX - rect.left - px, clientY - rect.top - py) <=
          radius
        );
      };

      const pickNearestRow = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        const localY = clientY - rect.top;

        // Keep the enlarged hit zones out of the header and footer UI.
        if (localY < 70 || localY > rect.height - 150) return null;

        camera.updateMatrixWorld(true);
        const maxHorizontal = rect.width * 0.45;
        const maxVertical = Math.min(94, Math.max(64, rect.height * 0.1));

        let nearest = null;
        let nearestY = maxVertical;

        for (const record of records) {
          tapProbe.copy(record.group.position).project(camera);
          if (tapProbe.z < -1 || tapProbe.z > 1) continue;

          const screenX = (tapProbe.x * 0.5 + 0.5) * rect.width;
          const screenY = (-tapProbe.y * 0.5 + 0.5) * rect.height;
          const dx = Math.abs(clientX - rect.left - screenX);
          const dy = Math.abs(localY - screenY);

          if (dx > maxHorizontal) continue;
          if (dy < nearestY) {
            nearestY = dy;
            nearest = record;
          }
        }

        return nearest;
      };

      const onTap = (clientX, clientY) => {
        // While a sleeve is lifted, the whole room acts as its close button.
        // The one exception is the printed preview control: tapping it should
        // not put the sleeve away (the audio source is not wired up yet).
        if (state.selected >= 0) {
          if (isStoryButtonTap(clientX, clientY)) {
            if (
              state.ready &&
              typeof navigator.vibrate === "function" &&
              !reducedMotion
            ) {
              navigator.vibrate(6);
            }
            return;
          }
          clearSelected();
          return;
        }

        // Exact hit first, then a generous row-sized fallback. This matters
        // especially once the sleeves are made paper-thin.
        const record =
          pickRecord(clientX, clientY) || pickNearestRow(clientX, clientY);
        if (record) setSelected(record.index);
      };

      const releasePointer = (event) => {
        if (activePointer === null) return;
        if (event && event.pointerId !== activePointer) return;
        if (activePointer !== null) {
          try {
            canvas.releasePointerCapture(activePointer);
          } catch {
            /* the pointer may already be gone */
          }
        }
        activePointer = null;
      };

      const snap = (velocityPxPerMs = 0) => {
        const momentum =
          -velocityPxPerMs / DRAG_PX_PER_RECORD * 145;
        const projected = state.scrollTarget + clamp(momentum, -1.35, 1.35);
        state.scrollTarget = clamp(
          Math.round(projected),
          0,
          records.length - 1,
        );
      };

      const onPointerDown = (event) => {
        if (!state.ready || state.boxTransition) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (activePointer !== null) return;

        activePointer = event.pointerId;
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch {
          /* fine without capture */
        }

        pointerStart = {
          x: event.clientX,
          y: event.clientY,
          t: performance.now(),
        };
        pointerLast = {
          x: event.clientX,
          y: event.clientY,
          t: performance.now(),
        };
        startScroll = state.scrollTarget;
        dragVelocity = 0;
        isDragging = false;
        gestureSelected = state.selected >= 0;
      };

      const onPointerMove = (event) => {
        if (event.pointerId !== activePointer) return;

        const now = performance.now();
        const dx = event.clientX - pointerStart.x;
        const dy = event.clientY - pointerStart.y;

        if (!isDragging && Math.hypot(dx, dy) > 10) {
          isDragging = true;
        }

        // In the selected state the shelf is paged one sleeve at a time
        // on release; finger movement here never free-scrolls it.
        if (gestureSelected) return;

        if (!isDragging) return;

        // A horizontal drag is reserved for switching record crates.
        if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.15) return;

        const dt = Math.max(now - pointerLast.t, 1);
        dragVelocity = (event.clientY - pointerLast.y) / dt;
        pointerLast = { x: event.clientX, y: event.clientY, t: now };

        const deltaY = event.clientY - pointerStart.y;
        const next = startScroll - deltaY / DRAG_PX_PER_RECORD;
        state.scrollTarget = clamp(next, 0, records.length - 1);
      };

      const onPointerUp = (event) => {
        if (event.pointerId !== activePointer) return;

        const dx = event.clientX - pointerStart.x;
        const dy = event.clientY - pointerStart.y;
        const wasSelectedGesture = gestureSelected;
        const wasDragging = isDragging;
        const idle = performance.now() - pointerLast.t;

        releasePointer(event);
        gestureSelected = false;
        isDragging = false;

        if (wasSelectedGesture) {
          const horizontal =
            Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.15;
          const vertical =
            Math.abs(dy) >= 34 && Math.abs(dy) > Math.abs(dx) * 1.15;
          if (horizontal) {
            startBoxSwipe(dx < 0 ? 1 : -1);
          } else if (vertical) {
            stepSelection(dy < 0 ? 1 : -1);
          } else if (Math.hypot(dx, dy) <= 10) {
            onTap(event.clientX, event.clientY);
          }
          return;
        }

        if (wasDragging) {
          const horizontal =
            Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.15;
          if (horizontal) {
            state.scrollTarget = startScroll;
            startBoxSwipe(dx < 0 ? 1 : -1);
          } else {
            snap(idle > 90 ? 0 : dragVelocity);
          }
        } else if (Math.hypot(dx, dy) <= 10) {
          onTap(event.clientX, event.clientY);
        }
      };

      const onPointerCancel = (event) => {
        if (event.pointerId !== activePointer) return;
        const wasSelectedGesture = gestureSelected;
        const wasDragging = isDragging;
        releasePointer(event);
        isDragging = false;
        gestureSelected = false;
        if (wasDragging && !wasSelectedGesture) snap();
      };

      const onWheel = (event) => {
        if (!state.ready) return;
        event.preventDefault();
        if (state.boxTransition) return;

        if (state.selected >= 0) {
          const delta =
            event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
          const now = performance.now();
          if (Math.abs(delta) > 2 && now - lastWheelStep > 240) {
            lastWheelStep = now;
            stepSelection(delta > 0 ? 1 : -1);
          }
          return;
        }

        const delta =
          event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
        state.scrollTarget = clamp(
          state.scrollTarget + delta / DRAG_PX_PER_RECORD,
          0,
          records.length - 1,
        );

        window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => {
          state.scrollTarget = clamp(
            Math.round(state.scrollTarget),
            0,
            records.length - 1,
          );
        }, 150);
      };

      const onKeyDown = (event) => {
        if (!state.ready || state.boxTransition) return;

        const target = event.target;
        if (
          target instanceof HTMLElement &&
          (target.matches("input, textarea, select") ||
            target.isContentEditable)
        ) {
          return;
        }

        if (event.key === "Escape") {
          clearSelected();
          return;
        }

        if (event.target instanceof HTMLButtonElement) return;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          if (state.selected >= 0) {
            stepSelection(1);
          } else {
            state.scrollTarget = clamp(
              Math.round(state.scrollTarget) + 1,
              0,
              records.length - 1,
            );
          }
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          if (state.selected >= 0) {
            stepSelection(-1);
          } else {
            state.scrollTarget = clamp(
              Math.round(state.scrollTarget) - 1,
              0,
              records.length - 1,
            );
          }
        } else if (event.key === "Enter" || event.key === " ") {
          if (state.selected >= 0) {
            event.preventDefault();
            clearSelected();
          } else {
            event.preventDefault();
            setSelected(state.focus);
          }
        }
      };

      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerCancel);
      canvas.addEventListener("wheel", onWheel, { passive: false });
      canvas.addEventListener("contextmenu", (event) => event.preventDefault());
      window.addEventListener("keydown", onKeyDown);

      closeBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        clearSelected();
      });
      closeBtn.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
      });

      // A deliberately small hook for embedding — and for testing the scene.
      window.coverflow = {
        select: (index) => {
          if (state.boxTransition) return;
          setSelected(clamp(Math.round(index), 0, records.length - 1));
        },
        close: clearSelected,
        scrollTo: (index) => {
          if (state.boxTransition) return;
          if (state.selected >= 0) clearSelected();
          state.scrollTarget = clamp(
            Math.round(index),
            0,
            records.length - 1,
          );
        },
        swipeBox: (direction) => startBoxSwipe(direction >= 0 ? 1 : -1),
        state: () => ({
          selected: state.selected,
          focus: state.focus,
          scroll: state.scroll,
          scrollTarget: state.scrollTarget,
          ready: state.ready,
          boxActive: state.boxActive,
          boxSwitching: Boolean(state.boxTransition),
        }),
        selectedScreen: () => {
          if (state.selected < 0) return null;
          const point = records[state.selected].group.position.clone();
          point.project(camera);
          return {
            x: (point.x * 0.5 + 0.5) * app.clientWidth,
            y: (-point.y * 0.5 + 0.5) * app.clientHeight,
          };
        },
        focusedScreen: () => {
          const record = records[state.focus];
          if (!record) return null;
          const point = record.group.position.clone();
          point.project(camera);
          return {
            x: (point.x * 0.5 + 0.5) * app.clientWidth,
            y: (-point.y * 0.5 + 0.5) * app.clientHeight,
          };
        },
      };
    }
  } catch (error) {
    console.error(error);
    showFatalError();
  }
}

/* ── scene dressing ─────────────────────────────────────────── */

function addLights(scene) {
  const hemi = new THREE.HemisphereLight(0xfff4e7, 0x07080a, 0.9);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff2df, 2.2);
  key.position.set(-4.5, 7.5, 7.5);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xcddfff, 0.72);
  fill.position.set(4.5, 2.5, 6);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd7b5, 1.15);
  rim.position.set(2.5, 4, -5.5);
  scene.add(rim);

  // At the low shelf-level camera angle the underside of the sleeves is
  // visible too; this light lets the back cover read as artwork there.
  const under = new THREE.DirectionalLight(0xf3e8d6, 1.35);
  under.position.set(1.5, -4.5, 6);
  scene.add(under);
}

function buildEnvironment() {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 384;
  const ctx = c.getContext("2d");

  const sky = ctx.createLinearGradient(0, 0, 0, c.height);
  sky.addColorStop(0, "#73777d");
  sky.addColorStop(0.24, "#36393e");
  sky.addColorStop(0.48, "#17191c");
  sky.addColorStop(0.64, "#0c0d0f");
  sky.addColorStop(1, "#040506");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, c.width, c.height);

  const softbox = (x, y, radius, color) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.36, color.replace(/[\d.]+\)$/, "0.22)"));
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  };

  softbox(180, 120, 170, "rgba(255, 244, 224, 0.85)");
  softbox(590, 170, 140, "rgba(184, 207, 255, 0.66)");

  const floor = ctx.createLinearGradient(0, 250, 0, c.height);
  floor.addColorStop(0, "rgba(0, 0, 0, 0)");
  floor.addColorStop(1, "rgba(0, 0, 0, 0.72)");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 240, c.width, c.height - 240);

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(texture).texture;
  texture.dispose();
  pmrem.dispose();
  return env;
}

function makeSoftDotTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.2, "rgba(255,255,255,0.72)");
  g.addColorStop(0.55, "rgba(255,255,255,0.15)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  g.addColorStop(0, "rgba(255,255,255,0.72)");
  g.addColorStop(0.2, "rgba(255,255,255,0.3)");
  g.addColorStop(0.48, "rgba(255,255,255,0.09)");
  g.addColorStop(0.75, "rgba(255,255,255,0.021)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildDust(scene, texture) {
  const count = 86;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 4.5;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
    positions[i * 3 + 2] = -4.8 + Math.random() * 6.4;
    speeds[i] = 0.018 + Math.random() * 0.045;
    seeds[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xe9e0d1,
    size: 0.027,
    map: texture,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 2;
  scene.add(points);

  return { points, positions, speeds, seeds, count };
}

/* ── record construction ────────────────────────────────────── */

async function createRecord({
  album,
  rawIndex,
  boxGeometry,
  storyGeometry,
  glowGeometry,
  glowTexture,
  maxAnisotropy,
}) {
  const image = await loadImage(encodeURI(album.file));
  const coverCanvas = makeSquareCover(image);
  const palette = extractPalette(coverCanvas);
  const wash = makeWash(coverCanvas);

  const coverTexture = makeTexture(coverCanvas, maxAnisotropy);
  const edgeTextures = ["right", "left", "top", "bottom"].map((side) =>
    makeTexture(makeEdgeCanvas(coverCanvas, side), maxAnisotropy),
  );
  const storyTexture = makeTexture(
    makeStoryCanvas(album),
    maxAnisotropy,
  );

  const coverMaterial = new THREE.MeshPhysicalMaterial({
    map: coverTexture,
    roughness: 0.56,
    metalness: 0.035,
    clearcoat: 0.32,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.6,
  });

  const edgeMaterials = edgeTextures.map(
    (texture) =>
      new THREE.MeshPhysicalMaterial({
        map: texture,
        roughness: 0.46,
        metalness: 0.06,
        clearcoat: 0.4,
        clearcoatRoughness: 0.36,
        envMapIntensity: 0.82,
        emissive: 0xffffff,
        emissiveMap: texture,
        emissiveIntensity: 0.055,
      }),
  );

  const mesh = new THREE.Mesh(boxGeometry, [
    edgeMaterials[0], // +X
    edgeMaterials[1], // -X
    edgeMaterials[2], // +Y
    edgeMaterials[3], // -Y
    coverMaterial, // +Z, the front
    coverMaterial, // -Z, the back
  ]);

  const group = new THREE.Group();
  group.rotation.order = "YXZ";
  group.add(mesh);

  // The story is a separate, unlit transparent print that lives on the
  // front of this sleeve. Every record owns its own story print, so it
  // lifts, turns and settles together with the cover.
  const storyMaterial = new THREE.MeshBasicMaterial({
    map: storyTexture,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const storyMesh = new THREE.Mesh(storyGeometry, storyMaterial);
  storyMesh.position.z = sleeveThickness / 2 + 0.008;
  storyMesh.renderOrder = 2;
  storyMesh.visible = false;
  group.add(storyMesh);

  const glowMaterial = new THREE.MeshBasicMaterial({
    map: glowTexture,
    color: new THREE.Color().setStyle(palette.accentCss),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });

  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  glow.position.z = -COVER_DEPTH / 2 - 0.11;
  glow.visible = false;
  glow.renderOrder = 3;

  return {
    rawIndex,
    index: rawIndex,
    album,
    group,
    mesh,
    coverMaterial,
    materials: [coverMaterial, ...edgeMaterials],
    storyMesh,
    storyMaterial,
    storyOn: false,
    storyMix: 0,
    glow,
    glowMaterial,
    palette,
    wash,
    dim: 0,
    glowMix: 0,
  };
}

const STORY_FONT_FAMILY =
  '"PingFang SC", "Hiragino Sans GB", "Helvetica Neue", Arial, sans-serif';

function wrapStoryText(ctx, text, maxWidth, maxLines) {
  const tokens =
    String(text).match(
      /[⺀-鿿　-〿＀-￯]|[A-Za-z0-9][A-Za-z0-9'’&.-]*|\s+|./g,
    ) || [];
  const lines = [];
  let line = "";

  const pushLine = () => {
    if (line.trim()) lines.push(line.trimEnd());
    line = "";
  };

  for (const token of tokens) {
    if (/^\s+$/.test(token)) {
      if (!line) continue;
      if (ctx.measureText(line + token).width <= maxWidth) {
        line += token;
      } else {
        pushLine();
      }
      continue;
    }

    if (ctx.measureText(line + token).width <= maxWidth) {
      line += token;
      continue;
    }

    if (line.trim()) pushLine();

    if (ctx.measureText(token).width <= maxWidth) {
      line = token;
      continue;
    }

    // A single very long word: let it break character by character.
    for (const char of Array.from(token)) {
      if (ctx.measureText(line + char).width > maxWidth && line) pushLine();
      line += char;
    }
  }
  pushLine();

  if (lines.length <= maxLines) return lines;

  const clamped = lines.slice(0, maxLines);
  let last = clamped[maxLines - 1];
  while (last.length && ctx.measureText(`${last}…`).width > maxWidth) {
    last = last.slice(0, -1);
  }
  clamped[maxLines - 1] = `${last}…`;
  return clamped;
}

function fitStoryLine(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let clipped = text;
  while (clipped.length && ctx.measureText(`${clipped}…`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped}…`;
}

function drawStoryButton(ctx, cx, cy, buttonSize, scale) {
  const radius = buttonSize / 2;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.32)";
  ctx.shadowBlur = 18 * scale;
  ctx.shadowOffsetY = 5 * scale;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(249, 246, 238, 0.95)";
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, radius - 0.75 * scale, 0, Math.PI * 2);
  ctx.lineWidth = 1.5 * scale;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
  ctx.stroke();

  const iconSize = buttonSize * 0.48;
  const iconColor = "#3e4147";

  ctx.save();
  ctx.translate(cx - iconSize / 2, cy - iconSize / 2);
  ctx.scale(iconSize / 24, iconSize / 24);
  ctx.fillStyle = iconColor;
  ctx.strokeStyle = iconColor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Solid headband.
  ctx.lineWidth = 2.15;
  ctx.beginPath();
  ctx.arc(12, 11.7, 8.15, Math.PI, Math.PI * 2);
  ctx.stroke();

  // Solid earcups, slightly splayed like the reference mark.
  const cup = (x, y, rotation) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(-2.2, -4.1);
    ctx.arcTo(2.2, -4.1, 2.2, 0, 2.2);
    ctx.arcTo(2.2, 4.1, 0, 4.1, 2.2);
    ctx.arcTo(-2.2, 4.1, -2.2, 0, 2.2);
    ctx.arcTo(-2.2, -4.1, 0, -4.1, 2.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  cup(4.45, 15.7, -0.075);
  cup(19.55, 15.7, 0.075);
  ctx.restore();
}

function makeStoryCanvas(album) {
  const size = STORY_TEXTURE_SIZE;
  const scale = size / STORY_REFERENCE_CARD;
  const pad = STORY_PAD * scale;
  const bottom = STORY_BOTTOM * scale;
  const buttonSize = STORY_BUTTON * scale;
  const gap = STORY_GAP * scale;
  const descSize = 14 * scale;
  const descLine = 24 * scale;
  const creditSize = 12 * scale;
  const creditLine = 18 * scale;
  const creditGap = 4 * scale;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const scrim = ctx.createLinearGradient(0, size * 0.3, 0, size);
  scrim.addColorStop(0, "rgba(4, 5, 7, 0)");
  scrim.addColorStop(0.16, "rgba(4, 5, 7, 0.08)");
  scrim.addColorStop(0.56, "rgba(4, 5, 7, 0.56)");
  scrim.addColorStop(1, "rgba(4, 5, 7, 0.84)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, size, size);

  const buttonX = size - pad - buttonSize;
  const buttonY = size - bottom - buttonSize;
  const copyWidth = buttonX - gap - pad;
  const copyBottom = size - bottom;
  const creditTop = copyBottom - creditLine;

  ctx.font = `200 ${descSize}px ${STORY_FONT_FAMILY}`;
  const lines = wrapStoryText(ctx, album.description || "", copyWidth, 3);
  const descTop = creditTop - creditGap - lines.length * descLine;

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  lines.forEach((line, index) => {
    ctx.fillText(line, pad, descTop + descLine * (index + 0.5));
  });

  ctx.font = `200 ${creditSize}px ${STORY_FONT_FAMILY}`;
  const credit = fitStoryLine(
    ctx,
    `${album.title} — ${album.artist}`,
    copyWidth,
  );
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.fillText(credit, pad, creditTop + creditLine / 2);

  drawStoryButton(
    ctx,
    buttonX + buttonSize / 2,
    buttonY + buttonSize / 2,
    buttonSize,
    scale,
  );

  return canvas;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Image failed: ${src}`));
    image.decoding = "async";
    image.src = src;
  });
}

function makeSquareCover(image) {
  const c = document.createElement("canvas");
  c.width = TEXTURE_SIZE;
  c.height = TEXTURE_SIZE;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#101113";
  ctx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);

  const sourceSize = Math.min(image.naturalWidth, image.naturalHeight);
  const sx = (image.naturalWidth - sourceSize) / 2;
  const sy = (image.naturalHeight - sourceSize) / 2;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    image,
    sx,
    sy,
    sourceSize,
    sourceSize,
    0,
    0,
    TEXTURE_SIZE,
    TEXTURE_SIZE,
  );
  return c;
}

/**
 * Each of the four sides is made by stretching a thin band from the
 * matching edge of the front artwork. It reads as one continuous,
 * wrapped print rather than four blank cardboard edges.
 */
function makeEdgeCanvas(coverCanvas, side) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const w = coverCanvas.width;
  const h = coverCanvas.height;
  const band = 0.145;

  let sx = 0;
  let sy = 0;
  let sw = w;
  let sh = h;

  if (side === "right") {
    sx = w * (1 - band);
    sw = w * band;
  } else if (side === "left") {
    sw = w * band;
  } else if (side === "top") {
    sh = h * band;
  } else {
    sy = h * (1 - band);
    sh = h * band;
  }

  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(coverCanvas, sx, sy, sw, sh, 0, 0, c.width, c.height);

  // Keep the wrapped edge readable as artwork, with just enough shade
  // to give the slab physical weight.
  ctx.fillStyle = "rgba(4, 5, 6, 0.14)";
  ctx.fillRect(0, 0, c.width, c.height);

  const sheen = ctx.createLinearGradient(0, 0, c.width, c.height);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.13)");
  sheen.addColorStop(0.22, "rgba(255, 255, 255, 0.02)");
  sheen.addColorStop(0.62, "rgba(0, 0, 0, 0.04)");
  sheen.addColorStop(1, "rgba(0, 0, 0, 0.16)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, c.width, c.height);

  // A hairline of the cover's own light along the inner edge.
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.fillRect(0, 0, c.width, 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
  ctx.fillRect(0, c.height - 2, c.width, 2);

  return c;
}

function flipFrontFaceUVs(geometry) {
  const group = geometry.groups.find((g) => g.materialIndex === 4);
  const uv = geometry.getAttribute("uv");
  const index = geometry.index;
  if (!group || !uv || !index) return;

  const visited = new Set();
  for (let i = group.start; i < group.start + group.count; i += 1) {
    const vertex = index.getX(i);
    if (visited.has(vertex)) continue;
    visited.add(vertex);
    uv.setXY(vertex, 1 - uv.getX(vertex), 1 - uv.getY(vertex));
  }
  uv.needsUpdate = true;
}

function makeTexture(source, anisotropy) {
  const texture = new THREE.CanvasTexture(source);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function makeWash(coverCanvas) {
  const c = document.createElement("canvas");
  c.width = 72;
  c.height = 72;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(coverCanvas, 0, 0, 72, 72);

  try {
    return c.toDataURL("image/jpeg", 0.64);
  } catch {
    return null;
  }
}

/* ── focus & atmosphere ─────────────────────────────────────── */

let activeWash = 0;
let currentThemeWash = null;
let washTimer = 0;

function applyTheme(record, immediate = false) {
  if (!record) return;

  const root = document.documentElement;
  root.style.setProperty("--accent", record.palette.accentCss);

  orbEls[0].style.backgroundColor = record.palette.accentCss;
  orbEls[1].style.backgroundColor = record.palette.primaryCss;
  orbEls[2].style.backgroundColor = record.palette.secondaryCss;

  window.clearTimeout(washTimer);

  const paintWash = () => {
    if (!record.wash || record.wash === currentThemeWash) return;

    currentThemeWash = record.wash;
    const incomingIndex = 1 - activeWash;
    const incoming = washEls[incomingIndex];
    const outgoing = washEls[activeWash];

    incoming.style.backgroundImage = `url("${record.wash}")`;
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    activeWash = incomingIndex;
  };

  if (immediate) {
    paintWash();
  } else {
    // Colours react instantly; the photographic wash waits just long enough
    // for a fast flick through the shelf not to strobe.
    washTimer = window.setTimeout(paintWash, 190);
  }
}


/* ── world axis gizmo ───────────────────────────────────────── */

const axisGizmoItems = [
  {
    line: document.getElementById("axisLineX"),
    dot: document.getElementById("axisDotX"),
    label: document.getElementById("axisLabelX"),
    marker: "url(#axisArrowX)",
    direction: new THREE.Vector3(1, 0, 0),
    depthLabel: [32, 55],
  },
  {
    line: document.getElementById("axisLineY"),
    dot: document.getElementById("axisDotY"),
    label: document.getElementById("axisLabelY"),
    marker: "url(#axisArrowY)",
    direction: new THREE.Vector3(0, 1, 0),
    depthLabel: [54, 31],
  },
  {
    line: document.getElementById("axisLineZ"),
    dot: document.getElementById("axisDotZ"),
    label: document.getElementById("axisLabelZ"),
    marker: "url(#axisArrowZ)",
    direction: new THREE.Vector3(0, 0, 1),
    depthLabel: [54, 55],
  },
];

const axisInverse = new THREE.Quaternion();
const axisScratch = new THREE.Vector3();

function updateAxisGizmo(camera) {
  axisInverse.copy(camera.quaternion).invert();

  const cx = 42;
  const cy = 42;
  const radius = 24;
  const labelRadius = 33;

  for (const item of axisGizmoItems) {
    if (!item.line || !item.dot || !item.label) continue;

    axisScratch.copy(item.direction).applyQuaternion(axisInverse);

    let dx = axisScratch.x * radius;
    let dy = -axisScratch.y * radius;
    const screenLength = Math.hypot(dx, dy);

    if (screenLength < 6) {
      // Axis almost parallel to the view: show its + end as a dot.
      item.line.setAttribute("x2", String(cx));
      item.line.setAttribute("y2", String(cy));
      item.line.setAttribute("marker-end", "none");
      item.line.style.opacity = "0.18";

      item.dot.setAttribute("cx", String(cx));
      item.dot.setAttribute("cy", String(cy));
      item.dot.setAttribute("r", axisScratch.z >= 0 ? "3.1" : "2.2");
      item.dot.style.opacity = axisScratch.z >= 0 ? "1" : "0.22";

      item.label.setAttribute("x", String(item.depthLabel[0]));
      item.label.setAttribute("y", String(item.depthLabel[1]));
      item.label.style.opacity = axisScratch.z >= 0 ? "1" : "0.55";
    } else {
      const nx = dx / screenLength;
      const ny = dy / screenLength;
      const endX = cx + dx;
      const endY = cy + dy;

      item.line.setAttribute("x2", String(endX));
      item.line.setAttribute("y2", String(endY));
      item.line.setAttribute("marker-end", item.marker);
      item.line.style.opacity = "0.9";

      item.dot.setAttribute("cx", String(endX));
      item.dot.setAttribute("cy", String(endY));
      item.dot.setAttribute("r", "2");
      item.dot.style.opacity = "0.9";

      item.label.setAttribute("x", String(cx + nx * labelRadius));
      item.label.setAttribute("y", String(cy + ny * labelRadius));
      item.label.style.opacity = "1";
    }
  }
}

/* ── camera inspector ───────────────────────────────────────── */

const shelfProbe = new THREE.Vector3();

/**
 * Solve the world-Y offset that puts the focused sleeve on the camera's
 * vertical mid-line. World Y stays vertical under X/Y camera rotations,
 * so shifting the whole stack in Y is enough.
 */
function recenterShelfForCamera(camera) {
  camera.updateMatrixWorld(true);

  const screenY = (worldY) => {
    shelfProbe.set(0, worldY, 0).project(camera);
    return shelfProbe.y;
  };

  let y = shelfCenterY;
  for (let i = 0; i < 4; i += 1) {
    const value = screenY(y);
    if (Math.abs(value) < 0.00001) break;

    const ep = 0.05;
    const valueAtNext = screenY(y + ep);
    const slope = (valueAtNext - value) / ep;
    if (!Number.isFinite(slope) || Math.abs(slope) < 0.00001) break;

    y = clamp(y - value / slope, -30, 30);
  }

  shelfCenterY = y;
}

function setDefaultCameraPose(camera) {
  camera.rotation.order = CAMERA_ROTATION_ORDER;
  camera.position.copy(CAMERA_POSITION);
  camera.rotation.set(
    THREE.MathUtils.degToRad(CAMERA_DEFAULT_ROTATION.x),
    THREE.MathUtils.degToRad(CAMERA_DEFAULT_ROTATION.y),
    THREE.MathUtils.degToRad(CAMERA_DEFAULT_ROTATION.z),
    CAMERA_ROTATION_ORDER,
  );
  camera.updateMatrixWorld(true);
}

function setupCameraPanel(camera, records = []) {
  const panel = document.getElementById("cameraPanel");
  const launcher = document.getElementById("cameraLauncher");
  const closeBtn = document.getElementById("cameraClose");
  const autoAimBtn = document.getElementById("cameraAutoAim");
  const resetBtn = document.getElementById("cameraReset");
  const copyBtn = document.getElementById("cameraCopy");
  const statusEl = document.getElementById("cameraStatus");
  const nowPanel = document.querySelector(".now");

  if (!panel || !launcher || !closeBtn || !autoAimBtn) return;

  const limits = {
    position: {
      x: [-10, 10],
      y: [0, 14],
      z: [0.5, 18],
    },
    rotation: {
      x: [-180, 180],
      y: [-180, 180],
      z: [-180, 180],
    },
    layout: {
      spacing: [0.5, 3],
      thickness: [0.02, 0.35],
      tiltUpper: [-180, 180],
      tiltLower: [-180, 180],
    },
  };

  const defaultStatus = "拖动即生效 · 选中唱片始终居中";
  const ranges = new Map();
  const numbers = new Map();

  panel.querySelectorAll(".camera-range").forEach((input) => {
    ranges.set(`${input.dataset.kind}:${input.dataset.axis}`, input);
  });
  panel.querySelectorAll(".camera-number").forEach((input) => {
    numbers.set(`${input.dataset.kind}:${input.dataset.axis}`, input);
  });

  let autoAim = CAMERA_DEFAULT_AUTO_AIM;
  let statusTimer = 0;

  const applySleeveThickness = () => {
    const scaleZ = sleeveThickness / COVER_DEPTH;
    for (const record of records) {
      record.mesh.scale.z = scaleZ;
      record.storyMesh.position.z = sleeveThickness / 2 + 0.008;
      record.glow.position.z = -sleeveThickness / 2 - 0.11;
    }
  };

  const roundForPanel = (value, digits = 1) => {
    const factor = 10 ** digits;
    const rounded = Math.round(value * factor) / factor;
    return Number.isFinite(rounded) ? rounded : 0;
  };

  const cameraState = () => {
    const p = camera.position;
    const r = camera.rotation;
    return {
      position: {
        x: Math.round(p.x * 100) / 100,
        y: Math.round(p.y * 100) / 100,
        z: Math.round(p.z * 100) / 100,
      },
      rotation: {
        x: Math.round(THREE.MathUtils.radToDeg(r.x) * 100) / 100,
        y: Math.round(THREE.MathUtils.radToDeg(r.y) * 100) / 100,
        z: Math.round(THREE.MathUtils.radToDeg(r.z) * 100) / 100,
      },
      fov: camera.fov,
      rotationOrder: camera.rotation.order,
      autoAim,
      layout: {
        spacing: Number(shelfPitch.toFixed(3)),
        thickness: Number(sleeveThickness.toFixed(3)),
        tiltUpper: Math.round(tiltUpper * 10) / 10,
        tiltLower: Math.round(tiltLower * 10) / 10,
      },
    };
  };

  const syncPanel = (skipInput = null) => {
    const p = camera.position;
    const r = camera.rotation;
    const values = {
      position: { x: p.x, y: p.y, z: p.z },
      rotation: {
        x: THREE.MathUtils.radToDeg(r.x),
        y: THREE.MathUtils.radToDeg(r.y),
        z: THREE.MathUtils.radToDeg(r.z),
      },
      layout: {
        spacing: shelfPitch,
        thickness: sleeveThickness,
        tiltUpper,
        tiltLower,
      },
    };

    const digitsFor = (kind, axis) => {
      if (kind === "position") return 2;
      if (kind === "layout") {
        return axis === "spacing" || axis === "thickness" ? 2 : 1;
      }
      return 1;
    };

    for (const kind of ["position", "rotation", "layout"]) {
      for (const axis of [
        "x",
        "y",
        "z",
        "spacing",
        "thickness",
        "tiltUpper",
        "tiltLower",
      ]) {
        const key = `${kind}:${axis}`;
        const value = values[kind]?.[axis];
        if (value === undefined) continue;
        const range = ranges.get(key);
        const number = numbers.get(key);
        const digits = digitsFor(kind, axis);

        if (range) range.value = String(value);
        if (number && number !== skipInput) {
          number.value = roundForPanel(value, digits).toFixed(digits);
        }
      }
    }
  };

  const updateAutoAimButton = () => {
    autoAimBtn.classList.toggle("is-on", autoAim);
    autoAimBtn.setAttribute("aria-pressed", String(autoAim));
  };

  const setAutoAim = (value) => {
    autoAim = value;
    if (autoAim) camera.lookAt(0, 0, 0);
    cameraLastTouched = performance.now();
    camera.updateMatrixWorld(true);
    recenterShelfForCamera(camera);
    updateAutoAimButton();
    syncPanel();
  };

  const applyCameraAxis = (kind, axis, rawValue, skipInput = null) => {
    const value = Number.parseFloat(rawValue);
    if (!Number.isFinite(value)) return;

    const [min, max] = limits[kind][axis];
    const clamped = clamp(value, min, max);

    if (kind === "layout") {
      if (axis === "spacing") shelfPitch = clamped;
      if (axis === "thickness") {
        sleeveThickness = clamped;
        applySleeveThickness();
      }
      if (axis === "tiltUpper") tiltUpper = clamped;
      if (axis === "tiltLower") tiltLower = clamped;
      syncPanel(skipInput);
      return;
    }

    if (kind === "position") {
      camera.position[axis] = clamped;
      if (autoAim) camera.lookAt(0, 0, 0);
    } else {
      // Touching a rotation slider takes over from auto-aim.
      if (autoAim) {
        autoAim = false;
        updateAutoAimButton();
      }
      camera.rotation[axis] = THREE.MathUtils.degToRad(clamped);
    }

    cameraLastTouched = performance.now();
    camera.updateMatrixWorld(true);
    recenterShelfForCamera(camera);
    syncPanel(skipInput);
  };

  ranges.forEach((range) => {
    range.addEventListener("input", () => {
      applyCameraAxis(range.dataset.kind, range.dataset.axis, range.value);
    });
  });

  numbers.forEach((number) => {
    number.addEventListener("input", () => {
      applyCameraAxis(
        number.dataset.kind,
        number.dataset.axis,
        number.value,
        number,
      );
    });

    number.addEventListener("blur", () => {
      syncPanel();
    });

    number.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        number.blur();
      }
    });
  });

  autoAimBtn.addEventListener("click", () => {
    setAutoAim(!autoAim);
  });

  resetBtn?.addEventListener("click", () => {
    setDefaultCameraPose(camera);
    autoAim = CAMERA_DEFAULT_AUTO_AIM;
    shelfPitch = SHELF_PITCH;
    sleeveThickness = COVER_DEPTH;
    tiltUpper = DEFAULT_TILT_UPPER;
    tiltLower = DEFAULT_TILT_LOWER;
    applySleeveThickness();
    cameraLastTouched = performance.now();
    camera.updateMatrixWorld(true);
    recenterShelfForCamera(camera);
    updateAutoAimButton();
    syncPanel();
    flashStatus("参数已复位");
  });

  copyBtn?.addEventListener("click", async () => {
    const data = cameraState();
    const text = JSON.stringify(data, null, 2);
    console.info("COVERFLOW camera:", data);

    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      try {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        helper.style.pointerEvents = "none";
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand("copy");
        helper.remove();
      } catch {
        copied = false;
      }
    }

    flashStatus(copied ? "参数已复制" : "参数已输出到控制台");
  });

  const flashStatus = (message) => {
    if (!statusEl) return;
    window.clearTimeout(statusTimer);
    statusEl.textContent = message;
    statusEl.classList.add("is-note");
    statusTimer = window.setTimeout(() => {
      statusEl.textContent = defaultStatus;
      statusEl.classList.remove("is-note");
    }, 1800);
  };

  const setPanelOpen = (open) => {
    app.classList.toggle("is-camera-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    panel.inert = !open;
    if (nowPanel) nowPanel.inert = open;
    launcher.setAttribute("aria-expanded", String(open));
    launcher.tabIndex = open ? -1 : 0;

    if (open) syncPanel();
  };

  launcher.addEventListener("click", () => {
    setPanelOpen(true);
    closeBtn.focus({ preventScroll: true });
  });

  closeBtn.addEventListener("click", () => {
    setPanelOpen(false);
    launcher.focus({ preventScroll: true });
  });

  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setPanelOpen(false);
      launcher.focus({ preventScroll: true });
    }
  });

  updateAutoAimButton();
  applySleeveThickness();
  syncPanel();
  setPanelOpen(false);

  if (window.coverflow) {
    window.coverflow.camera = () => cameraState();

    window.coverflow.setCamera = (next = {}) => {
      if (next.position) {
        for (const axis of ["x", "y", "z"]) {
          const value = Number(next.position[axis]);
          if (!Number.isFinite(value)) continue;
          const [min, max] = limits.position[axis];
          camera.position[axis] = clamp(value, min, max);
        }
      }

      if (typeof next.autoAim === "boolean") {
        autoAim = next.autoAim;
      }

      if (next.rotation) {
        autoAim = false;
        for (const axis of ["x", "y", "z"]) {
          const value = Number(next.rotation[axis]);
          if (!Number.isFinite(value)) continue;
          const [min, max] = limits.rotation[axis];
          camera.rotation[axis] = THREE.MathUtils.degToRad(
            clamp(value, min, max),
          );
        }
      } else if (autoAim) {
        camera.lookAt(0, 0, 0);
      }

      cameraLastTouched = performance.now();
      camera.updateMatrixWorld(true);
      recenterShelfForCamera(camera);
      updateAutoAimButton();
      syncPanel();
      return cameraState();
    };
  }
}

/* ── the per-frame shelf motion ─────────────────────────────── */

const scratch = {
  dummy: new THREE.Object3D(),
  quaternion: new THREE.Quaternion(),
  euler: new THREE.Euler(0, 0, 0, "YXZ"),
  forward: new THREE.Vector3(),
  screenPoint: new THREE.Vector3(),
};

let dustField = null;
let cameraLastTouched = -Infinity;

function updateShelf({ records, state, camera, dt, time, onFocusChange }) {
  const previousScroll = state.scroll;
  const scrollEase = 1 - Math.exp(-dt * 8.6);
  state.scroll += (state.scrollTarget - state.scroll) * scrollEase;

  if (Math.abs(state.scrollTarget - state.scroll) < 0.00035) {
    state.scroll = state.scrollTarget;
  }

  const instantVelocity = (state.scroll - previousScroll) / dt;
  state.scrollVelocity = damp(
    state.scrollVelocity,
    instantVelocity,
    4.2,
    dt,
  );

  const nearest =
    state.selected >= 0
      ? state.selected
      : clamp(Math.round(state.scroll), 0, records.length - 1);

  if (nearest !== state.focus) {
    onFocusChange(nearest);
  }

  const dragTilt = clamp(-state.scrollVelocity * 0.011, -0.075, 0.075);
  const releasingSelection = state.pagingPhase === "retract";
  const nowMs = performance.now();
  const pageMotion = state.pageMotion;

  for (let i = 0; i < records.length; i += 1) {
    const record = records[i];
    const selected = i === state.selected;
    const distance = i - state.scroll;

    let pageTween = null;
    if (pageMotion?.old?.index === i && nowMs < pageMotion.old.end) {
      pageTween = pageMotion.old;
    } else if (
      pageMotion?.next?.index === i &&
      nowMs >= pageMotion.next.start &&
      nowMs < pageMotion.next.end
    ) {
      pageTween = pageMotion.next;
    }

    const relativeY = -distance * shelfPitch;

    const screenPoint = scratch.screenPoint
      .copy(record.group.position)
      .project(camera);
    const screenY =
      (-screenPoint.y * 0.5 + 0.5) * app.clientHeight;
    const wantedTilt = THREE.MathUtils.degToRad(
      screenY < app.clientHeight * 0.5 ? tiltUpper : tiltLower,
    );
    record.tiltCurrent = damp(record.tiltCurrent, wantedTilt, 7, dt);

    let targetX = 0;
    let targetY = shelfCenterY + relativeY;
    let targetZ = -Math.min(Math.abs(distance), 4) * 0.024;
    let targetScale = 1 - Math.min(Math.abs(distance), 3) * 0.012;

    if (selected && !releasingSelection) {
      // Put the selected sleeve on the camera's centre ray, always facing
      // the lens. This keeps it centred no matter how the camera is posed.
      camera.getWorldDirection(scratch.forward);
      targetX =
        camera.position.x + scratch.forward.x * CAMERA_FOCUS_DISTANCE;
      targetY =
        camera.position.y + scratch.forward.y * CAMERA_FOCUS_DISTANCE;
      targetZ =
        camera.position.z + scratch.forward.z * CAMERA_FOCUS_DISTANCE;
      targetScale = 1;
    }

    // All other sleeves slide away uniformly, preserving their spacing.
    // The rows above move up and the rows below move down by the same amount,
    // opening one clear pocket for the selected sleeve.
    if (!selected && state.selected >= 0) {
      const direction = i < state.selected ? 1 : -1;
      // As soon as the selected sleeve starts to rise, the rest of the
      // stack moves in toward it instead of opening a wide empty pocket.
      const pull = NEIGHBOR_PULL * Math.min(1, record.dim * 1.35);
      targetY -= direction * pull;
    }

    if (!selected && state.selected < 0 && !reducedMotion) {
      targetY += Math.sin(time * 0.55 + i * 1.37) * 0.0045;
    }

    const cameraIsBeingAdjusted =
      selected && performance.now() - cameraLastTouched < 220;
    const paging = state.paging;
    // Translation and rotation share one time constant so a sleeve starts
    // turning and moving together, and finishes both at the same moment.
    const motionLambda = selected ? 6.4 : 8.8;
    const positionLambda = paging ? 16 : motionLambda;
    const rotationLambda = paging ? 20 : motionLambda;
    const scaleLambda = paging ? 16 : motionLambda;

    if (pageTween) {
      const raw = clamp(
        (nowMs - pageTween.start) / (pageTween.end - pageTween.start),
        0,
        1,
      );
      const progress = easeInOutCubic(raw);

      record.group.position.lerpVectors(
        pageTween.fromPosition,
        pageTween.toPosition,
        progress,
      );
      record.group.quaternion
        .copy(pageTween.fromQuaternion)
        .slerp(pageTween.toQuaternion, progress);
      record.group.scale.setScalar(
        pageTween.fromScale +
          (pageTween.toScale - pageTween.fromScale) * progress,
      );
    } else {
      if (cameraIsBeingAdjusted) {
        record.group.position.set(targetX, targetY, targetZ);
      } else {
        record.group.position.x = damp(
          record.group.position.x,
          targetX,
          positionLambda,
          dt,
        );
        record.group.position.y = damp(
          record.group.position.y,
          targetY,
          positionLambda,
          dt,
        );
        record.group.position.z = damp(
          record.group.position.z,
          targetZ,
          positionLambda,
          dt,
        );
      }

      const nextScale = damp(
        record.group.scale.x,
        targetScale,
        scaleLambda,
        dt,
      );
      record.group.scale.setScalar(nextScale);

      if (selected && !releasingSelection) {
        scratch.dummy.position.copy(record.group.position);
        scratch.dummy.up.set(0, 1, 0);
        scratch.dummy.lookAt(camera.position);
        scratch.quaternion.copy(scratch.dummy.quaternion);
      } else {
        scratch.euler.set(
          record.tiltCurrent + dragTilt,
          REST_YAW,
          0,
          "YXZ",
        );
        scratch.quaternion.setFromEuler(scratch.euler);
      }

      if (cameraIsBeingAdjusted) {
        record.group.quaternion.copy(scratch.quaternion);
      } else {
        record.group.quaternion.slerp(
          scratch.quaternion,
          1 - Math.exp(-dt * rotationLambda),
        );
      }
    }

    const dimTarget = state.selected >= 0 && !selected ? 1 : 0;
    record.dim = damp(record.dim, dimTarget, paging ? 14 : 6.4, dt);
    const dimStrength = 0.5;
    const shade = 1 - record.dim * dimStrength;
    for (const material of record.materials) {
      material.color.setScalar(shade);
    }

    const storyTarget = record.storyOn ? 1 : 0;
    record.storyMix = damp(record.storyMix, storyTarget, 7.2, dt);
    record.storyMaterial.opacity = record.storyMix;
    record.storyMesh.visible = record.storyMix > 0.002;

    // Selection intentionally has no halo behind the sleeve.
    if (record.glow.visible) {
      record.glow.visible = false;
      record.glowMaterial.opacity = 0;
    }
  }

  updateDust(dt, time);
}

function updateDust(dt, time) {
  const dust = dustField;
  if (!dust || reducedMotion) return;

  const { positions, speeds, seeds, count, points } = dust;
  for (let i = 0; i < count; i += 1) {
    positions[i * 3 + 1] += speeds[i] * dt;
    positions[i * 3] += Math.sin(time * 0.23 + seeds[i]) * 0.0005;

    if (positions[i * 3 + 1] > 4.7) {
      positions[i * 3 + 1] = -4.7;
    }
  }

  points.geometry.attributes.position.needsUpdate = true;
}

/* All module-level state is ready now. Start the room. */
if (renderer) {
  init();
}
