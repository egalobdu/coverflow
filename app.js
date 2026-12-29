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
  {
    file: "box1-7.jpeg",
    title: "Aladdin Sane",
    artist: "David Bowie",
    description:
      "闪电妆与橘红短发，Bowie 把华丽摇滚的焦虑与眩目一起画在脸上。",
  },
  {
    file: "box1-8.jpg",
    title: "Animals",
    artist: "Pink Floyd",
    description:
      "巴特西电站上空飘着粉色飞猪，三段长曲在冷酷的寓言里缓缓升空。",
  },
  {
    file: "box1-9.jpeg",
    title: "The Division Bell",
    artist: "Pink Floyd",
    description:
      "荒原上相对的两尊金属巨像，Gilmour 的吉他让分歧在回声里慢慢和解。",
  },
  {
    file: "box1-10.jpg",
    title: "Mellon Collie and the Infinite Sadness",
    artist: "The Smashing Pumpkins",
    description:
      "维多利亚拼贴铺满暗色天幕，双专辑把忧郁与无限写得盛大而破碎。",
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
  {
    file: "box3-8.jpeg",
    title: "Cinema",
    artist: "The Marías",
    description:
      "深红房间里的白色天鹅，The Marías 用慵懒的贝斯与气声拍出一部慢镜头电影。",
  },
  {
    file: "box3-9.jpg",
    title: "Skeletons",
    artist: "KESHI",
    description:
      "楼梯间的一次闪光定格，KESHI 把 Lo-Fi 吉他与心事藏进骨架般的旋律里。",
  },
  {
    file: "box3-10.jpeg",
    title: "Marvin the Album",
    artist: "Frente!",
    description:
      "橘色鱼群与涂鸦白影，Frente! 用清脆的独立流行唱出九十年代的轻快与古怪。",
  },
  {
    file: "box3-11.jpg",
    title: "Dookie",
    artist: "Green Day",
    description:
      "漫画式的炸弹与混乱人群，Green Day 用三分钟朋克把九十年代的躁动点燃。",
  },
];

const BOX4_ALBUMS = [
  {
    file: "box4-1.jpeg",
    title: "Sabina之淚",
    artist: "My Little Airport",
    description:
      "黑白闪光灯下的叛逆肖像，My Little Airport 把青春期的倔强与眼泪唱成一首首小诗。",
  },
  {
    file: "box4-2.jpeg",
    title: "在動物園散步才是正經事",
    artist: "My Little Airport",
    description:
      "白衬衫与窗边的午后，两个女孩用轻快的吉他和悄悄话记录初恋般的小事。",
  },
  {
    file: "box4-3.jpg",
    title: "介乎法國與旺角的詩意",
    artist: "My Little Airport",
    description:
      "蓝白红的法式拼贴与港式街角，MLA 用俏皮旋律写下关于成长与城市的诗。",
  },
  {
    file: "box4-4.jpeg",
    title: "寂寞的星期五",
    artist: "My Little Airport",
    description:
      "黑色眼圈的小丑妆容，寂寞周五的合成器与呢喃，把都市人的孤独唱得轻盈。",
  },
  {
    file: "box4-5.jpg",
    title: "適婚的年齡",
    artist: "My Little Airport",
    description:
      "米色柔光里的近景凝视，MLA 把适婚年纪的犹疑与温柔藏进一首首短歌。",
  },
  {
    file: "box4-6.jpeg",
    title: "我們在炎熱與抑鬱的夏天，無法停止抽煙",
    artist: "My Little Airport",
    description:
      "黑白照片里两个女孩低头点烟，炎热又抑郁的夏天被写成一张青涩的独立流行唱片。",
  },
  {
    file: "box4-7.jpeg",
    title: "你說之後會找我",
    artist: "My Little Airport",
    description:
      "暖色毛衣与老式木窗，MLA 用懒散的节奏讲述那些失约与再相见的旧故事。",
  },
];

const ALL_ALBUMS = [
  ...ALBUMS,
  ...BOX1_ALBUMS,
  ...BOX3_ALBUMS,
  ...BOX4_ALBUMS,
];

// Description art shown above the shelf for each crate, in sequence order:
// 0 = 第一箱, 1 = 中箱, 2 = 第三箱, 3 = 第四箱.
const BOX_DESCRIPTION_FILES = [
  "box1-Description.png",
  "collection-description.png",
  "box3-Description.png",
  "box4-Description.png",
];

// Bottom interaction bar art for each crate, in the same sequence order.
const BOX_INTERACTION_FILES = [
  "box1-interactionBar.png",
  "interaction-bar.png",
  "box3-interactionBar.png",
  "box4-interactionBar.png",
];

// Home screen caption below the crate, one entry per sequence. The avatar is
// cropped out of that crate's description PNG (bbox in the 2x PNG pixels).
const HOME_CAPTIONS = [
  {
    title: "具有神秘色彩的摇滚系列",
    author: "沙漠里的喵",
    file: "box1-Description.png",
    avatar: [197, 144, 228, 175],
    avatarUrl: "",
  },
  {
    title: "我的后摇系列",
    author: "Adonisas",
    file: "collection-description.png",
    avatar: [206, 184, 237, 212],
    avatarUrl: "",
  },
  {
    title: "具有艺术价值的唱片封面",
    author: "Egalobdu",
    file: "box3-Description.png",
    avatar: [204, 144, 235, 175],
    avatarUrl: "",
  },
  {
    title: "香港Indie Pop推荐",
    author: "Selene",
    file: "box4-Description.png",
    avatar: [219, 146, 249, 175],
    avatarUrl: "",
  },
];
const HOME_CAPTION_DASH_COUNT = 5;

async function buildHomeCaptionAvatars() {
  await Promise.all(
    HOME_CAPTIONS.map(async (caption) => {
      try {
        const image = await loadImage(encodeURI(caption.file));
        const [x0, y0, x1, y1] = caption.avatar;
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        const half = 19;
        const size = 128;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
        ctx.clip();
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(
          image,
          cx - half,
          cy - half,
          half * 2,
          half * 2,
          0,
          0,
          size,
          size,
        );
        caption.avatarUrl = canvas.toDataURL("image/png");
      } catch (error) {
        caption.avatarUrl = "";
      }
    }),
  );
}

/* ── tuning ─────────────────────────────────────────────────── */

const COVER_SIZE = 1.96;
const COVER_DEPTH = 0.03;
const SHELF_PITCH = 0.8;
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
const INITIAL_INDEX = 15;

let tiltUpper = DEFAULT_TILT_UPPER;
let tiltLower = DEFAULT_TILT_LOWER;

const TEXTURE_SIZE = 768;
// Covers get a slight rounded corner: 2 px at the 230 px home crate cover.
const COVER_CORNER_RADIUS_PX = 2;
const HOME_FRONT_COVER_PX = 230;
const COVER_CORNER_RADIUS_UV = COVER_CORNER_RADIUS_PX / HOME_FRONT_COVER_PX;
const STORY_TEXTURE_SIZE = 768;
const STORY_PAD = 16;
const STORY_BOTTOM = 18;
const STORY_BUTTON = 46;
const STORY_GAP = 12;
// The extracted sleeve is displayed at 322 × 322 CSS px on the 402 × 874
// stage (the 1.96-unit cover at focus distance 8.2 would naturally be
// 331.28px, so it is scaled by SELECTED_SCALE).
const STORY_REFERENCE_CARD = 322;
const FOCUS_PX_PER_UNIT =
  874 /
  (2 *
    CAMERA_FOCUS_DISTANCE *
    Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)));
const SELECTED_SCALE =
  STORY_REFERENCE_CARD / (COVER_SIZE * FOCUS_PX_PER_UNIT);
const DRAG_PX_PER_RECORD = 238;
const MAX_PIXEL_RATIO = 2;
const PAGE_RETRACT_MS = 500;
const PAGE_EXTRACT_MS = 500;
const PAGE_OVERLAP_AT = PAGE_RETRACT_MS * 0.5;

/* ── DOM ────────────────────────────────────────────────────── */

const app = document.getElementById("app");
const canvas = document.getElementById("stage");
const stageSnap = document.createElement("canvas");
stageSnap.id = "stageSnap";
stageSnap.className = "stage-snap";
stageSnap.setAttribute("aria-hidden", "true");
if (canvas && canvas.parentNode) {
  canvas.parentNode.insertBefore(stageSnap, canvas.nextSibling);
}
const crateMaskCanvas = document.getElementById("crateMask");
const crateMaskCtx = crateMaskCanvas
  ? crateMaskCanvas.getContext("2d")
  : null;
const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loaderBar");
const loaderNumber = document.getElementById("loaderNumber");
const fallback = document.getElementById("fallback");
const orbEls = [
  document.querySelector(".orb--a"),
  document.querySelector(".orb--b"),
  document.querySelector(".orb--c"),
];
const rail = document.getElementById("rail");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const stateLabel = document.getElementById("stateLabel");
const hintText = document.getElementById("hintText");
const closeBtn = document.getElementById("closeBtn");
const headerBack = document.getElementById("headerBack");
const collectionArtLayers = [
  document.getElementById("collectionArtCurrent"),
  document.getElementById("collectionArtIncoming"),
].filter(Boolean);
const interactionArtLayers = [
  document.getElementById("interactionArtCurrent"),
  document.getElementById("interactionArtIncoming"),
].filter(Boolean);
const homeCaptionTitle = document.getElementById("homeCaptionTitle");
const homeCaptionAuthor = document.getElementById("homeCaptionAuthor");
const homeCaptionAvatar = document.getElementById("homeCaptionAvatar");
const homeCaptionDashes = Array.from(
  document.querySelectorAll("#homeCaptionDashes span"),
);
const crateBlurEls = Array.from(document.querySelectorAll(".crate-blur"));

// Update the home caption (title / author / avatar / active dash) for a crate.
const setHomeCaption = (sequenceId) => {
  const caption = HOME_CAPTIONS[sequenceId] || HOME_CAPTIONS[1];
  if (!caption) return;
  if (homeCaptionTitle) homeCaptionTitle.textContent = caption.title;
  if (homeCaptionAuthor) homeCaptionAuthor.textContent = caption.author;
  if (homeCaptionAvatar) {
    if (caption.avatarUrl) homeCaptionAvatar.src = caption.avatarUrl;
    homeCaptionAvatar.alt = caption.author;
  }
  const activeDash = Math.max(
    0,
    Math.min(HOME_CAPTION_DASH_COUNT - 1, sequenceId + 1),
  );
  homeCaptionDashes.forEach((dash, index) => {
    dash.classList.toggle("is-active", index === activeDash);
  });
};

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
  // In the crate detail view the back icon is the only header hot zone, and
  // it returns to the home screen. Fall back to putting a lifted sleeve back.
  if (window.coverflow?.back?.()) return;
  window.coverflow?.close?.();
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── crate art (top description + bottom interaction bar) ───── */

// On a crate switch the visible art fades fully out first, and only after
// that has finished does the new crate's art fade in. The description PNG
// and the bottom interaction bar PNG share this timing and logic.
const DESCRIPTION_FADE_OUT_MS = 300;
const DESCRIPTION_FADE_IN_MS = 600;
app.style.setProperty("--desc-fade-out", `${DESCRIPTION_FADE_OUT_MS}ms`);
app.style.setProperty("--desc-fade-in", `${DESCRIPTION_FADE_IN_MS}ms`);

// Preload every crate art file so the fades never wait on the network.
[...BOX_DESCRIPTION_FILES, ...BOX_INTERACTION_FILES].forEach((file) => {
  const image = new Image();
  image.src = file;
});

// Build a switcher for a pair of stacked <img> layers. `files[sequenceId]`
// is the PNG for that crate, `altText` is its accessible label. Two layers
// let the old PNG fade out completely before the new one fades in.
const makeCrateArtSwitcher = (layers, files, altText) => {
  let layerIndex = 0;
  let sequence = -1;
  let timer = 0;
  const applySource = (layer, file, sequenceId) => {
    layer.src = file;
    layer.dataset.sequence = String(sequenceId);
  };
  return (sequenceId, immediate = false) => {
    if (!layers.length) return;
    if (sequenceId === sequence) return;
    const file = files[sequenceId] ?? files[1];
    const first = sequence < 0;
    sequence = sequenceId;
    const active = layers[layerIndex];
    const next = layers[1 - layerIndex];
    if (first || immediate || reducedMotion) {
      window.clearTimeout(timer);
      timer = 0;
      active.classList.remove("is-leaving");
      applySource(active, file, sequenceId);
      active.alt = altText;
      active.removeAttribute("aria-hidden");
      active.classList.add("is-current");
      next.classList.remove("is-current", "is-leaving");
      next.alt = "";
      next.setAttribute("aria-hidden", "true");
      return;
    }
    window.clearTimeout(timer);
    timer = 0;
    // Phase 1: fade the current art out completely. The incoming PNG is
    // staged underneath (opacity 0) so it is decoded before phase 2.
    next.classList.remove("is-current", "is-leaving");
    applySource(next, file, sequenceId);
    next.alt = altText;
    next.removeAttribute("aria-hidden");
    active.alt = "";
    active.setAttribute("aria-hidden", "true");
    active.classList.add("is-leaving");
    active.classList.remove("is-current");
    layerIndex = 1 - layerIndex;
    // Phase 2: only once phase 1 has finished, fade the new art in.
    timer = window.setTimeout(() => {
      timer = 0;
      active.classList.remove("is-leaving");
      next.classList.add("is-current");
    }, DESCRIPTION_FADE_OUT_MS);
  };
};

const setBoxDescription = makeCrateArtSwitcher(
  collectionArtLayers,
  BOX_DESCRIPTION_FILES,
  "淘碟箱描述",
);
const setBoxInteraction = makeCrateArtSwitcher(
  interactionArtLayers,
  BOX_INTERACTION_FILES,
  "唱片互动区",
);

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

/* ── palette extraction (AndroidX Palette port) ───────────────
   Ported from the Java implementation in bigfat-will/palette
   (ColorCutQuantizer + Palette targets + ColorUtils). */

const PALETTE_MAX_COLORS = 32;
const PALETTE_RESIZE_AREA = 112 * 112;
// Which Palette swatch supplies the background colour, in order.
const PALETTE_TYPE_PRIORITY = ["MUTED", "DARK_VIBRANT", "VIBRANT"];

function paletteRgbToHsl(r, g, b) {
  const rf = r / 255;
  const gf = g / 255;
  const bf = b / 255;
  const max = Math.max(rf, gf, bf);
  const min = Math.min(rf, gf, bf);
  const delta = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    if (max === rf) {
      h = ((gf - bf) / delta) % 6;
    } else if (max === gf) {
      h = (bf - rf) / delta + 2;
    } else {
      h = (rf - gf) / delta + 4;
    }
    s = delta / (1 - Math.abs(2 * l - 1));
  }

  h = (h * 60) % 360;
  if (h < 0) h += 360;

  return [
    Math.min(Math.max(h, 0), 360),
    Math.min(Math.max(s, 0), 1),
    Math.min(Math.max(l, 0), 1),
  ];
}

function paletteDefaultFilter(rgb, hsl) {
  // AndroidX Palette.Builder.DEFAULT_FILTER:
  // drop near-black, near-white and the "near red I-line" hues.
  const blackMaxLightness = 0.05;
  const whiteMinLightness = 0.95;
  return !(
    hsl[2] <= blackMaxLightness ||
    hsl[2] >= whiteMinLightness ||
    (hsl[0] >= 10 && hsl[0] <= 37 && hsl[1] <= 0.82)
  );
}

function makePaletteSwatch(rgb, population) {
  return {
    rgb: [rgb[0], rgb[1], rgb[2]],
    packed: (rgb[0] << 16) | (rgb[1] << 8) | rgb[2],
    population,
    hsl: paletteRgbToHsl(rgb[0], rgb[1], rgb[2]),
  };
}

function paletteCutQuantize(pixels, maxColors, filters) {
  const QUANTIZE_WORD_WIDTH = 5;
  const hist = new Int32Array(1 << (QUANTIZE_WORD_WIDTH * 3));

  const quantizeFromRgb888 = (r, g, b) =>
    (((r & 0xff) >> 3) << 10) | (((g & 0xff) >> 3) << 5) | ((b & 0xff) >> 3);
  const quantizedRed = (color) => (color >> 10) & 31;
  const quantizedGreen = (color) => (color >> 5) & 31;
  const quantizedBlue = (color) => color & 31;
  // Matches the Java port's modifyWordWidth(value, 5, 8): a plain shift,
  // so expanded channels are multiples of 8.
  const approximateToRgb888 = (r, g, b) => [
    (r << 3) & 0xff,
    (g << 3) & 0xff,
    (b << 3) & 0xff,
  ];
  const approximateColorToRgb = (color) =>
    approximateToRgb888(
      quantizedRed(color),
      quantizedGreen(color),
      quantizedBlue(color),
    );
  const isAllowed = (rgb, hsl) =>
    filters.every((filter) => filter(rgb, hsl));

  for (let i = 0; i < pixels.length; i += 1) {
    const c = pixels[i];
    hist[quantizeFromRgb888(c >> 16, c >> 8, c)] += 1;
  }

  let distinctColorCount = 0;
  for (let color = 0; color < hist.length; color += 1) {
    if (hist[color] > 0) {
      const rgb = approximateColorToRgb(color);
      if (!isAllowed(rgb, paletteRgbToHsl(rgb[0], rgb[1], rgb[2]))) {
        hist[color] = 0;
      }
      if (hist[color] > 0) distinctColorCount += 1;
    }
  }

  const colors = [];
  for (let color = 0; color < hist.length; color += 1) {
    if (hist[color] > 0) colors.push(color);
  }

  if (distinctColorCount <= maxColors) {
    return colors.map((color) =>
      makePaletteSwatch(approximateColorToRgb(color), hist[color]),
    );
  }

  /* VBox median-cut quantizer (mirrors ColorCutQuantizer.Vbox). */
  const fitBox = (box) => {
    let minRed = 31;
    let maxRed = 0;
    let minGreen = 31;
    let maxGreen = 0;
    let minBlue = 31;
    let maxBlue = 0;
    let count = 0;
    for (let i = box.lower; i <= box.upper; i += 1) {
      const color = colors[i];
      count += hist[color];
      const r = quantizedRed(color);
      const g = quantizedGreen(color);
      const b = quantizedBlue(color);
      if (r > maxRed) maxRed = r;
      if (r < minRed) minRed = r;
      if (g > maxGreen) maxGreen = g;
      if (g < minGreen) minGreen = g;
      if (b > maxBlue) maxBlue = b;
      if (b < minBlue) minBlue = b;
    }
    box.minRed = minRed;
    box.maxRed = maxRed;
    box.minGreen = minGreen;
    box.maxGreen = maxGreen;
    box.minBlue = minBlue;
    box.maxBlue = maxBlue;
    box.population = count;
  };
  const makeBox = (lower, upper) => {
    const box = { lower, upper, population: 0 };
    fitBox(box);
    return box;
  };
  const getVolume = (box) =>
    (box.maxRed - box.minRed + 1) *
    (box.maxGreen - box.minGreen + 1) *
    (box.maxBlue - box.minBlue + 1);
  const canSplit = (box) => 1 + box.upper - box.lower > 1;
  const getLongestDimension = (box) => {
    const redLength = box.maxRed - box.minRed;
    const greenLength = box.maxGreen - box.minGreen;
    const blueLength = box.maxBlue - box.minBlue;
    if (redLength >= greenLength && redLength >= blueLength) return 0; // red
    if (greenLength >= redLength && greenLength >= blueLength) return 1; // green
    return 2; // blue
  };
  const modifySignificantOctet = (dimension, lower, upper) => {
    if (dimension === 0) return;
    for (let i = lower; i <= upper; i += 1) {
      const color = colors[i];
      if (dimension === 1) {
        colors[i] =
          (quantizedGreen(color) << 10) |
          (quantizedRed(color) << 5) |
          quantizedBlue(color);
      } else {
        colors[i] =
          (quantizedBlue(color) << 10) |
          (quantizedGreen(color) << 5) |
          quantizedRed(color);
      }
    }
  };
  const findSplitPoint = (box) => {
    const dimension = getLongestDimension(box);
    modifySignificantOctet(dimension, box.lower, box.upper);
    const slice = colors.slice(box.lower, box.upper + 1).sort((a, b) => a - b);
    for (let i = 0; i < slice.length; i += 1) colors[box.lower + i] = slice[i];
    modifySignificantOctet(dimension, box.lower, box.upper);

    const midPoint = Math.floor(box.population / 2);
    let count = 0;
    for (let i = box.lower; i <= box.upper; i += 1) {
      count += hist[colors[i]];
      if (count >= midPoint) return Math.min(box.upper - 1, i);
    }
    return box.lower;
  };
  const splitBox = (box) => {
    const splitPoint = findSplitPoint(box);
    const newBox = makeBox(splitPoint + 1, box.upper);
    box.upper = splitPoint;
    fitBox(box);
    return newBox;
  };
  const averageSwatch = (box) => {
    let redSum = 0;
    let greenSum = 0;
    let blueSum = 0;
    let totalPopulation = 0;
    for (let i = box.lower; i <= box.upper; i += 1) {
      const color = colors[i];
      const population = hist[color];
      totalPopulation += population;
      redSum += population * quantizedRed(color);
      greenSum += population * quantizedGreen(color);
      blueSum += population * quantizedBlue(color);
    }
    const redMean = Math.floor(redSum / totalPopulation + 0.5);
    const greenMean = Math.floor(greenSum / totalPopulation + 0.5);
    const blueMean = Math.floor(blueSum / totalPopulation + 0.5);
    return makePaletteSwatch(
      approximateToRgb888(redMean, greenMean, blueMean),
      totalPopulation,
    );
  };

  // PriorityQueue<Vbox> ordered by volume, largest first.
  const heap = [];
  const compareBoxes = (a, b) => getVolume(b) - getVolume(a);
  const siftUp = (index) => {
    let k = index;
    const item = heap[k];
    while (k > 0) {
      const parent = (k - 1) >> 1;
      const parentItem = heap[parent];
      if (compareBoxes(item, parentItem) >= 0) break;
      heap[k] = parentItem;
      k = parent;
    }
    heap[k] = item;
  };
  const offerBox = (box) => {
    heap.push(box);
    siftUp(heap.length - 1);
  };
  const siftDown = (index) => {
    const size = heap.length;
    let k = index;
    const item = heap[k];
    const half = size >> 1;
    while (k < half) {
      let child = (k << 1) + 1;
      let childItem = heap[child];
      const right = child + 1;
      if (right < size && compareBoxes(heap[right], childItem) < 0) {
        child = right;
        childItem = heap[right];
      }
      if (compareBoxes(childItem, item) >= 0) break;
      heap[k] = childItem;
      k = child;
    }
    heap[k] = item;
  };
  const pollBox = () => {
    if (!heap.length) return null;
    const result = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      siftDown(0);
    }
    return result;
  };

  offerBox(makeBox(0, colors.length - 1));
  while (heap.length < maxColors) {
    const box = pollBox();
    if (box && canSplit(box)) {
      offerBox(splitBox(box));
      offerBox(box);
    } else {
      break;
    }
  }

  const swatches = [];
  for (const box of heap) {
    const swatch = averageSwatch(box);
    if (isAllowed(swatch.rgb, swatch.hsl)) swatches.push(swatch);
  }
  return swatches;
}

function makePaletteTarget() {
  return {
    sat: [0, 0.5, 1],
    light: [0, 0.5, 1],
    weights: [0.24, 0.52, 0.24],
    exclusive: true,
  };
}

const PALETTE_TARGETS = (() => {
  const lightVibrant = makePaletteTarget();
  lightVibrant.light = [0.55, 0.74, 1];
  lightVibrant.sat = [0.35, 1, 1];

  const vibrant = makePaletteTarget();
  vibrant.light = [0.3, 0.5, 0.7];
  vibrant.sat = [0.35, 1, 1];

  const darkVibrant = makePaletteTarget();
  darkVibrant.light = [0, 0.26, 0.45];
  darkVibrant.sat = [0.35, 1, 1];

  const lightMuted = makePaletteTarget();
  lightMuted.light = [0.55, 0.74, 1];
  lightMuted.sat = [0, 0.3, 0.4];

  const muted = makePaletteTarget();
  muted.light = [0.3, 0.5, 0.7];
  muted.sat = [0, 0.3, 0.4];

  const darkMuted = makePaletteTarget();
  darkMuted.light = [0, 0.26, 0.45];
  darkMuted.sat = [0, 0.3, 0.4];

  return [
    { key: "LIGHT_VIBRANT", target: lightVibrant },
    { key: "VIBRANT", target: vibrant },
    { key: "DARK_VIBRANT", target: darkVibrant },
    { key: "LIGHT_MUTED", target: lightMuted },
    { key: "MUTED", target: muted },
    { key: "DARK_MUTED", target: darkMuted },
  ];
})();

function selectPaletteTargets(swatches) {
  let dominant = null;
  let maxPopulation = -Infinity;
  for (const swatch of swatches) {
    if (swatch.population > maxPopulation) {
      dominant = swatch;
      maxPopulation = swatch.population;
    }
  }
  const maxPop = dominant ? dominant.population : 1;
  const used = new Set();
  const selected = {};

  for (const { key, target } of PALETTE_TARGETS) {
    let weightSum = 0;
    for (const weight of target.weights) if (weight > 0) weightSum += weight;
    const weights = target.weights.map((weight) =>
      weight > 0 && weightSum !== 0 ? weight / weightSum : weight,
    );

    let best = null;
    let bestScore = 0;
    for (const swatch of swatches) {
      const hsl = swatch.hsl;
      if (
        hsl[1] < target.sat[0] ||
        hsl[1] > target.sat[2] ||
        hsl[2] < target.light[0] ||
        hsl[2] > target.light[2]
      ) {
        continue;
      }
      if (used.has(swatch.packed)) continue;

      let score = 0;
      if (weights[0] > 0) {
        score += weights[0] * (1 - Math.abs(hsl[1] - target.sat[1]));
      }
      if (weights[1] > 0) {
        score += weights[1] * (1 - Math.abs(hsl[2] - target.light[1]));
      }
      if (weights[2] > 0) {
        score += weights[2] * (swatch.population / maxPop);
      }
      if (best === null || score > bestScore) {
        best = swatch;
        bestScore = score;
      }
    }
    if (best && target.exclusive) used.add(best.packed);
    selected[key] = best;
  }
  selected.DOMINANT = dominant;
  return selected;
}

function extractPalette(canvasSource) {
  try {
    const srcWidth = canvasSource.width;
    const srcHeight = canvasSource.height;
    if (!srcWidth || !srcHeight) return makeFallbackPalette();
    const ctx = canvasSource.getContext("2d", { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, srcWidth, srcHeight).data;

    let width = srcWidth;
    let height = srcHeight;
    const area = srcWidth * srcHeight;
    if (area > PALETTE_RESIZE_AREA) {
      const ratio = Math.sqrt(PALETTE_RESIZE_AREA / area);
      width = Math.ceil(srcWidth * ratio);
      height = Math.ceil(srcHeight * ratio);
    }

    // Nearest-neighbour downscale, matching the Java palette library.
    const pixels = new Int32Array(width * height);
    for (let y = 0; y < height; y += 1) {
      const sourceY = Math.min(
        srcHeight - 1,
        Math.floor(((y + 0.5) * srcHeight) / height),
      );
      const rowOffset = sourceY * srcWidth;
      for (let x = 0; x < width; x += 1) {
        const sourceX = Math.min(
          srcWidth - 1,
          Math.floor(((x + 0.5) * srcWidth) / width),
        );
        const index = (rowOffset + sourceX) * 4;
        pixels[y * width + x] =
          (data[index] << 16) | (data[index + 1] << 8) | data[index + 2];
      }
    }

    const swatches = paletteCutQuantize(pixels, PALETTE_MAX_COLORS, [
      paletteDefaultFilter,
    ]);
    if (!swatches.length) return makeFallbackPalette();

    const selected = selectPaletteTargets(swatches);

    let chosen = null;
    let chosenType = null;
    for (const type of PALETTE_TYPE_PRIORITY) {
      if (selected[type]) {
        chosen = selected[type];
        chosenType = type;
        break;
      }
    }
    if (!chosen) {
      chosen = selected.DOMINANT;
      chosenType = "DOMINANT";
    }
    if (!chosen) return makeFallbackPalette();

    // The remaining atmosphere layers keep using palette swatches: next
    // entries of the priority list, then dominant and the remaining targets.
    const ranked = [];
    const pushUnique = (swatch) => {
      if (swatch && !ranked.includes(swatch)) ranked.push(swatch);
    };
    for (const type of PALETTE_TYPE_PRIORITY) pushUnique(selected[type]);
    pushUnique(selected.DOMINANT);
    pushUnique(selected.LIGHT_VIBRANT);
    pushUnique(selected.LIGHT_MUTED);
    pushUnique(selected.DARK_MUTED);

    const primarySwatch = ranked[1] || chosen;
    const secondarySwatch = ranked[2] || chosen;
    const accentRgb = chosen.rgb.slice();

    const byType = {};
    for (const type of [
      "MUTED",
      "DARK_VIBRANT",
      "VIBRANT",
      "LIGHT_VIBRANT",
      "LIGHT_MUTED",
      "DARK_MUTED",
      "DOMINANT",
    ]) {
      if (selected[type]) {
        byType[type] = {
          rgb: selected[type].rgb.slice(),
          population: selected[type].population,
        };
      }
    }

    return {
      primary: primarySwatch.rgb.slice(),
      secondary: secondarySwatch.rgb.slice(),
      accent: accentRgb,
      primaryCss: cssRgb(primarySwatch.rgb),
      secondaryCss: cssRgb(secondarySwatch.rgb),
      accentCss: cssRgb(accentRgb),
      type: chosenType,
      swatches: swatches.map((swatch) => ({
        rgb: swatch.rgb.slice(),
        population: swatch.population,
        hsl: swatch.hsl.slice(),
      })),
      selected: byType,
    };
  } catch (error) {
    return makeFallbackPalette();
  }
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
    type: "FALLBACK",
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
    const shadowInfo = makeSelectionShadowTexture();
    const shadowTexture = makeTexture(shadowInfo.canvas, 1);
    const shadowGeometry = new THREE.PlaneGeometry(
      shadowInfo.worldSize,
      shadowInfo.worldSize,
    );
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
          shadowGeometry,
          shadowTexture,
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

    // Contact shadow artwork for the home crates (355 × 53, dark bottom edge).
    const projectionJob = loadImage(encodeURI("投影.png"))
      .then((image) => {
        const texture = new THREE.Texture(image);
        texture.needsUpdate = true;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        crateProjectionTexture = texture;
      })
      .catch((error) => {
        console.warn("投影.png failed to load; using fallback shadow", error);
      });

    const captionAvatarsJob = buildHomeCaptionAvatars();

    await Promise.all([...jobs, projectionJob, captionAvatarsJob]);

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
    const box4Start = box3Start + BOX3_ALBUMS.length;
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
        records: allRecords.slice(box3Start, box4Start),
      },
      {
        id: 3,
        records: allRecords.slice(box4Start),
      },
    ];
    const initialSequence = 1;
    const initialActive = sequences[initialSequence].records;
    setBoxDescription(initialSequence, true);
    setBoxInteraction(initialSequence, true);
    setHomeCaption(initialSequence);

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

    // All crates are real 3D objects living in the same Three.js scene.
    const crateStage = new THREE.Group();
    crateStage.name = "crate-stage";
    scene.add(crateStage);
    const crateObjects = sequences.map((sequence) =>
      createCrateObject(sequence),
    );
    crateObjects.forEach((crate) => crateStage.add(crate.group));
    // Inactive crates hold their bottom four actual sleeves.
    sequences.forEach((sequence) => {
      if (sequence.id === initialSequence) return;
      attachSequenceToCrate(sequence, crateObjects[sequence.id]);
    });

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
      homeActive: initialSequence,
      boxTransition: null,
      updateBoxTransition: null,
      extraReveal: null,
      crateReveal: null,
      home: false,
      homeTransition: null,
      updateHomeTransition: null,
      homeCarousel: null,
      updateHomeCarousel: null,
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
      crateObjects,
    });
    setupCameraPanel(camera, allRecords);

    // Start on the home screen with crate 2 (the middle crate) selected.
    if (records.length > 0 && window.coverflow?.initialHome) {
      window.coverflow.initialHome();
    } else if (records.length > 0 && window.coverflow) {
      window.coverflow.select(records.length - 1);
    }

    let elapsed = 0;
    let last = performance.now();

    function render(now) {
      requestAnimationFrame(render);

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (dt <= 0) return;
      elapsed += dt;

      camera.getWorldDirection(scratch.forward);
      crateStage.position
        .copy(camera.position)
        .addScaledVector(scratch.forward, CAMERA_FOCUS_DISTANCE);
      crateStage.quaternion.copy(camera.quaternion);

      if (state.homeTransition) {
        if (state.updateHomeTransition) {
          state.updateHomeTransition(now, dt, elapsed);
        }
        updateDust(dt, elapsed);
      } else if (state.home) {
        // Home carousel rest / drag / settle (the shelf code stays paused).
        if (state.updateHomeCarousel) state.updateHomeCarousel(now);
      } else if (state.boxTransition) {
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

      // Background fades that continue after the sequence is already
      // interactive: extra sleeves fading in and the outgoing crate shell
      // finishing its fade-in.
      if (state.extraReveal) {
        const reveal = state.extraReveal;
        const extraElapsed = reveal.elapsedMs + (now - reveal.start);
        const raw = clamp(extraElapsed / reveal.duration, 0, 1);
        const opacity = raw * raw * (3 - 2 * raw);
        const shown = extraElapsed > 0 && opacity > 0.002;
        for (const record of reveal.records) {
          record.group.visible = shown;
          for (const material of record.materials) {
            if (!material.transparent) {
              material.transparent = true;
              material.needsUpdate = true;
            }
            material.opacity = opacity;
          }
        }
        if (raw >= 1) {
          for (const record of reveal.records) {
            record.group.visible = true;
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          }
          state.extraReveal = null;
        }
      }
      if (state.crateReveal) {
        const reveal = state.crateReveal;
        const crateElapsed = reveal.elapsedMs + (now - reveal.start);
        const raw = clamp(crateElapsed / reveal.duration, 0, 1);
        const amount = 1 - Math.pow(1 - raw, 3);
        const crate = crateObjects[reveal.crateId];
        if (crate) {
          for (const entry of crate.materials) {
            entry.material.opacity = entry.baseOpacity * amount;
          }
          const core = sequences[reveal.crateId].records.slice(-4);
          for (const record of core) setCrateOverlayMix(record, 1);
        }
        if (raw >= 1) state.crateReveal = null;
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
        // `force` here only forces the focus/theme refresh; colour changes
        // still tween over THEME_COLOR_TWEEN_MS (0.6s). Immediate colour
        // application is requested explicitly via applyTheme(..., true)
        // (e.g. home → detail entry).
        applyTheme(record);
      }
    }

    function bindInteractions({
      records,
      clickableMeshes,
      camera,
      state,
      allRecords,
      sequences,
      crateObjects,
    }) {
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const scratchCrateAxis = new THREE.Vector3();
      const scratchCrateUp = new THREE.Vector3();

      let activePointer = null;
      let pointerStart = { x: 0, y: 0, t: 0 };
      let pointerLast = { x: 0, y: 0, t: 0 };
      let startScroll = state.scrollTarget;
      let isDragging = false;
      let dragVelocity = 0;
      let wheelTimer = 0;
      let wheelBoxAccum = 0;
      let wheelBoxResetTimer = 0;
      let lastBoxWheelStep = 0;
      let gestureSelected = false;
      let lastWheelStep = 0;
      let pagePhaseTimer = 0;
      let pageEndTimer = 0;
      let pageSlideTimer = 0;
      let homeGesture = null;
      const useNormalGeometry = (record) => {
        if (!record) return;
        record.mesh.geometry = record.normalGeometry;
      };

      const setSelected = (index) => {
        if (!records[index]) return;
        if (state.home || state.homeTransition) return;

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
        if (state.home || state.homeTransition) return;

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
        if (state.home || state.homeTransition) return false;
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
            toScale: SELECTED_SCALE,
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

      const BOX_COLLAPSE_MS = 700;
      const BOX_SIDE_REVEAL_MS = 1750;
      const BOX_CORE_SPREAD_MS = 820;
      const BOX_CRATE_FADE_OUT_MS = 300;
      const BOX_EXTRA_DELAY_MS = 50;
      const BOX_EXTRA_FADE_MS = 640;
      const BOX_OPEN_MS = Math.max(
        BOX_CORE_SPREAD_MS + BOX_EXTRA_DELAY_MS + BOX_EXTRA_FADE_MS,
        BOX_SIDE_REVEAL_MS,
      );
      const BOX_COMPACT_SCALE = 0.48;
      // Extra sleeves start fading once the collapse displacement reaches 20%
      // (easeInOutCubic progress = 0.2 -> raw = cbrt(0.2 / 4)), then fade out
      // over 300ms with an ease-out curve.
      const BOX_EXTRA_FADE_START_MS =
        BOX_COLLAPSE_MS * Math.cbrt(0.2 / 4);
      const BOX_EXTRA_FADE_OUT_MS = 300;
      const CRATE_SIDE_RX = 0;
      const CRATE_CENTER_RX = 0;
      const CRATE_SIDE_RY = 8;

      const smoothStep = (edge0, edge1, value) => {
        const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
        return t * t * (3 - 2 * t);
      };
      const lerpNumber = (a, b, t) => a + (b - a) * t;

      const getCrateGeometry = () => {
        const width = app.clientWidth;
        const height = app.clientHeight;
        const pxPerUnit =
          height /
          (2 *
            CAMERA_FOCUS_DISTANCE *
            Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
        const crateWidthPx = CRATE_3D.width * pxPerUnit;
        // How much of each side crate stays inside the screen. 18px leaves
        // about a 20px gap between the crate's inner edge and the centre
        // sequence cover.
        const peek = 18;
        const leftX = -crateWidthPx / 2 + peek;
        const rightX = width + crateWidthPx / 2 - peek;
        // Equal slot spacing along the strip: center ↔ side ↔ off-side.
        const slotSpacing = width / 2 - leftX;
        return {
          width,
          height,
          pxPerUnit,
          centerX: width / 2,
          centerY: height / 2,
          leftX,
          rightX,
          slotSpacing,
          offLeftX: leftX - slotSpacing,
          offRightX: rightX + slotSpacing,
          sideY: height * 0.5,
        };
      };

      const setCratePose = (crate, pose) => {
        if (!crate) return;
        const {
          x = 0,
          y = 0,
          rx = 0,
          ry = 0,
          scale = 1,
          opacity = 1,
        } = pose;
        const g = getCrateGeometry();
        crate.group.position.set(
          (x - g.centerX) / g.pxPerUnit,
          (g.centerY - y) / g.pxPerUnit,
          0,
        );
        crate.group.rotation.set(
          THREE.MathUtils.degToRad(rx),
          THREE.MathUtils.degToRad(ry),
          0,
          "YXZ",
        );
        crate.group.scale.setScalar(scale);
        const amount = clamp(opacity, 0, 1);
        for (const entry of crate.materials) {
          entry.material.opacity = entry.baseOpacity * amount;
        }
        crate.group.visible = amount > 0.004;
      };

      const crates = crateObjects;

      const setCrateShellScaleX = (crate, scaleX) => {
        if (crate && crate.shell) crate.shell.scale.x = scaleX;
      };

      const setCrateShellTilt = (crate, rxDegrees) => {
        if (crate && crate.shell) {
          crate.shell.rotation.x = THREE.MathUtils.degToRad(rxDegrees);
        }
      };

      const setCrateShellScaleY = (crate, scaleY) => {
        if (crate && crate.shell) crate.shell.scale.y = scaleY;
      };

      const setCrateShellOffsetY = (crate, offsetY) => {
        if (crate && crate.shell) crate.shell.position.y = offsetY;
      };

      const setCrateContactShadow = (crate, amount, side = false) => {
        if (!crate || !crate.shadowMaterial) return;
        const mix = clamp(amount, 0, 1);
        crate.shadowMesh.position.y = side ? CRATE_SHADOW.sideY : CRATE_SHADOW.y;
        crate.shadowMaterial.opacity = mix;
        crate.shadowMesh.visible = mix > 0.004;
      };

      // Where a crate sits relative to the active sequence, in equal slots:
      // 0 = centre (hidden; the sequence is expanded there), ±1 = side slot
      // peeking in at the screen edge, ±2 and beyond = parked off-screen.
      const cratePoseForOffset = (g, offset) => {
        if (offset === 0) {
          return {
            x: g.centerX,
            y: g.centerY,
            rx: CRATE_CENTER_RX,
            ry: 0,
            scale: 1,
            opacity: 0,
          };
        }
        if (offset === 1) {
          return {
            x: g.rightX,
            y: g.sideY,
            rx: CRATE_SIDE_RX,
            ry: -CRATE_SIDE_RY,
            scale: CRATE_SIDE_SCALE,
            opacity: 1,
          };
        }
        if (offset === -1) {
          return {
            x: g.leftX,
            y: g.sideY,
            rx: CRATE_SIDE_RX,
            ry: CRATE_SIDE_RY,
            scale: CRATE_SIDE_SCALE,
            opacity: 1,
          };
        }
        const direction = offset < 0 ? -1 : 1;
        const steps = Math.abs(offset) - 1;
        return {
          x:
            (direction < 0 ? g.leftX : g.rightX) +
            direction * g.slotSpacing * steps,
          y: g.sideY,
          rx: CRATE_SIDE_RX,
          ry: direction < 0 ? CRATE_SIDE_RY : -CRATE_SIDE_RY,
          scale: CRATE_OFF_SCALE,
          opacity: 0,
        };
      };

      const applyNormalCrates = (activeSequence) => {
        const g = getCrateGeometry();
        crates.forEach((el, id) => {
          setCratePose(el, cratePoseForOffset(g, id - activeSequence));
          setCrateContactShadow(el, 0);
          // Detail view never shows the home side-crate white veils.
          crateCoreRecords(sequences[id]).forEach((record, slotIndex) => {
            setCrateVeilMix(record, 0, slotIndex);
          });
        });
      };

      applyNormalCrates(state.boxActive ?? 1);
      window.addEventListener(
        "resize",
        () => {
          if (state.boxTransition || state.homeTransition) return;
          if (state.home) {
            const g = getCrateGeometry();
            const poses = homeCratePoses(g, state.boxActive);
            crates.forEach((crate, id) => {
              setCratePose(crate, poses[id]);
              const offset = Math.abs(id - state.boxActive);
              setCrateShellTilt(
                crate,
                offset <= 1 ? HOME_CRATE_SHELL_RX : 0,
              );
              setCrateContactShadow(
                crate,
                offset <= 1 ? 1 : 0,
                id !== state.boxActive,
              );
              if (id === state.boxActive) {
                setCrateShellScaleX(crate, HOME_CRATE_SHELL_SCALE_X);
                setCrateShellScaleY(crate, HOME_CRATE_SHELL_SCALE_Y);
                setCrateShellOffsetY(crate, HOME_CRATE_SHELL_OFFSET_Y);
              }
            });
          } else {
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

      const targetFinalPose = (index, centerPose, selectedIndex) => {
        if (index === selectedIndex) {
          return {
            position: centerPose.position.clone(),
            quaternion: centerPose.quaternion.clone(),
            scale: SELECTED_SCALE,
          };
        }
        const distance = index - selectedIndex;
        const tilt = THREE.MathUtils.degToRad(tiltUpper);
        return {
          position: new THREE.Vector3(
            0,
            shelfCenterY - distance * shelfPitch - NEIGHBOR_PULL,
            -Math.min(Math.abs(distance), 4) * 0.024,
          ),
          quaternion: new THREE.Quaternion().setFromEuler(
            new THREE.Euler(tilt, REST_YAW, 0, "YXZ"),
          ),
          scale: 1 - Math.min(Math.abs(distance), 3) * 0.012,
        };
      };

      const finalizeBoxTransition = (transition, pendingExtraRecords = null) => {
        const toSeq = transition.toSeq;
        const pendingExtraSet = pendingExtraRecords
          ? new Set(pendingExtraRecords)
          : null;
        const activeList = sequences[toSeq].records;
        const selectedIndex = activeList.length - 1;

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
          record.shadowMix = 0;
          record.shadowMaterial.opacity = 0;
          record.shadowMesh.visible = false;
          if (activeSet.has(record)) {
            record.group.visible = true;
          } else {
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            // Inactive sleeves that live inside a crate stay visible there;
            // only extra sleeves waiting in the shelf group are hidden.
            record.group.visible = record.group.parent !== shelfGroup;
          }
        }

        activeList.forEach((record, index) => {
          const pendingExtra = pendingExtraSet && pendingExtraSet.has(record);
          if (pendingExtra) {
            // This sleeve is still fading in; snap it to its final slot and
            // let the background reveal finish after input is unlocked.
            const item = transition.toData.find(
              (entry) => entry.record === record,
            );
            if (item) {
              record.group.position.copy(item.toPosition);
              record.group.quaternion.copy(item.toQuaternion);
              record.group.scale.setScalar(item.toScale);
            }
            record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
          } else {
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          }
          if (index === selectedIndex) {
            record.dim = 0;
            record.storyOn = false; // setSelected() turns it back on just below
            for (const material of record.materials) {
              material.color.setScalar(1);
            }
          } else {
            record.dim = 1;
            record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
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
        state.scroll = selectedIndex;
        state.scrollTarget = selectedIndex;
        state.focus = selectedIndex;
        state.scrollVelocity = 0;
        state.paging = false;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        state.boxActive = toSeq;
        state.boxTransition = null;
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);

        applyNormalCrates(toSeq);
        setSelected(selectedIndex);
      };

      const detachIncomingCore = (transition) => {
        if (transition.openStarted) return;
        transition.openStarted = true;
        const toCrate = crates[transition.toSeq];
        if (toCrate) toCrate.content.updateWorldMatrix(true, false);
        shelfGroup.updateWorldMatrix(true, false);

        for (const item of transition.toData) {
          const record = item.record;
          if (item.stackIndex < 4) {
            // These are the same physical sleeves that were sitting inside
            // the incoming crate; preserve their world transform as they
            // leave the crate and spread into the sequence.
            shelfGroup.attach(record.group);
            resetRecordForCrate(record);
            record.group.visible = true;
            item.fromPosition.copy(record.group.position);
            item.fromQuaternion.copy(record.group.quaternion);
            item.fromScale = record.group.scale.x;
          } else {
            resetRecordForCrate(record);
            record.group.visible = false;
          }
        }
      };

      const updateBoxTransition = (now, dt, time) => {
        const transition = state.boxTransition;
        if (!transition) return;

        const elapsed = now - transition.start;
        const g = getCrateGeometry();
        const centerPose = transition.centerPose;
        const fromEl = crates[transition.fromSeq];
        const toEl = crates[transition.toSeq];

        const incoming =
          transition.swipeDir > 0
            ? { x: g.rightX, ry: -CRATE_SIDE_RY }
            : { x: g.leftX, ry: CRATE_SIDE_RY };
        const outgoing =
          transition.swipeDir > 0
            ? { x: g.leftX, ry: CRATE_SIDE_RY }
            : { x: g.rightX, ry: -CRATE_SIDE_RY };
        const rotating = transition.rotatingItem;


        const sideLocalX = (outgoing.x - g.centerX) / g.pxPerUnit;
        const sideLocalY = (g.centerY - g.sideY) / g.pxPerUnit;
        const sideBase = new THREE.Vector3(sideLocalX, sideLocalY, 0)
          .applyQuaternion(transition.centerPose.quaternion)
          .add(transition.centerPose.position);
        const sideStackScale = (CRATE_3D.cover * 0.96) / COVER_SIZE;
        const outgoingQuat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(
            0,
            THREE.MathUtils.degToRad(outgoing.ry),
            0,
            "YXZ",
          ),
        );
        // World pose of a sleeve sitting in its slot of the outgoing crate
        // (crate scale 0.96 at the side slot). Used as the collapse target so
        // the four arrive already in their stepped crate arrangement and do
        // not shift again while the crate fades in.
        const sideSlotPose = (slotIndex) => {
          const slot = crateSlotPose(slotIndex);
          const local = slot.position.clone();
          local.y += CRATE_CONTENT_Y;
          local.z += CRATE_CONTENT_Z;
          local.multiplyScalar(0.96).applyQuaternion(outgoingQuat);
          local.applyQuaternion(transition.centerPose.quaternion);
          return {
            position: sideBase.clone().add(local),
            quaternion: transition.centerPose.quaternion
              .clone()
              .multiply(outgoingQuat),
            scale: 0.96 * slot.scale,
          };
        };

        // The neighbouring crate's four sleeves set off at the very same
        // moment the current sequence starts collapsing, so the outgoing and
        // incoming moves run side by side. The incoming glass shell travels
        // along with its sleeves toward the centre and fades out on the way.
        detachIncomingCore(transition);

        const spreadElapsed = elapsed;
        const spreadRaw = clamp(spreadElapsed / BOX_CORE_SPREAD_MS, 0, 1);
        const spreadProgress = easeInOutCubic(spreadRaw);
        const incomingCrateAmount =
          1 - smoothStep(0, BOX_CRATE_FADE_OUT_MS, elapsed);
        if (toEl) {
          // The glass box grows together with its sleeves, from crate size
          // at the side up to the footprint of the expanded sequence.
          setCratePose(toEl, {
            x: lerpNumber(incoming.x, g.centerX, spreadProgress),
            y: lerpNumber(g.sideY, g.centerY, spreadProgress),
            rx: lerpNumber(CRATE_SIDE_RX, CRATE_CENTER_RX, spreadProgress),
            ry: lerpNumber(incoming.ry, 0, spreadProgress),
            scale: lerpNumber(
              CRATE_SIDE_SCALE,
              CRATE_SEQUENCE_SCALE,
              spreadProgress,
            ),
            opacity: incomingCrateAmount,
          });
        }
        const storyProgress = smoothStep(0.55, 1, spreadRaw);
        const dimProgress = smoothStep(0.25, 0.9, spreadRaw);
        const extraElapsed =
          spreadElapsed - BOX_CORE_SPREAD_MS - BOX_EXTRA_DELAY_MS;
        const extraRaw = clamp(extraElapsed / BOX_EXTRA_FADE_MS, 0, 1);
        const extraOpacity = smoothStep(0, 1, extraRaw);

        for (const item of transition.toData) {
          const record = item.record;

          if (item.stackIndex < 4) {
            // Only the four sleeves shown in the crate expand first.
            record.group.visible = true;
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
            // Cover tints leave together with the incoming crate's glass.
            setCrateOverlayMix(record, incomingCrateAmount);

            if (item.index === transition.selectedIndex) {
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
            continue;
          }

          // Extra sleeves appear in their final sequence slots only after
          // the first four have arrived.
          if (extraElapsed <= 0) {
            record.group.visible = false;
            continue;
          }
          record.group.visible = true;
          record.group.position.copy(item.toPosition);
          record.group.quaternion.copy(item.toQuaternion);
          record.group.scale.setScalar(item.toScale);
          for (const material of record.materials) {
            if (!material.transparent) {
              material.transparent = true;
              material.needsUpdate = true;
            }
            material.opacity = extraOpacity;
            material.color.setScalar(0.5);
          }
          record.dim = 1;
          record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
          record.storyMix = 0;
          record.storyMaterial.opacity = 0;
          record.storyMesh.visible = false;
        }

        // 1 — the current sequence starts collapsing at once, together with
        // the fades, while every other crate stack shifts one slot along the
        // strip.
        if (elapsed < BOX_COLLAPSE_MS) {
          const raw = clamp(elapsed / BOX_COLLAPSE_MS, 0, 1);
          const progress = easeInOutCubic(raw);
          const storyFade =
            1 - clamp(elapsed / (BOX_COLLAPSE_MS * 0.5), 0, 1);
          // Extracted non-bottom sleeve: while it travels with the others,
          // its X rotation turns back to the put-back-to-sequence angle over
          // the first half, then finishes in the crate slot pose with the
          // rest of the stack over the second half.
          const restT = easeInOutCubic(clamp(raw / 0.5, 0, 1));
          const landT = easeInOutCubic(clamp((raw - 0.5) / 0.5, 0, 1));
          // Only when the second-to-last sleeve is the extracted one:
          // temporarily widen the spacing between the bottom sleeve and the
          // rest of the stack while they swap depth on the way into the
          // crate. The extracted sleeve and the sleeves above it lift a
          // little along the screen vertical and settle back into their
          // slots at the end; the bottom sleeve keeps its normal path.
          const spacingSelected = Boolean(
            rotating && rotating.stackIndex === 1,
          );
          const spacingLift = spacingSelected
            ? CRATE_SPACING_LIFT *
              Math.sin(Math.PI * clamp((raw - 0.1) / 0.9, 0, 1))
            : 0;
          const spacingUpAxis = scratchCrateUp
            .set(0, 1, 0)
            .applyQuaternion(transition.centerPose.quaternion);

          for (const item of transition.fromData) {
            const record = item.record;
            if (item.stackIndex >= 4) {
              // Sleeves beyond the crate's four also travel toward the side
              // together with the four crate-bound sleeves, staying fully
              // opaque for the whole trip (no fade-out); they are hidden
              // when the collapse finishes.
              const offset = compactOffset(
                transition.centerPose,
                item.stackIndex,
              );
              const target = sideBase.clone().add(offset);
              record.group.visible = true;
              record.group.position.lerpVectors(
                item.fromPosition,
                target,
                progress,
              );
              if (item === rotating) {
                // Extracted sleeve outside the crate's four: its X rotation
                // returns to the sequence rest angle while it travels toward
                // the side.
                record.group.quaternion
                  .copy(item.fromQuaternion)
                  .slerp(item.restQuaternion, progress);
              } else {
                record.group.quaternion
                  .copy(item.fromQuaternion)
                  .slerp(item.toQuaternion, progress);
              }
              record.group.scale.setScalar(
                lerpNumber(item.fromScale, sideStackScale, progress),
              );
              const opacity = item.fromStory * storyFade;
              record.storyMix = opacity;
              record.storyMaterial.opacity = opacity;
              record.storyMesh.visible = opacity > 0.002;
              // Start fading once the displacement progress reaches 20%,
              // then fade out over 300ms with ease-out (cubic).
              record.group.visible = true;
              const fadeRaw = clamp(
                (elapsed - BOX_EXTRA_FADE_START_MS) / BOX_EXTRA_FADE_OUT_MS,
                0,
                1,
              );
              const fadeOut = Math.pow(1 - fadeRaw, 3);
              if (fadeRaw > 0) {
                for (const material of record.materials) {
                  if (!material.transparent) {
                    material.transparent = true;
                    material.needsUpdate = true;
                  }
                  material.opacity = fadeOut;
                }
                if (fadeOut <= 0.002) record.group.visible = false;
              }
              continue;
            }
            const target = sideSlotPose(item.stackIndex);
            record.group.visible = true;
            // Cover tint fades in completely while the sleeves move into the
            // side box (0 → 100% over the 700ms collapse), so nothing changes
            // on the covers after the displacement has arrived.
            setCrateOverlayMix(record, progress);
            record.group.position.lerpVectors(
              item.fromPosition,
              target.position,
              progress,
            );
            // Sleeves that finish in front of the selected sleeve's crate
            // slot lead in camera depth: they overtake the selected sleeve
            // quickly while it is still moving fast, instead of slowly
            // slicing through it near the end (visible clipping).
            if (rotating && item.stackIndex < rotating.stackIndex) {
              const depthAxis = scratchCrateAxis
                .set(0, 0, 1)
                .applyQuaternion(transition.centerPose.quaternion);
              const fromDepth = item.fromPosition.dot(depthAxis);
              const toDepth = target.position.dot(depthAxis);
              const zLead = clamp((progress - 0.3) / 0.45, 0, 1);
              const depthDelta =
                lerpNumber(fromDepth, toDepth, zLead) -
                lerpNumber(fromDepth, toDepth, progress);
              record.group.position.addScaledVector(depthAxis, depthDelta);
            }
            if (spacingLift > 0 && item.stackIndex >= rotating.stackIndex) {
              record.group.position.addScaledVector(
                spacingUpAxis,
                spacingLift,
              );
            }
            if (item === rotating) {
              // While moving into the crate together with the other three,
              // rotate in X back to the put-back-to-sequence angle, then
              // carry on with the others into the crate slot orientation.
              record.group.quaternion
                .copy(item.fromQuaternion)
                .slerp(item.restQuaternion, restT)
                .slerp(target.quaternion, landT);
            } else {
              record.group.quaternion
                .copy(item.fromQuaternion)
                .slerp(target.quaternion, progress);
            }
            record.group.scale.setScalar(
              lerpNumber(item.fromScale, target.scale, progress),
            );
            const opacity = item.fromStory * storyFade;
            record.storyMix = opacity;
            record.storyMaterial.opacity = opacity;
            record.storyMesh.visible = opacity > 0.002;
            const shadowOpacity = (item.fromShadow || 0) * storyFade;
            record.shadowMix = shadowOpacity;
            record.shadowMaterial.opacity = 0.5 * shadowOpacity;
            record.shadowMesh.visible = shadowOpacity > 0.002;
          }

          // Outgoing crate shell stays hidden while its sleeves travel; it
          // shrinks together with its sleeves from sequence footprint down
          // to crate size at the side.
          setCratePose(fromEl, {
            x: lerpNumber(g.centerX, outgoing.x, progress),
            y: lerpNumber(g.centerY, g.sideY, progress),
            rx: lerpNumber(CRATE_CENTER_RX, CRATE_SIDE_RX, progress),
            ry: outgoing.ry * progress,
            scale: lerpNumber(CRATE_SEQUENCE_SCALE, CRATE_SIDE_SCALE, progress),
            opacity: 0,
          });

          // Every other crate in the strip slides exactly one equal slot
          // along with the active one (e.g. side ↔ off-side), staying lined
          // up with the rest of the row.
          for (let id = 0; id < crates.length; id += 1) {
            if (id === transition.fromSeq || id === transition.toSeq) continue;
            const el = crates[id];
            const oldOffset = id - transition.fromSeq;
            const newOffset = id - transition.toSeq;
            const fromPose = cratePoseForOffset(g, oldOffset);
            const toPose = cratePoseForOffset(g, newOffset);
            const visibleOnTheWay =
              Math.abs(oldOffset) <= 1 || Math.abs(newOffset) <= 1;
            setCratePose(el, {
              x: lerpNumber(fromPose.x, toPose.x, progress),
              y: lerpNumber(fromPose.y, toPose.y, progress),
              rx: lerpNumber(fromPose.rx, toPose.rx, progress),
              ry: lerpNumber(fromPose.ry, toPose.ry, progress),
              scale: lerpNumber(fromPose.scale, toPose.scale, progress),
              opacity: visibleOnTheWay ? 1 : 0,
            });
            // Covers in the neighbouring crates fade their tint in / out with
            // the move too (e.g. the crate sliding in from the off-side slot
            // fades its overlay in while it enters the side slot).
            const fromMix = Math.abs(oldOffset) <= 1 ? 1 : 0;
            const toMix = Math.abs(newOffset) <= 1 ? 1 : 0;
            let mix = fromMix;
            if (toMix > fromMix) {
              // Crate sliding in from the off-side slot: hold the tint until
              // it actually enters the screen edge, then fade it in while it
              // slides the last stretch into the side slot.
              mix = smoothStep(0.55, 1, raw);
            } else if (fromMix > toMix) {
              mix = 1 - smoothStep(0, 0.45, raw);
            }
            crateCoreRecords(sequences[id]).forEach((record, slotIndex) => {
              setCrateOverlayMix(record, mix);
              setCrateVeilMix(record, 0, slotIndex);
            });
          }
          return;
        }

        if (!transition.collapsed) {
          transition.collapsed = true;
          for (const item of transition.fromData) {
            const record = item.record;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            if (item.stackIndex < 4) {
              // Make sure all four have reached their crate slots even if a
              // long frame skipped the collapse phase entirely.
              const target = sideSlotPose(item.stackIndex);
              record.group.position.copy(target.position);
              record.group.quaternion.copy(target.quaternion);
              record.group.scale.setScalar(target.scale);
              record.group.visible = true;
            } else {
              record.group.visible = false;
            }
          }
        }

        // 3 — the outgoing stack has arrived in its side slot. Put those
        // same four records inside the crate, then fade the crate in around
        // them (they are already in their stepped slots).
        const openElapsed = elapsed - BOX_COLLAPSE_MS;

        const sideRevealRaw = clamp(openElapsed / BOX_SIDE_REVEAL_MS, 0, 1);
        const sideReveal = 1 - Math.pow(1 - sideRevealRaw, 3);
        const outgoingPose = {
          x: outgoing.x,
          y: g.sideY,
          rx: CRATE_SIDE_RX,
          ry: outgoing.ry,
          scale: 0.96,
        };
        if (!transition.sideStackAttached) {
          transition.sideStackAttached = true;
          setCratePose(fromEl, { ...outgoingPose, opacity: 0 });
          fromEl.content.updateWorldMatrix(true, false);
          for (const item of transition.fromData) {
            if (item.stackIndex >= 4) continue;
            const record = item.record;
            const startShade =
              record.materials.length > 0
                ? record.materials[0].color.r
                : 1;
            fromEl.content.attach(record.group);
            item.crateStartPosition = record.group.position.clone();
            item.crateStartQuaternion = record.group.quaternion.clone();
            item.crateStartScale = record.group.scale.x;
            item.crateStartShade = startShade;
            const slot = crateSlotPose(item.stackIndex);
            item.crateTargetPosition = slot.position;
            item.crateTargetQuaternion = slot.quaternion;
            item.crateTargetScale = slot.scale;
            resetRecordForCrate(record);
            for (const material of record.materials) {
              material.color.setScalar(startShade);
            }
            record.group.visible = true;
          }
        }
        setCratePose(fromEl, { ...outgoingPose, opacity: sideReveal });
        if (fromEl) fromEl.group.visible = true;
        for (const item of transition.fromData) {
          if (item.stackIndex >= 4) continue;
          const record = item.record;
          record.group.visible = true;
          record.group.position.lerpVectors(
            item.crateStartPosition,
            item.crateTargetPosition,
            sideReveal,
          );
          record.group.quaternion
            .copy(item.crateStartQuaternion)
            .slerp(item.crateTargetQuaternion, sideReveal);
          record.group.scale.setScalar(
            lerpNumber(
              item.crateStartScale,
              item.crateTargetScale,
              sideReveal,
            ),
          );
          const shade = lerpNumber(item.crateStartShade, 1, sideReveal);
          for (const material of record.materials) {
            material.color.setScalar(shade);
          }
          // The cover tint already finished fading in during the collapse.
          setCrateOverlayMix(record, 1);
        }
        // Park every other crate in its new slot: the two new neighbours stay
        // visible at the side slots, the rest stay hidden off-screen.
        for (let id = 0; id < crates.length; id += 1) {
          if (id === transition.fromSeq || id === transition.toSeq) continue;
          setCratePose(crates[id], cratePoseForOffset(g, id - transition.toSeq));
          const mix = Math.abs(id - transition.toSeq) <= 1 ? 1 : 0;
          crateCoreRecords(sequences[id]).forEach((record, slotIndex) => {
            setCrateOverlayMix(record, mix);
            setCrateVeilMix(record, 0, slotIndex);
          });
        }

        // As soon as the incoming sequence has finished travelling into
        // place, hand control back to the shelf so vertical swipes work
        // right away. Anything still fading in (extra sleeves, the outgoing
        // crate shell) keeps animating in the background.
        const settleMs = Math.max(BOX_COLLAPSE_MS, BOX_CORE_SPREAD_MS);
        if (elapsed >= settleMs) {
          const extraElapsedAtSettle =
            elapsed - BOX_CORE_SPREAD_MS - BOX_EXTRA_DELAY_MS;
          const extraOpacityAtSettle = smoothStep(
            0,
            1,
            clamp(extraElapsedAtSettle / BOX_EXTRA_FADE_MS, 0, 1),
          );
          const pendingExtras = [];
          if (extraOpacityAtSettle < 0.999) {
            for (const item of transition.toData) {
              if (item.stackIndex >= 4) pendingExtras.push(item.record);
            }
          }
          const crateElapsedAtSettle = elapsed - BOX_COLLAPSE_MS;
          state.extraReveal = pendingExtras.length
            ? {
                records: pendingExtras,
                elapsedMs: extraElapsedAtSettle,
                start: now,
                duration: BOX_EXTRA_FADE_MS,
              }
            : null;
          state.crateReveal =
            crateElapsedAtSettle < BOX_SIDE_REVEAL_MS
              ? {
                  crateId: transition.fromSeq,
                  elapsedMs: crateElapsedAtSettle,
                  start: now,
                  duration: BOX_SIDE_REVEAL_MS,
                }
              : null;
          finalizeBoxTransition(transition, pendingExtras);
        }
      };

      state.updateBoxTransition = updateBoxTransition;

      const finishBackgroundReveals = () => {
        if (state.extraReveal) {
          for (const record of state.extraReveal.records) {
            record.group.visible = true;
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          }
          state.extraReveal = null;
        }
        if (state.crateReveal) {
          const reveal = state.crateReveal;
          const crate = crates[reveal.crateId];
          if (crate) {
            for (const entry of crate.materials) {
              entry.material.opacity = entry.baseOpacity;
            }
            if (crate.group.visible) {
              const core = sequences[reveal.crateId].records.slice(-4);
              for (const record of core) setCrateOverlayMix(record, 1);
            }
          }
          state.crateReveal = null;
        }
      };

      const startBoxSwipe = (swipeDir) => {
        if (!state.ready || state.boxTransition || state.paging) return false;
        if (state.home || state.homeTransition) return false;
        const fromSeq = state.boxActive;
        const toSeq = fromSeq + swipeDir;
        if (toSeq < 0 || toSeq >= sequences.length) return false;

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

        if (state.extraReveal || state.crateReveal) {
          finishBackgroundReveals();
        }

        // The description art and bottom interaction bar belong to the
        // incoming crate: fade the old ones out, then the new ones in, while
        // the current sequence collapses.
        setBoxDescription(toSeq);
        setBoxInteraction(toSeq);

        const now = performance.now();
        const centerPose = selectedTargetPose();

        const fromCount = fromSequence.records.length;
        const fromData = fromSequence.records.map((record, index) => {
          // Bottom-most sleeve is stack slot 0 (the visible front card).
          const stackIndex = fromCount - 1 - index;
          const offset = compactOffset(centerPose, stackIndex);
          const visibleSlot = Math.min(stackIndex, 3);
          return {
            record,
            index,
            stackIndex,
            fromPosition: record.group.position.clone(),
            fromQuaternion: record.group.quaternion.clone(),
            fromScale: record.group.scale.x,
            fromStory: record.storyMix || 0,
            fromShadow: record.shadowMix || 0,
            toPosition: centerPose.position.clone().add(offset),
            toQuaternion: centerPose.quaternion.clone(),
            toScale:
              stackIndex < 4
                ? BOX_COMPACT_SCALE * (1 - 0.012 * visibleSlot)
                : 0.05,
          };
        });

        const toSelectedIndex = toSequence.records.length - 1;
        const toCount = toSequence.records.length;
        const toData = toSequence.records.map((record, index) => {
          const stackIndex = toCount - 1 - index;
          const offset = compactOffset(centerPose, stackIndex);
          const finalPose = targetFinalPose(
            index,
            centerPose,
            toSelectedIndex,
          );
          return {
            record,
            index,
            stackIndex,
            fromPosition: centerPose.position.clone().add(offset),
            fromQuaternion: centerPose.quaternion.clone(),
            fromScale:
              BOX_COMPACT_SCALE *
              (1 - 0.012 * Math.min(stackIndex, 3)),
            toPosition: finalPose.position,
            toQuaternion: finalPose.quaternion,
            toScale: finalPose.scale,
          };
        });

        for (const record of fromSequence.records) {
          record.storyOn = false;
        }

        // If the extracted sleeve is not the bottom-most one, remember the
        // put-back-to-sequence rest angle so its X rotation can return to it
        // while it travels into the crate with the other sleeves.
        let rotatingItem = null;
        if (
          state.selected >= 0 &&
          state.selected !== fromSequence.records.length - 1
        ) {
          rotatingItem =
            fromData.find((item) => item.index === state.selected) || null;
          if (rotatingItem) {
            rotatingItem.restQuaternion = new THREE.Quaternion().setFromEuler(
              new THREE.Euler(
                THREE.MathUtils.degToRad(tiltLower * 0.5),
                REST_YAW,
                0,
                "YXZ",
              ),
            );
          }
        }

        // Start the background palette change right when the current
        // sequence starts collapsing / moving toward the side crate (t = 0),
        // using the incoming sequence's bottom sleeve (the one that will be
        // selected once the switch finishes).
        applyTheme(toSequence.records[toSelectedIndex]);

        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        state.paging = true;
        state.pagingPhase = "box";
        state.boxTransition = {
          start: now,
          swipeDir,
          fromSeq,
          toSeq,
          rotatingItem,
          fromData,
          toData,
          selectedIndex: toSelectedIndex,
          centerPose: {
            position: centerPose.position.clone(),
            quaternion: centerPose.quaternion.clone(),
          },
          collapseEnd: now + BOX_COLLAPSE_MS,
          carryEnd: now + BOX_COLLAPSE_MS,
          openEnd: now + BOX_COLLAPSE_MS + BOX_OPEN_MS,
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



      /* ── home screen transition ─────────────────────────────── */

      const homeCratePoses = (g, active) => {
        const poses = [];
        for (let id = 0; id < crates.length; id += 1) {
          const offset = id - active;
          if (offset === 0) {
            poses.push({
              x: g.centerX,
              y: HOME_CRATE_Y,
              rx: CRATE_CENTER_RX,
              ry: 0,
              scale: HOME_CRATE_SCALE,
              opacity: 1,
            });
          } else if (Math.abs(offset) === 1) {
            poses.push({
              x: offset < 0 ? -HOME_SIDE_INSET : g.width + HOME_SIDE_INSET,
              y: HOME_SIDE_Y,
              rx: CRATE_SIDE_RX,
              ry: offset < 0 ? CRATE_SIDE_RY : -CRATE_SIDE_RY,
              scale: HOME_SIDE_SCALE,
              opacity: 1,
            });
          } else {
            poses.push(cratePoseForOffset(g, offset));
          }
        }
        return poses;
      };

      const lerpCratePose = (from, to, t) => ({
        x: lerpNumber(from.x, to.x, t),
        y: lerpNumber(from.y, to.y, t),
        rx: lerpNumber(from.rx, to.rx, t),
        ry: lerpNumber(from.ry, to.ry, t),
        scale: lerpNumber(from.scale, to.scale, t),
        opacity: lerpNumber(from.opacity, to.opacity, t),
      });

      const homeSideOverlayRecords = (active) => {
        const list = [];
        crates.forEach((_, id) => {
          if (id === active || Math.abs(id - active) !== 1) return;
          crateCoreRecords(sequences[id]).forEach((record, slotIndex) => {
            list.push({ record, slotIndex });
          });
        });
        return list;
      };

      const setRecordShade = (record, dim) => {
        const shade = 1 - dim * 0.5;
        for (const material of record.materials) {
          material.color.setScalar(shade);
        }
      };

      const syncCrateStageToCamera = () => {
        const forward = new THREE.Vector3();
        camera.updateMatrixWorld(true);
        camera.getWorldDirection(forward);
        crateStage.position
          .copy(camera.position)
          .addScaledVector(forward, CAMERA_FOCUS_DISTANCE);
        crateStage.quaternion.copy(camera.quaternion);
        scene.updateMatrixWorld(true);
      };

      // World pose (in shelfGroup space) of the active crate's origin when
      // it sits at the centre of the home screen.
      const homeBasePose = (g) => {
        const localY = (g.centerY - HOME_CRATE_Y) / g.pxPerUnit;
        const position = new THREE.Vector3(0, localY, 0).applyMatrix4(
          crateStage.matrixWorld,
        );
        const quaternion = crateStage.getWorldQuaternion(
          new THREE.Quaternion(),
        );
        return { position, quaternion };
      };

      // Shelf view -> home screen. The active crate grows / travels to its
      // home pose while its four crate sleeves travel into its slots, the
      // remaining sleeves gather toward the crate and fade, the neighbour
      // crates slide up to their home slots, and the DOM crossfades from
      // the shelf chrome to mainWithoutBoxes.png (.is-home class).
      const enterHome = () => {
        if (
          !state.ready ||
          state.paging ||
          state.boxTransition ||
          state.home ||
          state.homeTransition
        ) {
          return false;
        }
        if (app.classList.contains("is-camera-open")) return false;
        if (state.extraReveal || state.crateReveal) {
          finishBackgroundReveals();
        }
        const active = state.boxActive;
        const sequence = sequences[active];
        if (!sequence || !sequence.records.length) return false;
        const all = sequence.records;
        const core = crateCoreRecords(sequence);
        const coreSet = new Set(core);
        const extras = all.filter((record) => !coreSet.has(record));
        const g = getCrateGeometry();
        const now = performance.now();
        setHomeCaption(active);

        // Drop the selection state at once; the lifted sleeve's story and
        // shadow fade out inside the transition.
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        for (const record of all) record.storyOn = false;
        state.selected = -1;
        state.paging = true;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        app.classList.remove("is-selected");
        app.classList.add("is-home");
        if (dustField) dustField.points.visible = false;

        // Park the active crate at its normal (hidden) centre pose, then
        // re-parent the four crate sleeves into its content group while
        // preserving their current world transforms.
        const fromCratePoses = crates.map((_, id) =>
          cratePoseForOffset(g, id - active),
        );
        const toCratePoses = homeCratePoses(g, active);
        crates.forEach((crate, id) => setCratePose(crate, fromCratePoses[id]));
        syncCrateStageToCamera();
        const activeCrate = crates[active];

        const coreItems = core.map((record, slotIndex) => {
          const slot = crateSlotPose(slotIndex);
          const fromStory = record.storyMix || 0;
          const fromShadow = record.shadowMix || 0;
          const fromDim = record.dim || 0;
          setCrateOverlayMix(record, 0);
          activeCrate.content.attach(record.group);
          record.group.visible = true;
          return {
            record,
            index: record.index,
            slotIndex,
            fromStory,
            fromShadow,
            fromDim,
            fromPosition: record.group.position.clone(),
            fromQuaternion: record.group.quaternion.clone(),
            fromScale: record.group.scale.x,
            toPosition: slot.position.clone(),
            toQuaternion: slot.quaternion.clone(),
            toScale: slot.scale,
          };
        });

        const homePose = homeBasePose(g);
        const extraItems = extras.map((record) => {
          const stackIndex = all.length - 1 - record.index;
          return {
            record,
            index: record.index,
            stackIndex,
            fromStory: record.storyMix || 0,
            fromShadow: record.shadowMix || 0,
            fromDim: record.dim || 0,
            fromPosition: record.group.position.clone(),
            fromQuaternion: record.group.quaternion.clone(),
            fromScale: record.group.scale.x,
            toPosition: homePose.position
              .clone()
              .add(compactOffset(homePose, stackIndex)),
            toQuaternion: homePose.quaternion.clone(),
            toScale:
              BOX_COMPACT_SCALE * (1 - 0.012 * Math.min(stackIndex, 3)),
          };
        });

        const sideOverlayRecords = homeSideOverlayRecords(active);

        state.homeTransition = {
          phase: "enter",
          start: now,
          duration: reducedMotion ? 30 : HOME_ENTER_MS,
          active,
          allCount: all.length,
          coreItems,
          extraItems,
          sideOverlayRecords,
          fromCratePoses,
          toCratePoses,
        };
        return true;
      };

      // Home screen -> shelf view, mirroring enterHome: the active crate
      // shrinks back to the centre and hides, its four sleeves fly back to
      // the shelf column (bottom sleeve lifted as selected), the extras fade
      // back in, and the shelf chrome returns.
      const exitHome = () => {
        if (state.paging || state.boxTransition || state.homeTransition) {
          return false;
        }
        if (app.classList.contains("is-page-out")) return false;
        if (!state.home) return false;
        if (state.homeCarousel && state.homeCarousel.anim) return false;
        if (app.classList.contains("is-camera-open")) return false;
        // Home keeps its own selected crate; leaving home enters the detail
        // view of that crate (independent of whichever crate was last shown
        // in the detail view before returning home).
        const active = clamp(
          state.homeActive ?? 1,
          0,
          sequences.length - 1,
        );
        const sequence = sequences[active];
        if (!sequence || !sequence.records.length) return false;
        const targetSelectedIndex = sequence.records.length - 1;
        // Home has no visible palette background; switch the detail background
        // straight to the bottom sleeve's palette on click so the right colour
        // is already there when the detail view is revealed (no flash of the
        // previous crate's colour followed by a tween).
        applyTheme(sequence.records[targetSelectedIndex], true);
        state.boxActive = active;
        records.splice(0, records.length, ...sequence.records);
        clickableMeshes.splice(
          0,
          clickableMeshes.length,
          ...sequence.records.map((record) => record.mesh),
        );
        sequence.records.forEach((record, index) => {
          record.index = index;
        });
        buildRail(sequence.records.length);
        const all = sequence.records;
        const core = crateCoreRecords(sequence);
        const coreSet = new Set(core);
        const extras = all.filter((record) => !coreSet.has(record));
        const g = getCrateGeometry();
        const now = performance.now();
        const selectedIndex = all.length - 1;
        const centerPose = selectedTargetPose();

        // Keep `.is-home` (home art, caption, hidden shelf chrome) during the
        // fade-out phase; it is removed when the displacement phase starts.
        app.classList.remove("is-home-swiping");
        state.homeCarousel = null;
        state.home = false;
        state.paging = true;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        // Let the frosted-glass blur overlays fade out together with the
        // middle crate's glass fade.
        app.classList.add("is-crate-fading");

        const fromCratePoses = homeCratePoses(g, active);
        const toCratePoses = crates.map((_, id) =>
          cratePoseForOffset(g, id - active),
        );
        // Make sure the active crate is exactly at its home pose while fading.
        setCratePose(crates[active], { ...fromCratePoses[active] });
        syncCrateStageToCamera();

        const coreTargets = core.map((record, slotIndex) => {
          const index = record.index;
          const target = targetFinalPose(index, centerPose, selectedIndex);
          return {
            record,
            index,
            slotIndex,
            selected: index === selectedIndex,
            target,
          };
        });

        const homePose = homeBasePose(g);
        const extraItems = extras.map((record) => {
          const index = record.index;
          const stackIndex = all.length - 1 - index;
          const target = targetFinalPose(index, centerPose, selectedIndex);
          return {
            record,
            index,
            stackIndex,
            fromPosition: homePose.position
              .clone()
              .add(compactOffset(homePose, stackIndex)),
            fromQuaternion: homePose.quaternion.clone(),
            fromScale:
              BOX_COMPACT_SCALE * (1 - 0.012 * Math.min(stackIndex, 3)),
            toPosition: target.position.clone(),
            toQuaternion: target.quaternion.clone(),
            toScale: target.scale,
          };
        });

        const sideOverlayRecords = homeSideOverlayRecords(active);

        state.homeTransition = {
          phase: "exit",
          start: now,
          fadeMs: reducedMotion ? 15 : HOME_CRATE_FADE_OUT_MS,
          fadeDone: false,
          duration: reducedMotion ? 30 : HOME_EXIT_MS,
          active,
          allCount: all.length,
          coreTargets,
          coreItems: [],
          extraItems,
          sideOverlayRecords,
          fromCratePoses,
          toCratePoses,
        };
        return true;
      };

      /* ── home carousel (swipe between the three shown crates) ── */

      const homeCarouselPoseAt = (g, offset) => {
        const sign = offset < 0 ? -1 : 1;
        const ao = Math.abs(offset);
        const center = {
          x: g.centerX,
          y: HOME_CRATE_Y,
          rx: 0,
          ry: 0,
          scale: HOME_CRATE_SCALE,
          opacity: 1,
        };
        const side = {
          x: sign < 0 ? -HOME_SIDE_INSET : g.width + HOME_SIDE_INSET,
          y: HOME_SIDE_Y,
          rx: 0,
          ry: sign < 0 ? CRATE_SIDE_RY : -CRATE_SIDE_RY,
          scale: HOME_SIDE_SCALE,
          opacity: 1,
        };
        const parked = {
          x: side.x + sign * HOME_SWIPE_PARK_PX,
          y: HOME_SIDE_Y,
          rx: 0,
          ry: side.ry,
          scale: HOME_SIDE_SCALE * 0.82,
          opacity: 0,
        };
        if (ao <= 1) {
          return {
            pose: lerpCratePose(center, side, ao),
            centerWeight: 1 - ao,
          };
        }
        const t = clamp(ao - 1, 0, 1);
        return {
          pose: lerpCratePose(side, parked, t),
          centerWeight: 0,
        };
      };

      const setCrateContactShadowBlend = (crate, amount, centerWeight) => {
        if (!crate || !crate.shadowMaterial) return;
        const mix = clamp(amount, 0, 1);
        crate.shadowMesh.position.y = lerpNumber(
          CRATE_SHADOW.sideY,
          CRATE_SHADOW.y,
          clamp(centerWeight, 0, 1),
        );
        crate.shadowMaterial.opacity = mix;
        crate.shadowMesh.visible = mix > 0.004;
      };

      // Screen-space backdrop-blur rectangles matching each home crate's
      // glass front face (unclipped): centre pose, both side poses and the
      // parked off-screen pose. Interpolated per crate for the carousel so the
      // frosted blur follows the crate while it is dragged / settled.
      const HOME_BLUR_CENTER = {
        left: 73.5,
        top: 322.5,
        width: 255,
        height: 92.5,
        radius: 11,
      };
      const HOME_BLUR_SIDE_LEFT = {
        left: -66.5,
        top: 323.2,
        width: 101.5,
        height: 41.2,
        radius: 6,
      };
      const HOME_BLUR_SIDE_RIGHT = {
        left: 367,
        top: 323.2,
        width: 101.5,
        height: 41.2,
        radius: 6,
      };
      const lerpBlurRect = (a, b, t) => ({
        left: lerpNumber(a.left, b.left, t),
        top: lerpNumber(a.top, b.top, t),
        width: lerpNumber(a.width, b.width, t),
        height: lerpNumber(a.height, b.height, t),
        radius: lerpNumber(a.radius, b.radius, t),
      });
      const homeBlurForOffset = (offset) => {
        const sign = offset < 0 ? -1 : 1;
        const ao = Math.abs(offset);
        if (ao >= 2) return { rect: null, alpha: 0 };
        const side =
          sign < 0 ? HOME_BLUR_SIDE_LEFT : HOME_BLUR_SIDE_RIGHT;
        if (ao <= 1) {
          return {
            rect: lerpBlurRect(HOME_BLUR_CENTER, side, ao),
            alpha: 1,
          };
        }
        const t = ao - 1;
        const sideCx = side.left + side.width / 2;
        const sideCy = side.top + side.height / 2;
        const w = side.width * 0.82;
        const h = side.height * 0.82;
        const parked = {
          left: sideCx + sign * HOME_SWIPE_PARK_PX - w / 2,
          top: sideCy - h / 2,
          width: w,
          height: h,
          radius: side.radius * 0.82,
        };
        return {
          rect: lerpBlurRect(side, parked, t),
          alpha: 1 - t,
        };
      };

      // Continuously lay out all crates for a fractional home carousel
      // position p (e.g. 1 = sequence 1 centred; 1.4 = dragged 40% toward 2).
      const applyHomeCarouselPosition = (p) => {
        const g = getCrateGeometry();
        for (let id = 0; id < crates.length; id += 1) {
          const crate = crates[id];
          const offset = id - p;
          const ao = Math.abs(offset);
          const blurEl = crateBlurEls[id];
          if (blurEl) {
            const blur = homeBlurForOffset(offset);
            if (blur.rect) {
              blurEl.style.left = `${blur.rect.left.toFixed(2)}px`;
              blurEl.style.top = `${blur.rect.top.toFixed(2)}px`;
              blurEl.style.width = `${blur.rect.width.toFixed(2)}px`;
              blurEl.style.height = `${blur.rect.height.toFixed(2)}px`;
              blurEl.style.borderRadius = `${blur.rect.radius.toFixed(2)}px`;
            }
            blurEl.style.setProperty(
              "--crate-blur-alpha",
              blur.alpha.toFixed(3),
            );
          }
          const { pose, centerWeight } = homeCarouselPoseAt(g, offset);
          setCratePose(crate, pose);
          setCrateShellTilt(crate, HOME_CRATE_SHELL_RX);
          setCrateShellScaleX(
            crate,
            lerpNumber(1, HOME_CRATE_SHELL_SCALE_X, centerWeight),
          );
          setCrateShellScaleY(
            crate,
            lerpNumber(1, HOME_CRATE_SHELL_SCALE_Y, centerWeight),
          );
          setCrateShellOffsetY(
            crate,
            lerpNumber(0, HOME_CRATE_SHELL_OFFSET_Y, centerWeight),
          );
          setCrateContactShadowBlend(
            crate,
            ao < 2 ? 1 : 0,
            centerWeight,
          );
          const core = crateCoreRecords(sequences[id]);
          const sideWeight = Math.min(1, ao);
          core.forEach((record, slotIndex) => {
            setCrateOverlayMix(record, 0);
            setCrateVeilMix(record, sideWeight, slotIndex);
            const story = slotIndex === 0 ? centerWeight : 0;
            record.storyMix = story;
            record.storyMaterial.opacity = story;
            record.storyMesh.visible = story > 0.002;
          });
        }
      };

      const finalizeHomeCarousel = (to) => {
        const active = clamp(Math.round(to), 0, sequences.length - 1);
        const hc = state.homeCarousel;
        if (hc) {
          hc.p = active;
          hc.anim = null;
        }
        applyHomeCarouselPosition(active);
        app.classList.remove("is-home-swiping");
        // Home has its own selected crate (`state.homeActive`); the detail
        // view's state is only committed when leaving home via exitHome().
        const previous = state.homeActive;
        state.homeActive = active;
        sequences[active].records.forEach((record, index) => {
          record.index = index;
        });
        if (active !== previous) {
          setHomeCaption(active);
          // Keep the detail view's description / interaction-bar art in
          // sync with home's selected crate (they are hidden while on home).
          setBoxDescription(active);
          setBoxInteraction(active);
        }
      };

      const updateHomeCarousel = (now) => {
        const hc = state.homeCarousel;
        if (!hc || !hc.anim) return;
        const anim = hc.anim;
        const raw = clamp((now - anim.start) / anim.duration, 0, 1);
        // 300ms ease-out (cubic).
        const eased = 1 - Math.pow(1 - raw, 3);
        hc.p = lerpNumber(anim.from, anim.to, eased);
        applyHomeCarouselPosition(hc.p);
        if (raw >= 1) {
          finalizeHomeCarousel(anim.to);
        }
      };

      state.updateHomeCarousel = updateHomeCarousel;

      const startHomeSettle = (targetSeq) => {
        const hc = state.homeCarousel;
        if (!hc) return;
        const to = clamp(targetSeq, 0, sequences.length - 1);
        const from = clamp(hc.p, 0, sequences.length - 1);
        if (to !== state.homeActive) setHomeCaption(to);
        if (Math.abs(to - from) < 0.0005) {
          hc.anim = null;
          finalizeHomeCarousel(to);
          return;
        }
        hc.anim = {
          from,
          to,
          start: performance.now(),
          duration: reducedMotion ? 1 : HOME_SWIPE_SETTLE_MS,
        };
      };

      const updateHomeTransition = (now, dt, time) => {
        const transition = state.homeTransition;
        if (!transition) return;
        const elapsed = now - transition.start;
        const raw = clamp(elapsed / transition.duration, 0, 1);
        const progress = easeInOutCubic(raw);
        const storyFade = 1 - clamp(elapsed / HOME_STORY_FADE_MS, 0, 1);

        if (transition.phase === "enter") {
          for (const item of transition.coreItems) {
            const record = item.record;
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
            const dim = item.fromDim * (1 - progress);
            record.dim = dim;
            setRecordShade(record, dim);
            const story = item.fromStory * storyFade;
            record.storyMix = story;
            record.storyMaterial.opacity = story;
            record.storyMesh.visible = story > 0.002;
            const shadow = item.fromShadow * storyFade;
            record.shadowMix = shadow;
            record.shadowMaterial.opacity = 0.5 * shadow;
            record.shadowMesh.visible = shadow > 0.002;
          }

          // Extra sleeves (beyond the crate's four) gather toward the crate
          // and fade out, like during a crate switch.
          const fadeStart = Math.min(
            HOME_EXTRA_FADE_START_MS,
            transition.duration * 0.3,
          );
          const fadeRaw = clamp(
            (elapsed - fadeStart) / HOME_EXTRA_FADE_OUT_MS,
            0,
            1,
          );
          const fadeOut = Math.pow(1 - fadeRaw, 3);
          for (const item of transition.extraItems) {
            const record = item.record;
            if (fadeRaw > 0 && fadeOut <= 0.002) {
              record.group.visible = false;
              continue;
            }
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
            const dim = item.fromDim * (1 - progress);
            record.dim = dim;
            setRecordShade(record, dim);
            const story = item.fromStory * storyFade;
            record.storyMix = story;
            record.storyMaterial.opacity = story;
            record.storyMesh.visible = story > 0.002;
            const shadow = item.fromShadow * storyFade;
            record.shadowMix = shadow;
            record.shadowMaterial.opacity = 0.5 * shadow;
            record.shadowMesh.visible = shadow > 0.002;
            if (fadeRaw > 0) {
              for (const material of record.materials) {
                if (!material.transparent) {
                  material.transparent = true;
                  material.needsUpdate = true;
                }
                material.opacity = fadeOut;
              }
            }
          }

          for (const item of transition.sideOverlayRecords) {
            setCrateOverlayMix(item.record, Math.max(0, 1 - progress));
            setCrateVeilMix(item.record, progress, item.slotIndex);
          }

          const crateFadeIn = smoothStep(0.02, 0.42, raw);
          for (let id = 0; id < crates.length; id += 1) {
            const pose = lerpCratePose(
              transition.fromCratePoses[id],
              transition.toCratePoses[id],
              progress,
            );
            if (id === transition.active) {
              pose.opacity = crateFadeIn;
              setCrateShellScaleX(
                crates[id],
                lerpNumber(1, HOME_CRATE_SHELL_SCALE_X, progress),
              );
              setCrateShellScaleY(
                crates[id],
                lerpNumber(1, HOME_CRATE_SHELL_SCALE_Y, progress),
              );
              setCrateShellOffsetY(
                crates[id],
                lerpNumber(0, HOME_CRATE_SHELL_OFFSET_Y, progress),
              );
            }
            if (Math.abs(id - transition.active) <= 1) {
              setCrateShellTilt(
                crates[id],
                lerpNumber(0, HOME_CRATE_SHELL_RX, progress),
              );
              setCrateContactShadow(
                crates[id],
                id === transition.active ? crateFadeIn : progress,
                id !== transition.active,
              );
            }
            setCratePose(crates[id], pose);
          }
          if (raw < 1) return;

          // Settle exactly at the home pose.
          for (const item of transition.coreItems) {
            const record = item.record;
            record.group.position.copy(item.toPosition);
            record.group.quaternion.copy(item.toQuaternion);
            record.group.scale.setScalar(item.toScale);
            record.dim = 0;
            setRecordShade(record, 0);
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
            setCrateOverlayMix(record, 0);
          }
          for (const item of transition.extraItems) {
            const record = item.record;
            record.group.visible = false;
            record.dim = 0;
            setRecordShade(record, 0);
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          }
          for (const item of transition.sideOverlayRecords) {
            setCrateOverlayMix(item.record, 0);
            setCrateVeilMix(item.record, 1, item.slotIndex);
          }
          for (let id = 0; id < crates.length; id += 1) {
            const pose = { ...transition.toCratePoses[id] };
            if (id === transition.active) {
              pose.opacity = 1;
              setCrateShellScaleX(crates[id], HOME_CRATE_SHELL_SCALE_X);
              setCrateShellScaleY(crates[id], HOME_CRATE_SHELL_SCALE_Y);
              setCrateShellOffsetY(crates[id], HOME_CRATE_SHELL_OFFSET_Y);
            }
            setCrateShellTilt(
              crates[id],
              Math.abs(id - transition.active) <= 1
                ? HOME_CRATE_SHELL_RX
                : 0,
            );
            setCrateContactShadow(
              crates[id],
              Math.abs(id - transition.active) <= 1 ? 1 : 0,
              id !== transition.active,
            );
            setCratePose(crates[id], pose);
          }
          app.classList.remove("is-crate-fading");
          state.homeCarousel = { p: transition.active, anim: null };
          state.home = true;
          state.homeTransition = null;
          state.paging = false;
          state.pagingPhase = "idle";
          state.pageMotion = null;
          state.selected = -1;
          state.scroll = transition.allCount - 1;
          state.scrollTarget = transition.allCount - 1;
          state.focus = transition.allCount - 1;
          state.scrollVelocity = 0;
          return;
        }

        // Exit: first fade the middle crate out in place (everything else
        // stays still); once it is completely gone, start the displacement
        // transition back to the shelf detail view.
        const fadeMs = transition.fadeMs || 0;
        if (!transition.fadeDone) {
          const fadeRaw = fadeMs > 0 ? clamp(elapsed / fadeMs, 0, 1) : 1;
          const fadeAmount = 1 - smoothStep(0, 1, fadeRaw);
          const pose = { ...transition.fromCratePoses[transition.active] };
          pose.opacity = fadeAmount;
          setCratePose(crates[transition.active], pose);
          // Covers live inside the crate group; keep the group visible so the
          // four sleeves stay on screen while only the glass shell fades.
          crates[transition.active].group.visible = true;
          setCrateContactShadow(crates[transition.active], fadeAmount, false);
          // The side crates' covers start swapping their home white veil for
          // the detail double overlay right on click (finishing when the
          // displacement lands).
          const overlayT = clamp(
            elapsed / (fadeMs + transition.duration),
            0,
            1,
          );
          const earlyOverlayIn = 1 - Math.pow(1 - overlayT, 2);
          for (const item of transition.sideOverlayRecords) {
            setCrateOverlayMix(item.record, earlyOverlayIn);
            setCrateVeilMix(item.record, 1 - earlyOverlayIn, item.slotIndex);
          }
          if (elapsed < fadeMs) return;

          transition.fadeDone = true;
          app.classList.remove("is-home");
          if (dustField) dustField.points.visible = true;
          syncCrateStageToCamera();

          // Re-parent the four sleeves back to the shelf, keeping their
          // home-slot world poses as the start of the displacement.
          transition.coreItems = transition.coreTargets.map((entry) => {
            const record = entry.record;
            setCrateOverlayMix(record, 0);
            shelfGroup.attach(record.group);
            record.group.visible = true;
            return {
              record,
              index: entry.index,
              selected: entry.selected,
              fromPosition: record.group.position.clone(),
              fromQuaternion: record.group.quaternion.clone(),
              fromScale: record.group.scale.x,
              toPosition: entry.target.position.clone(),
              toQuaternion: entry.target.quaternion.clone(),
              toScale: entry.target.scale,
            };
          });

          // The glass shell has fully faded: park the active crate at its
          // normal hidden centre pose and restore its shell transforms.
          setCratePose(
            crates[transition.active],
            transition.toCratePoses[transition.active],
          );
          setCrateShellScaleX(crates[transition.active], 1);
          setCrateShellScaleY(crates[transition.active], 1);
          setCrateShellOffsetY(crates[transition.active], 0);
          setCrateShellTilt(crates[transition.active], 0);
          setCrateContactShadow(crates[transition.active], 0, false);
        }

        const exitElapsed = elapsed - fadeMs;
        const exitRaw = clamp(exitElapsed / transition.duration, 0, 1);
        const exitProgress = easeInOutCubic(exitRaw);
        const dimT = smoothStep(0.25, 0.85, exitRaw);
        // The front cover's drop shadow fades in during the second half of
        // the displacement (exitRaw 0.5 → 1), reaching full strength exactly
        // when the sleeve lands in the lifted detail pose.
        const shadowIn = smoothStep(0.5, 1, exitRaw);
        for (const item of transition.coreItems) {
          const record = item.record;
          record.group.position.lerpVectors(
            item.fromPosition,
            item.toPosition,
            exitProgress,
          );
          record.group.quaternion
            .copy(item.fromQuaternion)
            .slerp(item.toQuaternion, exitProgress);
          record.group.scale.setScalar(
            lerpNumber(item.fromScale, item.toScale, exitProgress),
          );
          if (item.selected) {
            record.dim = 0;
            setRecordShade(record, 0);
            // The story print was already on in the home crate; keep it on
            // while the sleeve flies back to the lifted centre pose.
            record.storyMix = 1;
            record.storyMaterial.opacity = 1;
            record.storyMesh.visible = true;
            record.shadowMix = shadowIn;
            record.shadowMaterial.opacity = 0.5 * shadowIn;
            record.shadowMesh.visible = shadowIn > 0.002;
          } else {
            record.dim = dimT;
            setRecordShade(record, dimT);
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
          }
        }

        const extraIn = smoothStep(0.35, 0.9, exitRaw);
        for (const item of transition.extraItems) {
          const record = item.record;
          record.group.visible = extraIn > 0.002;
          record.group.position.lerpVectors(
            item.fromPosition,
            item.toPosition,
            exitProgress,
          );
          record.group.quaternion
            .copy(item.fromQuaternion)
            .slerp(item.toQuaternion, exitProgress);
          record.group.scale.setScalar(
            lerpNumber(item.fromScale, item.toScale, exitProgress),
          );
          record.dim = extraIn;
          setRecordShade(record, extraIn);
          record.storyOn = false;
          record.storyMix = 0;
          record.storyMaterial.opacity = 0;
          record.storyMesh.visible = false;
          record.shadowMix = 0;
          record.shadowMaterial.opacity = 0;
          record.shadowMesh.visible = false;
          for (const material of record.materials) {
            if (!material.transparent) {
              material.transparent = true;
              material.needsUpdate = true;
            }
            material.opacity = extraIn;
          }
        }

        // Continues the crossfade started on click during phase A.
        const overlayT = clamp(
          elapsed / (fadeMs + transition.duration),
          0,
          1,
        );
        const sideOverlayIn = 1 - Math.pow(1 - overlayT, 2);
        for (const item of transition.sideOverlayRecords) {
          setCrateOverlayMix(item.record, sideOverlayIn);
          setCrateVeilMix(item.record, 1 - sideOverlayIn, item.slotIndex);
        }

        const crateFadeOut = 1 - smoothStep(0.35, 0.85, exitRaw);
        for (let id = 0; id < crates.length; id += 1) {
          const offset = id - transition.active;
          if (offset === 0) continue; // already faded out and parked hidden
          const pose = lerpCratePose(
            transition.fromCratePoses[id],
            transition.toCratePoses[id],
            exitProgress,
          );
          if (Math.abs(offset) === 1) {
            setCrateShellTilt(
              crates[id],
              lerpNumber(HOME_CRATE_SHELL_RX, 0, exitProgress),
            );
            setCrateContactShadow(crates[id], crateFadeOut, true);
          }
          setCratePose(crates[id], pose);
        }
        if (exitRaw < 1) return;

        // Settle into the normal shelf view.
        for (const item of transition.coreItems) {
          const record = item.record;
          record.group.position.copy(item.toPosition);
          record.group.quaternion.copy(item.toQuaternion);
          record.group.scale.setScalar(item.toScale);
          record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
          if (item.selected) {
            record.storyOn = true;
            record.storyMix = 1;
            record.storyMaterial.opacity = 1;
            record.storyMesh.visible = true;
            record.shadowMix = 1;
            record.shadowMaterial.opacity = 0.5;
            record.shadowMesh.visible = true;
          } else {
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
          }
          record.dim = item.selected ? 0 : 1;
          setRecordShade(record, record.dim);
        }
        for (const item of transition.extraItems) {
          const record = item.record;
          record.group.visible = true;
          record.group.position.copy(item.toPosition);
          record.group.quaternion.copy(item.toQuaternion);
          record.group.scale.setScalar(item.toScale);
          record.tiltCurrent = THREE.MathUtils.degToRad(tiltUpper);
          record.storyOn = false;
          record.storyMix = 0;
          record.storyMaterial.opacity = 0;
          record.storyMesh.visible = false;
          record.shadowMix = 0;
          record.shadowMaterial.opacity = 0;
          record.shadowMesh.visible = false;
          record.dim = 1;
          setRecordShade(record, 1);
          for (const material of record.materials) {
            if (material.transparent || material.opacity !== 1) {
              material.transparent = false;
              material.opacity = 1;
              material.needsUpdate = true;
            }
          }
        }
        for (const item of transition.sideOverlayRecords) {
          setCrateOverlayMix(item.record, 1);
          setCrateVeilMix(item.record, 0, item.slotIndex);
        }
        for (let id = 0; id < sequences.length; id += 1) {
          crateCoreRecords(sequences[id]).forEach((record, slotIndex) => {
            setCrateVeilMix(record, 0, slotIndex);
          });
        }
        for (let id = 0; id < crates.length; id += 1) {
          if (id === transition.active) {
            setCrateShellScaleX(crates[id], 1);
            setCrateShellScaleY(crates[id], 1);
            setCrateShellOffsetY(crates[id], 0);
          }
          setCrateShellTilt(crates[id], 0);
          setCrateContactShadow(crates[id], 0);
          setCratePose(crates[id], transition.toCratePoses[id]);
        }
        state.home = false;
        state.homeTransition = null;
        state.paging = false;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        state.scroll = transition.allCount - 1;
        state.scrollTarget = transition.allCount - 1;
        state.focus = transition.allCount - 1;
        state.scrollVelocity = 0;
        state.selected = -1;
        app.classList.remove("is-crate-fading");
        if (dustField) dustField.points.visible = true;
        setSelected(transition.allCount - 1);
      };

      state.updateHomeTransition = updateHomeTransition;

      // Instantly place the scene + DOM in the home end state (no animation);
      // used when the detail page slides away to reveal the home page.
      const snapToHome = (homeActive) => {
        const homeSeq = sequences[homeActive];
        const all = homeSeq.records;
        // If the detail view was returned from mid crate-switch (the 820ms+
        // background fade-ins still running), finish them first so their
        // loops cannot re-show extra sleeves / re-tint crates while on home.
        if (state.extraReveal || state.crateReveal) {
          finishBackgroundReveals();
        }
        window.clearTimeout(pagePhaseTimer);
        window.clearTimeout(pageEndTimer);
        state.selected = -1;
        state.pagingPhase = "idle";
        state.pageMotion = null;
        app.classList.remove("is-selected");
        app.classList.remove("is-crate-fading");
        app.classList.add("is-home");
        if (dustField) dustField.points.visible = false;

        // Put every crate's bottom four sleeves back inside its own crate and
        // hide all extra sleeves, so home is consistent no matter which crate
        // was active in the detail view.
        for (let id = 0; id < sequences.length; id += 1) {
          const seq = sequences[id];
          const crate = crates[id];
          const list = seq.records;
          list.forEach((record, index) => {
            record.index = index;
            record.storyOn = false;
          });
          const core = crateCoreRecords(seq);
          const coreSet = new Set(core);
          core.forEach((record, slotIndex) => {
            const slot = crateSlotPose(slotIndex);
            setCrateOverlayMix(record, 0);
            crate.content.add(record.group);
            record.group.position.copy(slot.position);
            record.group.quaternion.copy(slot.quaternion);
            record.group.scale.setScalar(slot.scale);
            record.group.visible = true;
            record.dim = 0;
            setRecordShade(record, 0);
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          });
          for (const record of list) {
            if (coreSet.has(record)) continue;
            record.group.visible = false;
            record.dim = 0;
            setRecordShade(record, 0);
            record.storyOn = false;
            record.storyMix = 0;
            record.storyMaterial.opacity = 0;
            record.storyMesh.visible = false;
            record.shadowMix = 0;
            record.shadowMaterial.opacity = 0;
            record.shadowMesh.visible = false;
            for (const material of record.materials) {
              if (material.transparent || material.opacity !== 1) {
                material.transparent = false;
                material.opacity = 1;
                material.needsUpdate = true;
              }
            }
          }
        }

        // Keep the detail view's art in sync with home's own selected crate
        // (they are hidden while home is showing).
        setBoxDescription(homeActive);
        setBoxInteraction(homeActive);
        setHomeCaption(homeActive);
        state.homeActive = homeActive;
        state.homeCarousel = { p: homeActive, anim: null };
        app.classList.remove("is-home-swiping");
        applyHomeCarouselPosition(homeActive);
        state.home = true;
        state.homeTransition = null;
        state.scroll = all.length - 1;
        state.scrollTarget = all.length - 1;
        state.focus = all.length - 1;
        state.scrollVelocity = 0;
      };

      // Detail view -> home: snapshot the current 3D frame, snap the scene and
      // DOM to the home end state, then slide the whole detail page (atmosphere
      // + snapshot + crate mask + UI) to the right off screen.
      const slideToHome = () => {
        if (
          !state.ready ||
          state.paging ||
          state.boxTransition ||
          state.home ||
          state.homeTransition
        ) {
          return false;
        }
        if (app.classList.contains("is-camera-open")) return false;
        if (app.classList.contains("is-page-out")) return false;
        const active = state.boxActive;
        const sequence = sequences[active];
        if (!sequence || !sequence.records.length) return false;

        // 1) Capture the detail view's 3D frame before switching the scene.
        renderer.render(scene, camera);
        stageSnap.width = canvas.width;
        stageSnap.height = canvas.height;
        const snapCtx = stageSnap.getContext("2d");
        if (snapCtx) {
          snapCtx.clearRect(0, 0, stageSnap.width, stageSnap.height);
          snapCtx.drawImage(canvas, 0, 0);
        }

        // 2) Instantly prepare the home page underneath and redraw the live
        //    canvas with the home crate pose. Home always shows its own
        //    selected crate (default crate 2), not whichever crate the detail
        //    view was switched to.
        const homeActive = clamp(
          state.homeActive ?? 1,
          0,
          sequences.length - 1,
        );
        snapToHome(homeActive);
        renderer.render(scene, camera);

        // 3) Slide the detail page layers right off screen.
        window.clearTimeout(pageSlideTimer);
        pageSlideTimer = 0;
        state.paging = true;
        app.classList.add("is-page-out");

        // 4) Once the slide finishes, put the layers back off-screen without
        //    transitions and leave the home state in place.
        pageSlideTimer = window.setTimeout(() => {
          pageSlideTimer = 0;
          app.classList.add("is-no-page-transition");
          app.classList.remove("is-page-out");
          void app.offsetWidth;
          requestAnimationFrame(() => {
            if (!app.classList.contains("is-page-out")) {
              app.classList.remove("is-no-page-transition");
            }
          });
          state.paging = false;
        }, HOME_PAGE_SLIDE_MS + 30);
        return true;
      };

      // Tapping the big centre crate on the home screen opens the detail
      // view (shelf sequence + crates) through the same reverse transition.
      const isHomeCrateTap = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return false;
        const g = getCrateGeometry();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        return (
          Math.abs(x - g.centerX) <= 134 &&
          y >= HOME_CRATE_Y - 146 &&
          y <= HOME_CRATE_Y + 148
        );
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

      // Tapping the visible sliver of a neighbouring crate switches to it,
      // just like swiping toward that side.
      const sideCrateDirection = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return 0;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (y < rect.height * 0.4 || y > rect.height * 0.68) return 0;
        const edge = rect.width * (44 / 402);
        if (x <= edge && state.boxActive - 1 >= 0) return -1;
        if (x >= rect.width - edge && state.boxActive + 1 < sequences.length) {
          return 1;
        }
        return 0;
      };

      const onTap = (clientX, clientY) => {
        const crateDir = sideCrateDirection(clientX, clientY);
        if (crateDir !== 0 && startBoxSwipe(crateDir)) return;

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
        if (state.home) {
          if (state.paging || state.homeTransition) return;
          if (activePointer !== null) return;
          if (!state.homeCarousel) {
            state.homeCarousel = { p: state.boxActive, anim: null };
          }
          if (state.homeCarousel.anim) return;
          activePointer = event.pointerId;
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch {
            /* fine without capture */
          }
          const nowHome = performance.now();
          pointerStart = {
            x: event.clientX,
            y: event.clientY,
            t: nowHome,
          };
          pointerLast = {
            x: event.clientX,
            y: event.clientY,
            t: nowHome,
          };
          homeGesture = {
            startX: event.clientX,
            startY: event.clientY,
            lastX: event.clientX,
            lastT: nowHome,
            baseP: state.homeCarousel.p,
            velocity: 0,
            dragging: false,
            cancelled: false,
          };
          return;
        }
        if (state.homeTransition) return;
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

        if (state.home) {
          const gs = homeGesture;
          if (!gs || !state.homeCarousel) return;
          const nowHome = performance.now();
          const hdx = event.clientX - gs.startX;
          const hdy = event.clientY - gs.startY;
          if (!gs.dragging) {
            if (Math.abs(hdx) > 6 && Math.abs(hdx) > Math.abs(hdy) * 1.05) {
              gs.dragging = true;
              gs.lastX = event.clientX;
              gs.lastT = nowHome;
              gs.velocity = 0;
              app.classList.add("is-home-swiping");
            } else {
              if (Math.abs(hdy) > 12 && Math.abs(hdy) > Math.abs(hdx)) {
                gs.cancelled = true;
              }
              return;
            }
          }
          const dtHome = Math.max(nowHome - gs.lastT, 1);
          gs.velocity = (event.clientX - gs.lastX) / dtHome;
          gs.lastX = event.clientX;
          gs.lastT = nowHome;
          const nextP = clamp(
            gs.baseP - hdx / HOME_SWIPE_DISTANCE,
            0,
            sequences.length - 1,
          );
          state.homeCarousel.p = nextP;
          applyHomeCarouselPosition(nextP);
          return;
        }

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

        if (state.home) {
          const gs = homeGesture;
          homeGesture = null;
          const nowHome = performance.now();
          if (!gs) {
            releasePointer(event);
            return;
          }
          const hdx = event.clientX - gs.startX;
          const hdy = event.clientY - gs.startY;
          releasePointer(event);
          if (!gs.dragging) {
            if (!gs.cancelled && Math.hypot(hdx, hdy) <= 10) {
              if (isHomeCrateTap(event.clientX, event.clientY)) exitHome();
            }
            return;
          }
          const base = Math.round(gs.baseP);
          const pNow = state.homeCarousel ? state.homeCarousel.p : base;
          const delta = pNow - gs.baseP;
          const releaseV =
            nowHome - gs.lastT > 90 ? 0 : gs.velocity;
          const flick = Math.abs(releaseV) >= HOME_SWIPE_FLICK_V;
          let dir = 0;
          if (Math.abs(delta) >= HOME_SWIPE_COMMIT) {
            dir = delta > 0 ? 1 : -1;
          } else if (flick) {
            // Swipe left (negative velocity) brings the right crate in.
            dir = releaseV < 0 ? 1 : -1;
          }
          let target = base;
          if (dir !== 0) {
            const candidate = base + dir;
            if (candidate >= 0 && candidate < sequences.length) {
              target = candidate;
            }
          }
          startHomeSettle(target);
          return;
        }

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
        if (state.home) {
          const gs = homeGesture;
          homeGesture = null;
          releasePointer(event);
          if (gs && gs.dragging) {
            startHomeSettle(Math.round(gs.baseP));
          } else {
            app.classList.remove("is-home-swiping");
          }
          return;
        }
        const wasSelectedGesture = gestureSelected;
        const wasDragging = isDragging;
        releasePointer(event);
        isDragging = false;
        gestureSelected = false;
        if (wasDragging && !wasSelectedGesture) snap();
      };

      const onWheel = (event) => {
        if (!state.ready) return;
        if (
          event.target instanceof Element &&
          event.target.closest(".camera-panel")
        ) {
          return;
        }
        event.preventDefault();
        if (state.boxTransition) return;
        if (state.homeTransition) return;

        const wheelScale = event.deltaMode === 1 ? 16 : 1;
        const deltaX = event.deltaX * wheelScale;
        const deltaY = event.deltaY * wheelScale;

        // A two-finger trackpad swipe (or horizontal mouse wheel) switches
        // crates. Accumulate small pixel deltas so one gesture moves exactly
        // one crate.
        if (
          Math.abs(deltaX) > 1.5 &&
          Math.abs(deltaX) > Math.abs(deltaY) * 1.15
        ) {
          // On the home screen a trackpad / horizontal-wheel swipe counts as
          // a flick: it directly settles to the neighbouring crate (300ms
          // ease-out) regardless of how far it accumulated.
          if (state.home) {
            if (state.paging) return;
            if (homeGesture && homeGesture.dragging) return;
            if (!state.homeCarousel) {
              state.homeCarousel = { p: state.boxActive, anim: null };
            }
            if (state.homeCarousel.anim) return;
            window.clearTimeout(wheelBoxResetTimer);
            wheelBoxResetTimer = window.setTimeout(() => {
              wheelBoxAccum = 0;
            }, 220);
            wheelBoxAccum += deltaX;
            const nowHome = performance.now();
            if (
              Math.abs(wheelBoxAccum) >= 24 &&
              nowHome - lastBoxWheelStep > 500
            ) {
              const direction = wheelBoxAccum > 0 ? 1 : -1;
              wheelBoxAccum = 0;
              lastBoxWheelStep = nowHome;
              const base = clamp(
                Math.round(state.homeCarousel.p),
                0,
                sequences.length - 1,
              );
              const target = clamp(
                base + direction,
                0,
                sequences.length - 1,
              );
              if (target !== base) app.classList.add("is-home-swiping");
              startHomeSettle(target);
            }
            return;
          }
          if (state.homeTransition) return;
          window.clearTimeout(wheelBoxResetTimer);
          wheelBoxResetTimer = window.setTimeout(() => {
            wheelBoxAccum = 0;
          }, 220);
          wheelBoxAccum += deltaX;
          const now = performance.now();
          if (
            Math.abs(wheelBoxAccum) >= 24 &&
            now - lastBoxWheelStep > 500
          ) {
            const direction = wheelBoxAccum > 0 ? 1 : -1;
            wheelBoxAccum = 0;
            lastBoxWheelStep = now;
            startBoxSwipe(direction);
          }
          return;
        }
        wheelBoxAccum = 0;
        if (state.home) return;

        if (state.selected >= 0) {
          const now = performance.now();
          if (Math.abs(deltaY) > 2 && now - lastWheelStep > 240) {
            lastWheelStep = now;
            stepSelection(deltaY > 0 ? 1 : -1);
          }
          return;
        }

        state.scrollTarget = clamp(
          state.scrollTarget + deltaY / DRAG_PX_PER_RECORD,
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
        if (state.home || state.homeTransition) return;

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
      // Listen on the whole app (not just the canvas) so trackpad swipes work
      // over the status header as well; the camera panel is excluded above.
      app.addEventListener("wheel", onWheel, { passive: false });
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
          if (state.boxTransition || state.home || state.homeTransition) return;
          setSelected(clamp(Math.round(index), 0, records.length - 1));
        },
        close: clearSelected,
        scrollTo: (index) => {
          if (state.boxTransition || state.home || state.homeTransition) return;
          if (state.selected >= 0) clearSelected();
          state.scrollTarget = clamp(
            Math.round(index),
            0,
            records.length - 1,
          );
        },
        swipeBox: (direction) => startBoxSwipe(direction >= 0 ? 1 : -1),
        home: () => slideToHome(),
        leaveHome: () => exitHome(),
        back: () => slideToHome(),
        initialHome: () => {
          snapToHome(
            clamp(state.homeActive ?? 1, 0, sequences.length - 1),
          );
        },
        state: () => ({
          selected: state.selected,
          focus: state.focus,
          scroll: state.scroll,
          scrollTarget: state.scrollTarget,
          ready: state.ready,
          boxActive: state.boxActive,
          homeActive: state.homeActive,
          boxSwitching: Boolean(state.boxTransition),
          home: state.home,
          homeTransition: Boolean(state.homeTransition),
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

/* Gaussian-blurred square silhouette for the extracted sleeve's drop
   shadow (0px / 0px offset, blur 48.2px, spread 0, #000 at 50%). The
   rectangle indicator is separable, so the blurred coverage is the product
   of two 1-D Gaussian edge integrals. */
function erfApprox(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
      0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

function makeSelectionShadowTexture() {
  const size = 512;
  const referencePxPerUnit = STORY_REFERENCE_CARD / COVER_SIZE;
  // Figma blur is treated like a CSS blur radius: sigma = blur / 2.
  const sigma = (48.2 * 0.5) / referencePxPerUnit;
  const pad = sigma * 3.4;
  const worldSize = COVER_SIZE + pad * 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(size, size);
  const data = image.data;
  const half = COVER_SIZE / 2;
  const inv = 1 / (sigma * Math.SQRT2);
  const coverage = new Float32Array(size);
  for (let i = 0; i < size; i += 1) {
    const x = ((i + 0.5) / size - 0.5) * worldSize;
    coverage[i] =
      0.5 * (erfApprox((x + half) * inv) - erfApprox((x - half) * inv));
  }
  for (let y = 0; y < size; y += 1) {
    const cy = coverage[y];
    for (let x = 0; x < size; x += 1) {
      const index = (y * size + x) * 4;
      data[index] = 0;
      data[index + 1] = 0;
      data[index + 2] = 0;
      data[index + 3] = Math.round(255 * coverage[x] * cy);
    }
  }
  ctx.putImageData(image, 0, 0);
  return { canvas, worldSize };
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
  shadowGeometry,
  shadowTexture,
  maxAnisotropy,
}) {
  const image = await loadImage(encodeURI(album.file));
  const coverCanvas = makeSquareCover(image);
  const palette = extractPalette(coverCanvas);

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
    alphaTest: 0.5,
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

  // Two translucent tint layers over the front cover, shown while the
  // sleeve sits inside a record crate: #000 at 60% and #F2F4F7 at 40%.
  // They fade in/out in step with the crate shell (setCrateOverlayMix).
  const crateTintBackMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    alphaMap: getRoundedCoverAlphaTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const crateTintBack = new THREE.Mesh(storyGeometry, crateTintBackMaterial);
  crateTintBack.position.z = sleeveThickness / 2 + 0.0025;
  crateTintBack.renderOrder = 1;
  crateTintBack.visible = false;
  group.add(crateTintBack);

  const crateTintFrontMaterial = new THREE.MeshBasicMaterial({
    color: 0xf2f4f7,
    alphaMap: getRoundedCoverAlphaTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const crateTintFront = new THREE.Mesh(storyGeometry, crateTintFrontMaterial);
  crateTintFront.position.z = sleeveThickness / 2 + 0.004;
  crateTintFront.renderOrder = 1.2;
  crateTintFront.visible = false;
  group.add(crateTintFront);

  // Extra #F2F4F7 veil used only on the home screen's side crates; its
  // opacity is set per slot (front → back: 20% / 30% / 40% / 60%).
  const crateVeilMaterial = new THREE.MeshBasicMaterial({
    color: 0xf2f4f7,
    alphaMap: getRoundedCoverAlphaTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const crateVeilMesh = new THREE.Mesh(storyGeometry, crateVeilMaterial);
  crateVeilMesh.position.z = sleeveThickness / 2 + 0.0055;
  crateVeilMesh.renderOrder = 1.4;
  crateVeilMesh.visible = false;
  group.add(crateVeilMesh);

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

  // Drop shadow for the extracted (selected) sleeve: #000 at 50%, offset 0/0,
  // blur 48.2px, spread 0. It sits right behind the sleeve and fades in/out
  // with the selection (see updateShelf / box transitions).
  const shadowMaterial = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeometry, shadowMaterial);
  shadowMesh.position.z = -sleeveThickness / 2 - 0.035;
  shadowMesh.renderOrder = 0;
  shadowMesh.visible = false;
  group.add(shadowMesh);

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
    shadowMesh,
    shadowMaterial,
    shadowMix: 0,
    palette,
    dim: 0,
    glowMix: 0,
    crateOverlayMix: 0,
    crateVeilMesh,
    crateVeilMaterial,
    crateTintLayers: [
      {
        mesh: crateTintBack,
        material: crateTintBackMaterial,
        baseOpacity: 0.6,
      },
      {
        mesh: crateTintFront,
        material: crateTintFrontMaterial,
        baseOpacity: 0.4,
      },
    ],
  };
}

function setCrateOverlayMix(record, mix) {
  const amount = Math.max(0, Math.min(1, mix || 0));
  record.crateOverlayMix = amount;
  const layers = record.crateTintLayers;
  if (!layers) return;
  for (const layer of layers) {
    layer.material.opacity = layer.baseOpacity * amount;
    layer.mesh.visible = amount > 0.002;
  }
}

// Home side-crate veil: #F2F4F7 at 20/30/40/60% from the front cover (slot 0)
// to the back cover (slot 3), scaled by `amount` for enter/exit fades.
function setCrateVeilMix(record, amount, slotIndex) {
  const mix = Math.max(0, Math.min(1, amount || 0));
  const alpha = mix * (HOME_SIDE_VEIL[slotIndex] || 0);
  record.crateVeilMix = mix;
  if (record.crateVeilMaterial) record.crateVeilMaterial.opacity = alpha;
  if (record.crateVeilMesh) record.crateVeilMesh.visible = alpha > 0.002;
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
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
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

/* ── three-dimensional glass crates ───────────────────────── */

const CRATE_3D = {
  width: 0.78,
  height: 0.32,
  depth: 0.78,
  wall: 0.0055,
  radius: 0.065,
  cover: 0.72,
};

const CRATE_SIDE_SCALE = 0.96;
// When the second-to-last sleeve is the extracted one, the extracted sleeve
// and the sleeves above it lift by up to this much (world units) mid-flight,
// temporarily widening the gap to the bottom sleeve while they swap depth.
const CRATE_SPACING_LIFT = 0.7;
// Scale at which the crate's cover matches a full sequence sleeve, so the
// box grows / shrinks with its records while it travels.
const CRATE_SEQUENCE_SCALE = (COVER_SIZE * 0.98) / CRATE_3D.cover;
const CRATE_OFF_SCALE = 0.86;

// Home screen (mainWithoutBoxes.png) crate poses, fitted to the reference
// 402×874 homepage: the active crate sits big in the centre and the two
// neighbour crates sit smaller, higher and a little further inside the edges.
const HOME_CRATE_Y = 293;        // crate group origin y, CSS px from top
// At this scale the front sleeve projects to 230 × 230 px on the 402 × 874
// layout; scaling the glass shell group's x by this factor brings the
// rendered crate body (outer glass silhouette, rounded corners included) to
// the 255.16 px home width without changing the sleeves inside it.
const HOME_CRATE_SCALE = 1.875;
const HOME_CRATE_SHELL_SCALE_X = 0.9596;
// Home crates are seen from slightly above: the glass shell is pitched about
// X (top rim tilting away) while the sleeves stay upright, facing the camera.
const HOME_CRATE_SHELL_RX = 7;
// The centre crate's glass shell is also drawn a little shorter on the home
// screen (with the same front top/bottom edges as the reference: top rim
// ~322px, bottom ~415px) so the box wraps the lower part of the cover.
const HOME_CRATE_SHELL_SCALE_Y = 0.845;
const HOME_CRATE_SHELL_OFFSET_Y = 0.0561;
const HOME_SIDE_Y = 311;
const HOME_SIDE_SCALE = 0.74;
const HOME_SIDE_INSET = 15;      // neighbour crate centre sits 15px outside the edge
// Home side crates: white square veil on each of the 4 covers, front to back.
// (Front-most cover is currently tuned to 40% to preview the look.)
const HOME_SIDE_VEIL = [0.4, 0.3, 0.4, 0.6];
const HOME_ENTER_MS = 900;
const HOME_EXIT_MS = 900;
// Home -> detail: the middle crate fades out in place first; only after it
// has completely faded does the displacement transition start.
const HOME_CRATE_FADE_OUT_MS = 500;
// Detail page -> home: the whole detail page slides right off screen.
const HOME_PAGE_SLIDE_MS = 420;
// Home carousel: dragging one crate slot (center ↔ side) takes this many px.
const HOME_SWIPE_DISTANCE = 240;
// Slow drags commit when dragged at least this fraction of a slot; faster
// flicks commit regardless of distance.
const HOME_SWIPE_COMMIT = 0.5;
const HOME_SWIPE_FLICK_V = 0.45;
// Settle/bounce animation after releasing the finger (ease-out cubic).
const HOME_SWIPE_SETTLE_MS = 600;
// Extra off-screen travel for the crate leaving / entering the strip.
const HOME_SWIPE_PARK_PX = 170;
const HOME_STORY_FADE_MS = 350;
const HOME_EXTRA_FADE_START_MS = 220;
const HOME_EXTRA_FADE_OUT_MS = 300;

let crateGeometryCache = null;

// Contact shadow under the home-screen crates, using 投影.png directly
// (355 × 53 CSS px: a soft band whose darkest edge is at the bottom of the
// image). The plane sits behind the crate (z = -0.25 local); its bottom edge
// is aligned with the crate's bottom edge on screen, and it is drawn at its
// natural 355 × 53 px size for the centre crate. `y` / `sideY` are the plane
// centre y values that put the plane's bottom on the crate bottom for the
// centre / side home poses.
let crateProjectionTexture = null;
const CRATE_SHADOW = {
  width: 1.1845,
  height: 0.1768,
  y: -0.2936,
  sideY: -0.328,
  z: -0.25,
};

// Fallback (used only if 投影.png fails to load): procedural soft band with
// the dark edge along the bottom, matching the projection PNG layout.
let crateContactShadowTexture = null;

function getCrateContactShadowTexture() {
  if (crateContactShadowTexture) return crateContactShadowTexture;
  const w = 355;
  const h = 53;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y += 1) {
    const v = (y + 0.5) / h; // 0 top → 1 bottom (darkest)
    const vertical = Math.pow(v, 2.2);
    for (let x = 0; x < w; x += 1) {
      const u = Math.abs((x + 0.5) / w - 0.5);
      const edge = 0.5 - 0.04 * (1 - v) - u;
      const t = Math.max(0, Math.min(1, edge / 0.18));
      const horizontal = t * t * (3 - 2 * t);
      const a = 0.35 * vertical * horizontal;
      const i = (y * w + x) * 4;
      img.data[i] = 0;
      img.data[i + 1] = 0;
      img.data[i + 2] = 0;
      img.data[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const texture = new THREE.CanvasTexture(c);
  crateContactShadowTexture = texture;
  return texture;
}

function roundedRectPath(path, width, depth, radius) {
  const x = -width / 2;
  const y = -depth / 2;
  const r = Math.min(radius, width / 2, depth / 2);
  path.moveTo(x + r, y);
  path.lineTo(x + width - r, y);
  path.quadraticCurveTo(x + width, y, x + width, y + r);
  path.lineTo(x + width, y + depth - r);
  path.quadraticCurveTo(x + width, y + depth, x + width - r, y + depth);
  path.lineTo(x + r, y + depth);
  path.quadraticCurveTo(x, y + depth, x, y + depth - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  path.closePath();
  return path;
}

function getCrateGeometries() {
  if (crateGeometryCache) return crateGeometryCache;
  const { width, height, depth, wall, radius, cover } = CRATE_3D;

  const outer = roundedRectPath(
    new THREE.Shape(),
    width,
    depth,
    radius,
  );
  const hole = roundedRectPath(
    new THREE.Path(),
    width - wall * 2,
    depth - wall * 2,
    Math.max(0.02, radius - wall),
  );
  outer.holes.push(hole);

  const walls = new THREE.ExtrudeGeometry(outer, {
    depth: height,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.0009,
    bevelSize: 0.0009,
    bevelSegments: 1,
    curveSegments: 10,
  });
  walls.rotateX(-Math.PI / 2);

  const bottomShape = roundedRectPath(
    new THREE.Shape(),
    width - 0.012,
    depth - 0.012,
    radius,
  );
  const bottom = new THREE.ExtrudeGeometry(bottomShape, {
    depth: 0.007,
    steps: 1,
    bevelEnabled: false,
    curveSegments: 10,
  });
  bottom.rotateX(-Math.PI / 2);
  bottom.translate(0, 0.006, 0);

  crateGeometryCache = {
    walls,
    bottom,
    cover: new THREE.PlaneGeometry(cover, cover),
  };
  return crateGeometryCache;
}

const CRATE_CORE_Z = [0.075, 0.03, -0.015, -0.06];
// Front-to-back staircase: each sleeve behind the front one is ~10% narrower
// and its top edge sits higher, so all four tops stay visible in steps.
const CRATE_CORE_COVER = [0.72, 0.648, 0.5832, 0.52488];
const CRATE_CORE_TOP = [0.755, 0.783, 0.811, 0.839];
const CRATE_CONTENT_Y = -0.4;
const CRATE_CONTENT_Z = -0.04;

function crateCoreRecords(sequence) {
  // Bottom-most sleeve first: it is both the front cover in the crate and
  // the first record extracted when the crate opens.
  return sequence.records.slice(-4).reverse();
}

function crateSlotPose(slotIndex) {
  const cover = CRATE_CORE_COVER[slotIndex];
  return {
    position: new THREE.Vector3(
      0,
      CRATE_CORE_TOP[slotIndex] - cover / 2,
      CRATE_CORE_Z[slotIndex],
    ),
    quaternion: new THREE.Quaternion(),
    scale: cover / COVER_SIZE,
  };
}

function resetRecordForCrate(record) {
  record.storyOn = false;
  record.shadowMix = 0;
  if (record.shadowMaterial) record.shadowMaterial.opacity = 0;
  if (record.shadowMesh) record.shadowMesh.visible = false;
  record.storyMix = 0;
  record.storyMaterial.opacity = 0;
  record.storyMesh.visible = false;
  setCrateVeilMix(record, 0, 0);
  record.glowMix = 0;
  record.glow.visible = false;
  record.glowMaterial.opacity = 0;
  record.dim = 0;
  for (const material of record.materials) {
    material.color.setScalar(1);
    if (material.transparent || material.opacity !== 1) {
      material.transparent = false;
      material.opacity = 1;
      material.needsUpdate = true;
    }
  }
}

function attachSequenceToCrate(sequence, crate) {
  if (!crate) return;
  const core = crateCoreRecords(sequence);
  const coreSet = new Set(core);

  for (const record of sequence.records) {
    resetRecordForCrate(record);
    if (!coreSet.has(record)) {
      record.group.visible = false;
      setCrateOverlayMix(record, 0);
    }
  }

  core.forEach((record, slotIndex) => {
    const pose = crateSlotPose(slotIndex);
    crate.content.add(record.group);
    record.group.position.copy(pose.position);
    record.group.quaternion.copy(pose.quaternion);
    record.group.scale.setScalar(pose.scale);
    record.group.visible = true;
    setCrateOverlayMix(record, 1);
  });
}

function createCrateObject(sequence) {
  const geometries = getCrateGeometries();
  const group = new THREE.Group();
  group.name = `crate-${sequence.id}`;
  group.rotation.order = "YXZ";
  group.visible = false;

  const content = new THREE.Group();
  content.position.set(0, CRATE_CONTENT_Y, CRATE_CONTENT_Z);
  group.add(content);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe8f1f8,
    transparent: true,
    opacity: 0.38,
    roughness: 0.28,
    metalness: 0,
    clearcoat: 0.72,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.9,
    emissive: 0x9db2c4,
    emissiveIntensity: 0.12,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const walls = new THREE.Mesh(geometries.walls, glassMaterial);
  walls.renderOrder = 3;
  const bottom = new THREE.Mesh(geometries.bottom, glassMaterial);
  bottom.renderOrder = 3;
  // The glass shell is its own group so the home screen can subtly narrow
  // its x axis to hit the reference crate width without moving the sleeves.
  const shell = new THREE.Group();
  shell.name = `crate-${sequence.id}-shell`;
  shell.add(walls, bottom);
  content.add(shell);

  // Contact shadow on the surface under the crate (home screen only).
  const shadowMaterial = new THREE.MeshBasicMaterial({
    map: crateProjectionTexture || getCrateContactShadowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(CRATE_SHADOW.width, CRATE_SHADOW.height),
    shadowMaterial,
  );
  shadowMesh.position.set(0, CRATE_SHADOW.y, CRATE_SHADOW.z);
  shadowMesh.renderOrder = 0.5;
  shadowMesh.visible = false;
  group.add(shadowMesh);

  return {
    id: sequence.id,
    group,
    content,
    shell,
    shadowMesh,
    shadowMaterial,
    materials: [{ material: glassMaterial, baseOpacity: 0.38 }],
    glassMaterial,
  };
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

let roundedCoverAlphaTexture = null;

// Shared rounded-corner alpha mask (white inside, transparent corners) for
// the crate tint planes so they follow the rounded cover silhouette.
function getRoundedCoverAlphaTexture() {
  if (roundedCoverAlphaTexture) return roundedCoverAlphaTexture;
  const size = 256;
  const radius = COVER_CORNER_RADIUS_UV * size;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.arcTo(size, 0, size, radius, radius);
  ctx.lineTo(size, size - radius);
  ctx.arcTo(size, size, size - radius, size, radius);
  ctx.lineTo(radius, size);
  ctx.arcTo(0, size, 0, size - radius, radius);
  ctx.lineTo(0, radius);
  ctx.arcTo(0, 0, radius, 0, radius);
  ctx.closePath();
  ctx.fill();
  roundedCoverAlphaTexture = new THREE.CanvasTexture(c);
  return roundedCoverAlphaTexture;
}

function makeSquareCover(image) {
  const c = document.createElement("canvas");
  c.width = TEXTURE_SIZE;
  c.height = TEXTURE_SIZE;
  const ctx = c.getContext("2d");
  const radius = COVER_CORNER_RADIUS_UV * TEXTURE_SIZE;

  // Clip to a rounded square so the transparent corners cut the cover
  // (coverMaterial uses alphaTest). Radius = 2 px at the 230 px home cover.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(TEXTURE_SIZE - radius, 0);
  ctx.arcTo(TEXTURE_SIZE, 0, TEXTURE_SIZE, radius, radius);
  ctx.lineTo(TEXTURE_SIZE, TEXTURE_SIZE - radius);
  ctx.arcTo(TEXTURE_SIZE, TEXTURE_SIZE, TEXTURE_SIZE - radius, TEXTURE_SIZE, radius);
  ctx.lineTo(radius, TEXTURE_SIZE);
  ctx.arcTo(0, TEXTURE_SIZE, 0, TEXTURE_SIZE - radius, radius);
  ctx.lineTo(0, radius);
  ctx.arcTo(0, 0, radius, 0, radius);
  ctx.closePath();
  ctx.clip();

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
  ctx.restore();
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

/* ── focus & atmosphere ─────────────────────────────────────── */

// The old fixed crate-mask PNG is replaced by a scrim we draw ourselves:
// the extracted background colour fading from 100% at the top and bottom of
// the screen to 0% through the middle (and back), so the record column melts
// into the palette colour at both ends.
function paintCrateMask(rgb) {
  if (!crateMaskCanvas || !crateMaskCtx) return;
  const referenceHeight = 874;
  const pixelWidth = 6;
  const pixelHeight = referenceHeight * 2;
  if (
    crateMaskCanvas.width !== pixelWidth ||
    crateMaskCanvas.height !== pixelHeight
  ) {
    crateMaskCanvas.width = pixelWidth;
    crateMaskCanvas.height = pixelHeight;
  }
  const ctx = crateMaskCtx;
  ctx.clearRect(0, 0, pixelWidth, pixelHeight);
  const gradient = ctx.createLinearGradient(0, 0, 0, pixelHeight);
  // Match the 10% black veil laid over the atmosphere background.
  const shade = rgb.map((value) => Math.round(value * 0.9));
  const color = `${shade[0]}, ${shade[1]}, ${shade[2]}`;
  const stops = [
    [0, 1],
    [152 / referenceHeight, 1],
    [160 / referenceHeight, 0.969],
    [200 / referenceHeight, 0.714],
    [240 / referenceHeight, 0.459],
    [280 / referenceHeight, 0.208],
    [315 / referenceHeight, 0],
    [585 / referenceHeight, 0],
    [600 / referenceHeight, 0.043],
    [650 / referenceHeight, 0.239],
    [700 / referenceHeight, 0.435],
    [750 / referenceHeight, 0.627],
    [800 / referenceHeight, 0.824],
    [846 / referenceHeight, 1],
    [1, 1],
  ];
  for (const [offset, alpha] of stops) {
    gradient.addColorStop(offset, `rgba(${color}, ${alpha})`);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, pixelWidth, pixelHeight);
}

const themeEaseSoft = (() => {
  // cubic-bezier(0.4, 0, 0.2, 1) — same curve as CSS var(--ease-soft).
  const x1 = 0.4;
  const y1 = 0;
  const x2 = 0.2;
  const y2 = 1;
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    let t = x;
    for (let i = 0; i < 6; i += 1) {
      const dx = sampleX(t) - x;
      if (Math.abs(dx) < 1e-5) break;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= dx / d;
    }
    return sampleY(clamp(t, 0, 1));
  };
})();

const THEME_COLOR_TWEEN_MS = 600;
let displayedBgRgb = null;
let bgTween = null;
let bgTweenRaf = 0;

function setBackgroundRgb(rgb) {
  displayedBgRgb = [rgb[0], rgb[1], rgb[2]];
  const root = document.documentElement;
  root.style.setProperty("--bg", cssRgb(rgb));
  root.style.setProperty("--bg-rgb", `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`);
  paintCrateMask(rgb);
}

function stepBgTween(now) {
  if (!bgTween) return;
  const raw = clamp((now - bgTween.start) / bgTween.duration, 0, 1);
  const t = themeEaseSoft(raw);
  if (raw >= 1) {
    const target = bgTween.to;
    bgTween = null;
    setBackgroundRgb(target);
    return;
  }
  const from = bgTween.from;
  const to = bgTween.to;
  setBackgroundRgb([
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ]);
  bgTweenRaf = requestAnimationFrame(stepBgTween);
}

function transitionBackgroundRgb(target) {
  if (!displayedBgRgb) {
    setBackgroundRgb(target);
    return;
  }
  if (
    displayedBgRgb[0] === target[0] &&
    displayedBgRgb[1] === target[1] &&
    displayedBgRgb[2] === target[2] &&
    !bgTween
  ) {
    return;
  }
  cancelAnimationFrame(bgTweenRaf);
  bgTween = {
    from: displayedBgRgb.slice(),
    to: [target[0], target[1], target[2]],
    start: performance.now(),
    duration: THEME_COLOR_TWEEN_MS,
  };
  bgTweenRaf = requestAnimationFrame(stepBgTween);
}

function applyTheme(record, immediate = false) {
  if (!record) return;

  const root = document.documentElement;
  const backgroundRgb = record.palette.accent;
  // Background colour, the top/bottom scrim gradients and the shade/vignette
  // layers all glide to the new palette colour together over 0.6s; the orbs
  // follow via CSS over 0.6s. When `immediate` is true (entering the detail
  // view from home) the colour is applied at once so the detail background is
  // already the selected crate's palette the moment it is revealed.
  if (immediate) {
    cancelAnimationFrame(bgTweenRaf);
    bgTween = null;
    setBackgroundRgb(backgroundRgb);
  } else {
    transitionBackgroundRgb(backgroundRgb);
  }
  root.style.setProperty("--accent", record.palette.accentCss);

  orbEls[0].style.backgroundColor = record.palette.accentCss;
  orbEls[1].style.backgroundColor = record.palette.primaryCss;
  orbEls[2].style.backgroundColor = record.palette.secondaryCss;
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
      targetScale = SELECTED_SCALE;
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

    const shadowTarget = selected && record.storyOn ? 1 : 0;
    record.shadowMix = damp(record.shadowMix, shadowTarget, 7.2, dt);
    record.shadowMaterial.opacity = 0.5 * record.shadowMix;
    record.shadowMesh.visible = record.shadowMix > 0.002;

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
