# COVERFLOW · 动效交接文档

面向接手的前端同学。本文按「结构 → 交互判定 → 各状态动效 → 唱片箱转场 → 背景与取色 → 参数索引」整理当前本地版本（`v=20261218-69`）的全部动效实现与数值，方便直接定位代码、复现和二次调整。

---

## 1. 工程与坐标系

| 项目 | 值 / 说明 |
| --- | --- |
| 舞台尺寸 | `402 × 874`，`.app` 固定，`overflow: hidden` |
| 技术栈 | 原生 HTML / CSS / JS + Three.js r169（`vendor/three.module.js`，无构建流程、无外部依赖） |
| 渲染器 | `WebGLRenderer({ alpha: true, antialias: true })`，清屏透明，`ACESFilmicToneMapping`，曝光 `1.04`，DPR 上限 2 |
| 主循环 | `requestAnimationFrame(render)`，`dt = Math.min((now - last) / 1000, 0.05)`；`state.boxTransition` 存在时走 `updateBoxTransition`，否则走 `updateShelf` |
| 层级 | `.atmosphere`（z 0，背景）→ `#stage`（z 1，3D 画布）→ `#crateMask`（z 2，吸色渐变蒙层）→ `.ui` / 相机面板等（z 3+） |

### 场景/相机常量（`app.js` 顶部）

```js
COVER_SIZE = 1.96;            // 封面边长（世界单位）
COVER_DEPTH = 0.03;           // 唱片厚度
SHELF_PITCH = 0.8;            // 序列中相邻唱片 Y 间距（可被相机面板「间距」实时改写）
NEIGHBOR_PULL = 0.35;         // 选中一张时，上下相邻唱片向中间聚拢的量
CAMERA_FOV = 35;
CAMERA_POSITION = (0.75, 0, 10.6);
CAMERA_DEFAULT_ROTATION = { x: 1, y: 4, z: 0 };  // 度，YXZ 顺序
CAMERA_FOCUS_DISTANCE = 8.2;  // 选中唱片放在相机前方 8.2 处
REST_YAW = 0.085;             // 序列中唱片静止偏航
DEFAULT_TILT_UPPER = 85;      // 屏幕上半部分静止 X 倾角（度）
DEFAULT_TILT_LOWER = 95;      // 屏幕下半部分静止 X 倾角（度）
DRAG_PX_PER_RECORD = 238;     // 拖动翻阅：每张唱片对应 238px
```

换算关系：在 402×874 下，相机焦平面处 `pxPerUnit = 874 / (2 × 8.2 × tan(17.5°)) ≈ 169.0`，即 1 个世界单位 ≈ 169 屏幕 px；一张 `COVER_SIZE = 1.96` 的封面在焦平面约 331.3px 宽。**抽出的选中唱片按 322 × 322 px 显示**：`STORY_REFERENCE_CARD = 322`（文字/阴影/试听按钮热区的设计参考尺寸），`SELECTED_SCALE = 322 / (1.96 × 169.02) ≈ 0.9720`。

---

## 2. 数据结构与状态机

- 四组唱片：`ALBUMS`（中箱 16 张）、`BOX1_ALBUMS`（第一箱 10 张）、`BOX3_ALBUMS`（第三箱 11 张）、`BOX4_ALBUMS`（第四箱 7 张，My Little Airport），共 44 张，加载顺序 `ALL_ALBUMS = [...ALBUMS, ...BOX1_ALBUMS, ...BOX3_ALBUMS, ...BOX4_ALBUMS]`。
- `sequences[0..3]`：`0 = 第一箱（最左）`、`1 = 中箱（初始展开）`、`2 = 第三箱`、`3 = 第四箱（最右）`。箱体在屏幕线性轨道上的顺序与 `sequences` 下标一致。每条序列数组的**最后 4 张**就是该箱收起时露出的 4 张；`crateCoreRecords(seq)` 取 `seq.records.slice(-4).reverse()`，所以 **槽 0 = 序列最底部（最后一张）**，依次向内。
- `state` 关键字段：
  - `selected`：当前抽出的唱片索引（`-1` 表示浏览态）
  - `paging`：正在做翻页/转场等需要锁输入的动画（含 `pagingPhase: "box" | "retract" | "extract"`、`pageMotion`）
  - `boxActive`：当前中间序列的序列号
  - `boxTransition` / `updateBoxTransition`：转场状态与更新函数
  - `extraReveal` / `crateReveal`：转场解锁后仍在后台进行的淡入动画
- 所有连续动效的基础缓动函数：

```js
clamp(v, min, max)
damp(current, target, lambda, dt) = current + (target - current) * (1 - Math.exp(-lambda * dt))
easeInOutCubic(t) = t < 0.5 ? 4t³ : 1 - (-2t + 2)³ / 2
smoothStep(edge0, edge1, v) = t²(3 - 2t)  // t 为归一化值
lerpNumber(a, b, t)
```

---

## 3. 输入与手势判定

所有交互绑在 `#stage`（canvas）上（点击两侧箱等也在 canvas 的 pointer 事件里处理）。

### 3.1 指针（鼠标 / 触摸）

- `pointerdown`：若 `!state.ready`、`state.boxTransition` 为真、或已有活动指针则忽略；只响应鼠标左键。`setPointerCapture`。
- 拖动阈值：位移 `> 10px` 记为 `isDragging`。`gestureSelected = state.selected >= 0` 在按下瞬间记录。
- `pointerup`：
  - **选中态（gestureSelected）**：
    - 水平：`|dx| ≥ 34px` 且 `|dx| > |dy| × 1.15` → `startBoxSwipe(dx < 0 ? 1 : -1)`（切箱）
    - 竖直：`|dy| ≥ 34px` 且 `|dy| > |dx| × 1.15` → `stepSelection(dy < 0 ? 1 : -1)`（逐张切换选中，一次手势只换一张）
    - 轻触：`Math.hypot(dx, dy) ≤ 10` → `onTap(x, y)`
    - 选中态下拖动过程本身不实时滚动列表（手指移动不改变列表位置）。
  - **浏览态**：
    - 拖动过（`isDragging`）：若水平主导且 `|dx| ≥ 34px` → 还原 `scrollTarget` 并切箱；否则按速度惯性吸附：`snap(idle > 90 ? 0 : dragVelocity)`。
    - 拖动时实时更新：`scrollTarget = startScroll - deltaY / 238`，限制在当前序列 `[0, records.length - 1]`。
    - 惯性吸附 `snap(v)`：`momentum = -v / 238 × 145`（px/ms → 张），`projected = scrollTarget + clamp(momentum, -1.35, 1.35)`，`scrollTarget = round(projected)`（夹在边界内）。
    - 轻触 `Math.hypot(dx, dy) ≤ 10` → `onTap`。

### 3.2 滚轮 / 触控板

- **横向主导**（`|deltaX| > 1.5` 且 `> |deltaY| × 1.15`）：累积 `wheelBoxAccum`，220ms 无新事件则清零；累计 `≥ 24px` 且距上次切箱 `> 500ms` 时触发 `startBoxSwipe(wheelBoxAccum > 0 ? 1 : -1)`（右滑/左滑各 1 次）。
- **纵向**：
  - 选中态：`|deltaY| > 2` 且距上次切换 `> 240ms` → `stepSelection(deltaY > 0 ? 1 : -1)`。
  - 浏览态：`scrollTarget += deltaY / 238`；停止 150ms 后 `scrollTarget = round(scrollTarget)` 吸附到整数。

### 3.3 点击（`onTap`）优先级

1. **两侧唱片箱热区**：按下位置在 canvas 内，且
   - `y ∈ [height × 0.40, height × 0.68]`
   - 左侧：`x ≤ width × (44 / 402)` 且 `boxActive - 1 ≥ 0` → `startBoxSwipe(-1)`
   - 右侧：`x ≥ width - width × (44 / 402)` 且 `boxActive + 1 < sequences.length` → `startBoxSwipe(1)`
   - 未选中/选中态都生效；热区在当前视口宽度比例下缩放。
2. **选中态轻触**：整屏相当于「收起」按钮；唯一例外是点到封面上圆形试听按钮的热区（`isStoryButtonTap`，只消费点击、不关闭选中、不触发音频）；其他任何位置 `clearSelected()`。
3. **浏览态轻触**：先精确射线拾取（`pickRecord`），未命中再按行兜底（`pickNearestRow`）；命中唱片则 `setSelected(index)`。

---

## 4. 浏览态（未选中）动效

每帧 `updateShelf`，以 `state.scroll` 为基准：

- **滚动平滑**：`scroll += (scrollTarget - scroll) × (1 - e^(-dt × 8.6))`；到位阈值 `0.00035` 直接吸附；`scrollVelocity` 以 `λ = 4.2` 阻尼（用于拖动倾斜）。
- **布局**（`distance = i - state.scroll`）：
  - `targetX = 0`
  - `targetY = shelfCenterY - distance × shelfPitch`（`shelfCenterY` 通过 `recenterShelfForCamera` 保证焦点行在相机视野竖向中线）
  - `targetZ = -min(|distance|, 4) × 0.024`
  - `targetScale = 1 - min(|distance|, 3) × 0.012`
  - 无选中且未开启 reduced-motion 时，额外悬浮呼吸：`targetY += sin(time × 0.55 + i × 1.37) × 0.0045`
- **动态倾斜**：按唱片当前投影屏幕 Y 判断：屏幕上半个 `85°`，下半 `95°`，用 `damp(tiltCurrent, wantedTilt, 7, dt)` 平滑过中线；再加拖动倾斜 `dragTilt = clamp(-scrollVelocity × 0.011, -0.075, 0.075)`。
- **位姿跟随**：位置 / 缩放 `damp(…, λ = 8.8)`；四元数 `slerp(…, 1 - e^(-dt × 8.8))`；目标四元数 `Euler(tiltCurrent + dragTilt, REST_YAW, 0, "YXZ")`。
- **背景/文字**：无选中时下方 `.now` 与 `.rail` 已被 CSS 隐藏，不影响画面。

---

## 5. 选中 / 抽出态动效

### 5.1 单击唱片抽出（`setSelected`）

- `setSelected(index)`：设置 `state.selected = index`、`state.scrollTarget = index`、`record.storyOn = true`、`app.classList.add("is-selected")`，`setFocus(index, records, true)` 立即应用主题。
- 选中唱片的目标位姿（每帧重新取，跟随相机）：
  - 位置 = `camera.position + camera.forward × CAMERA_FOCUS_DISTANCE (8.2)`（始终在镜头中心射线上）
  - 朝向：`dummy.lookAt(camera.position)`，up = `(0,1,0)`（正对镜头）
  - 缩放 `SELECTED_SCALE ≈ 0.9720`（屏幕上 322 × 322 px）
- 选中唱片本身：位置 / 缩放 `damp(…, λ = 6.4)`；四元数 `slerp(…, 1 - e^(-dt × 6.4))`（挤压感很轻的阻尼跟随）。
- 其他唱片：
  - 位置向选中的方向聚拢：`pull = NEIGHBOR_PULL × min(1, dim × 1.35)`，`i < selected` 向下（`targetY -= pull`），`i > selected` 向上（`targetY -= -pull`）
  - 颜色压暗：`shade = 1 - dim × 0.5`（最终变暗到 0.5 亮度倍率）；`dim` 阻尼 `λ = 6.4`（翻页时 `14`），`dimTarget = 1`（有选中且非自身）
  - 位置/旋转/缩放阻尼 `λ = 8.8`。

### 5.2 封面介绍层（story plane）

- 挂在每张唱片正面 `z = sleeveThickness / 2 + 0.008` 的透明 `MeshBasicMaterial`，贴图 768×768 画布：描述最多 3 行 14/24px 字重 200 白 95%；署名行 12px 字重 200 白 70%（超出省略）；试听按钮圆形 46px，背景 `rgba(255,255,255,0.7)`，图标 `#3E4147`。
- 显隐：`storyOn` 开/关 → `storyMix = damp(storyMix, storyTarget, 7.2, dt)`，`material.opacity = storyMix`，`visible = storyMix > 0.002`。**与位移同时开始淡入/淡出，无等待**。
- 试听按钮目前是占位（没有音源）。

### 5.3 选中唱片阴影

- 规格（Figma）：Drop shadow `X 0 / Y 0`、`Blur 48.2`、`Spread 0`、`#000000 / 50%`。
- 实现：每张唱片挂一个阴影面片（在唱片背后 `z = -sleeveThickness/2 - 0.035`），贴图为 512×512 画布——用二维可分离高斯公式 (`erf`) 计算方形封面模糊后的覆盖率；`sigma = (48.2 / 2) / (322 / 1.96) ≈ 0.1467` 世界单位（组缩放 0.972 后屏幕上的 σ 仍为 24.1px，即 48.2px 模糊）；贴图透明度 0.5。
- 驱动：`shadowTarget = selected && record.storyOn ? 1 : 0`；`shadowMix = damp(shadowMix, shadowTarget, 7.2, dt)`；`shadowMaterial.opacity = 0.5 × shadowMix`，`visible = shadowMix > 0.002`。
- 进入唱片箱时清零（`resetRecordForCrate`、`finalizeBoxTransition`），切箱收起阶段阴影随 `storyFade` 淡出。

### 5.4 收起选中（点空白 / 返回 / 再点唱片 / Esc）

- `clearSelected()`：`state.selected = -1`、`record.storyOn = false`、移除 `is-selected`；选中唱片按 `updateShelf` 的阻尼（λ 6.4 / 8.8）回到序列行并恢复静止倾角；story 与阴影随 `storyMix` / `shadowMix` 阻尼淡出。

### 5.5 选中态上下滑动切换（`stepSelection(direction)`）

总时长 **750ms**，期间 `state.paging = true` 锁输入（`PAGE_RETRACT_MS = 500`、`PAGE_OVERLAP_AT = 250`、`PAGE_EXTRACT_MS = 500`）：

1. **0 – 500ms（retract）**：旧选中唱片从相机前选中位执行 `easeInOutCubic` 动画，回到它在序列中的目标行：
   - 倾斜取 `oldTilt = fromIndex < next ? tiltUpper(85°) : tiltLower(95°)`
   - `finalDistance = fromIndex - next`
   - 位置 `(0, shelfCenterY - finalDistance × shelfPitch - (fromIndex < next ? NEIGHBOR_PULL : -NEIGHBOR_PULL), -min(|finalDistance|, 4) × 0.024)`
   - 缩放 `1 - min(|finalDistance|, 3) × 0.012`
   - 四元数 → `Euler(oldTilt, REST_YAW, 0, "YXZ")`；`storyOn = false`（文字/阴影开始淡出）
2. **250ms 时（重叠）**：`setSelected(next)` 并安排新唱片 extract；`pagingPhase = "extract"`
3. **250 – 750ms（extract）**：新选中唱片从当前序列位置 `easeInOutCubic` 到 `selectedTargetPose()`（相机前 8.2、正对镜头、`scale = SELECTED_SCALE ≈ 0.9720`）
4. 750ms 时 `paging = false`、`pageMotion = null`。
5. 边界：首/尾已到头时 `next === fromIndex`，直接 `return false` 不播放。

（`pageMotion.old` / `.next` 在每帧 `updateShelf` 里按进度覆盖位姿；其余唱片仍按常规阻尼跟随。）

---

## 6. 唱片箱（3D）系统

### 6.1 箱体造型与槽位

```js
const CRATE_3D = { width: 0.78, height: 0.32, depth: 0.78, wall: 0.0055, radius: 0.065, cover: 0.72 };
const CRATE_CORE_Z     = [0.075, 0.03, -0.015, -0.06];
const CRATE_CORE_COVER = [0.72, 0.648, 0.5832, 0.52488];  // 前 → 后，每张窄约 10%
const CRATE_CORE_TOP   = [0.755, 0.783, 0.811, 0.839];   // 顶边每张抬高 0.028
const CRATE_CONTENT_Y = -0.4;
const CRATE_CONTENT_Z = -0.04;
```

- 箱体是 Three.js 真实 3D 玻璃盒：圆角方形槽体（外轮廓 0.78×0.78，壁厚 0.0055，圆角 0.065，高 0.32）由 `ExtrudeGeometry` 的「外轮廓 − 内孔」墙体 + 底板组成；`content` 组整体偏移 `(0, -0.4, -0.04)` 以对齐内部唱片。
- 玻璃材质：`MeshPhysicalMaterial({ color: 0xe8f1f8, transparent: true, opacity: 0.38, roughness: 0.28, metalness: 0, clearcoat: 0.72, clearcoatRoughness: 0.22, envMapIntensity: 0.9, emissive: 0x9db2c4, emissiveIntensity: 0.12, side: DoubleSide, depthWrite: false })`；`baseOpacity = 0.38`。渲染 `renderOrder = 3`。
- 每箱只放该序列的底部 4 张真实唱片 group（同一批对象，切箱时在箱体与 `shelfGroup` 之间 attach/detach，不复制）。槽位：
  - 位置 `(0, CRATE_CORE_TOP[i] − CRATE_CORE_COVER[i] / 2, CRATE_CORE_Z[i])`
  - 缩放 `CRATE_CORE_COVER[i] / 1.96`（约 `0.3673 / 0.3306 / 0.2976 / 0.2678`）
  - 四元数 `identity`
  - 阶梯：`slot 0`（最前、最大、最低，对应序列最底部那张）→ `slot 3`（最后、最窄、最高）。
- 封面双层蒙层（只在箱内显示）：每张唱片正面贴两层平面——底层 `#000` 60%，上层 `#F2F4F7` 40%（`baseOpacity 0.6 / 0.4`），随箱体淡入淡出同步：`opacity = baseOpacity × amount`；`amount` 与玻璃箱体的透明度系数共用同一个 0..1 进度。两层都用圆角 alphaMap（`getRoundedCoverAlphaTexture`，白形/透明角）配合普通透明混合（**不设 alphaTest**；若设 alphaTest 0.5，混合后的 alpha 在淡入过程中 <0.5 会被整体丢弃，导致蒙层在进度约 0.83 时才突然出现、且 `#F2F4F7` 40% 白层永远画不出来）以贴合封面圆角并支持 0..1 连续透明度。
- **首页侧箱白色蒙层**：每张唱片额外带一层 `crateVeilMesh`（`#F2F4F7` + 同一圆角 alphaMap，`z = sleeveThickness/2 + 0.0055`，`renderOrder 1.4`，仅首页期间使用）；`setCrateVeilMix(record, amount, slotIndex)` 按槽位设 alpha 系数 `HOME_SIDE_VEIL = [0.4, 0.3, 0.4, 0.6]`（从前到后 slot 0→3；当前最前面那张调成 40% 预览效果），`opacity = amount × 系数`。`resetRecordForCrate` 会把它清零隐藏。
- **封面圆角**：`makeSquareCover` 以圆角矩形裁剪封面纹理，圆角半径 `COVER_CORNER_RADIUS_UV = 2 / 230`（即首页 230px 封面上圆角 2px；纹理分辨率下 768 × 2/230 ≈ 6.68px），透明角配合 `coverMaterial.alphaTest = 0.5` 裁掉；其余仍是同一张纹理。
- **接触阴影（投影.png）**：直接使用 `投影.png`（355×53，图片底部为最暗边）作为首页箱底阴影纹理——`init` 中与唱片并行 `loadImage(encodeURI("投影.png"))` 生成 `crateProjectionTexture`（加载失败时退回程序化渐变带 `getCrateContactShadowTexture()`）。每个 `crate.group` 挂一个 `shadowMesh`：`PlaneGeometry(1.1845, 0.1768)`、局部位置 `(0, -0.2936, -0.25)`（侧箱 `y = -0.328`），`renderOrder 0.5`、黑色 `map`（alpha）`transparent`、`depthWrite: false`、`toneMapped/fog: false`。在中间箱首页姿态（`S = 1.875`、`Y = 293`）下，`z = -0.25` 处的投影比例约 299.7 px/局部单位，因此该平面在屏幕上正好是 **355 × 53 CSS px**，底边与箱体底边在屏幕 y ≈ 415.3px 处平齐；平面在箱体后方（z 方向位于封面之后、深度测试被不透明封面挡住），可见部分为箱底左右两侧与圆角处的柔和阴影。`setCrateContactShadow(crate, amount, side)` 控制 opacity/visible 与 `y`，只在首页显示（进入时随 `crateFadeIn`/`progress` 淡入，退出随 `crateFadeOut` 淡出，`applyNormalCrates` 清零）。

### 6.2 屏幕槽位与静态布局

`getCrateGeometry()`（`pxPerUnit = height / (2 × 8.2 × tan(fov/2))`，402×874 时 ≈ 169）：

```js
const crateWidthPx = 0.78 * pxPerUnit;          // ≈ 131.8px
const peek = 18;                                 // 侧边箱在屏幕内露出的宽度
const leftX  = -crateWidthPx / 2 + peek;         // ≈ -47.9px（箱体中心，屏幕外）
const rightX = width + crateWidthPx / 2 - peek;  // ≈ 449.9px
const slotSpacing = width / 2 - leftX;           // ≈ 248.9px（等距槽位间距：中 ↔ 侧 ↔ 外侧）
const offLeftX  = leftX  - slotSpacing;          // ≈ -296.8px（offset = -2 的外侧槽位）
const offRightX = rightX + slotSpacing;          // ≈ 698.8px（offset = +2 的外侧槽位）
// |offset| ≥ 3 时继续沿同方向等距外推：x = (leftX 或 rightX) + sign(offset) × slotSpacing × (|offset| − 1)
const sideY = height * 0.5;                      // 437px，侧边箱的垂直基准
```

- `setCratePose(crate, { x, y, rx, ry, scale, opacity })` 把屏幕像素 `(x, y)` 转为 `crateStage` 局部坐标（`((x-centerX)/pxPerUnit, (centerY-y)/pxPerUnit, 0)`），`crateStage` 每帧同步到 `camera.position + forward × 8.2` 且四元数 = `camera.quaternion`（因此槽位相对镜头固定）。`opacity` 为 0..1 系数，`group.visible = opacity > 0.004`，玻璃 `opacity = 0.38 × opacity`。
- 常规布局 `applyNormalCrates(active)` 对每个箱体调用 `cratePoseForOffset(g, id - active)`（`offset = 箱体序号 − 当前序列号`）：
  - `offset = 0`：中间位 `centerX / centerY`、`ry 0°`、`scale 1`、`opacity 0`（该位置由展开的序列占据，箱壳隐藏）
  - `offset = -1` → `leftX`、`scale 0.96`、`ry +8°`、`opacity 1`（左侧露出的箱子）
  - `offset = +1` → `rightX`、`scale 0.96`、`ry -8°`、`opacity 1`（右侧露出的箱子）
  - `|offset| ≥ 2`（不相邻的隐藏箱）沿线性轨道等距外推：`x = (leftX 或 rightX) + sign(offset) × slotSpacing × (|offset| − 1)`，`scale 0.86 (CRATE_OFF_SCALE)`、对应 `ry`、`opacity 0`（不再放回中间或瞬移）。4 个箱体时，最外侧的隐藏箱停在 `|offset| = 2`（`offLeftX / offRightX`）或 `|offset| = 3`。
- 其他缩放常量：
  - `CRATE_SIDE_SCALE = 0.96`
  - `CRATE_OFF_SCALE = 0.86`
  - `CRATE_SEQUENCE_SCALE = (1.96 × 0.98) / 0.72 ≈ 2.668`（箱盖尺寸与完整序列封面匹配时的放大值，仅过渡中使用）

### 6.3 切箱触发与方向

- `startBoxSwipe(dir)`：`dir = +1` 表示把右侧的箱子滑到中间（当前序列向左让位）；`dir = -1` 表示把左侧的箱子滑到中间。线性不循环：`toSeq = fromSeq + dir` 越界直接返回 `false`。
- `fromSeq = boxActive`、`toSeq`。没有单独的「第三箱」变量：转场时**除 `fromSeq` 和 `toSeq` 之外的所有箱体**都按 `offset = id − fromSeq → id − toSeq` 统一平移一格（适用于任意箱数）。
- 若 `state.extraReveal` 或 `state.crateReveal` 仍在进行（上一次转场的后台淡入），先 `finishBackgroundReveals()` 立即补完再开始新转场。
- 转场期间 `state.paging = true`；`820ms` 后解除（见 6.4）。

### 6.4 切箱转场时间线（`updateBoxTransition`）

常量（`app.js` 的 `bindInteractions` 内）：

```js
BOX_COLLAPSE_MS    = 700;   // 收起位移 + 三箱平移
BOX_CORE_SPREAD_MS = 820;   // 目标箱 4 张展开
BOX_EXTRA_DELAY_MS = 50;    // 目标序列额外唱片延迟
BOX_EXTRA_FADE_MS  = 640;   // 额外唱片淡入
BOX_CRATE_FADE_OUT_MS = 300; // 目标箱玻璃 + 蒙层淡出
BOX_SIDE_REVEAL_MS = 1750;  // 旧序列箱体在侧边 ease-out 淡入
BOX_OPEN_MS        = max(820 + 50 + 640, 1750) = 1750;
BOX_COMPACT_SCALE  = 0.48;  // 额外唱片收向侧边时的目标缩放系数
CRATE_SPACING_LIFT = 0.7;   // 仅倒数第二张被选中时的间距让位提升量
```

时间轴（`t` 从转场开始，单位 ms；各项**同时开始**）：

| 时间 | 事件 |
| --- | --- |
| `t = 0` | 所有动作同时启动：① 目标箱玻璃淡出 + 目标 4 张脱离箱体（`detachIncomingCore`）并开始向中间展开；② 当前序列 4 张 + 额外唱片开始向侧边收起；③ 其余所有箱体（`id ≠ fromSeq, toSeq`）按 `cratePoseForOffset` 沿线性轨道平移一格；④ 当前序列箱壳从中间滑向侧边（`opacity 0` 不可见） |
| `0 – 300` | 目标箱玻璃 opacity 系数 `1 → 0`：`amount = 1 − smoothStep(0, 0.3s, elapsed)`；目标箱箱内 4 张的封面蒙层按同一 `amount` 淡出 |
| `0 – 700` | 当前序列收起（`raw = clamp(elapsed / 700, 0, 1)`，`progress = easeInOutCubic(raw)`）：<br>• 底部 4 张：位置 `lerp(fromPosition → sideSlotPose(i).position, progress)`；四元数 `slerp(fromQuaternion → target.quaternion, progress)`；缩放 `lerpNumber(fromScale → target.scale, progress)`（`target = sideSlotPose(i)`，即侧边箱最终阶梯槽位的精确世界位姿）；<br>• 不是底部且被选中的唱片（`rotatingItem`）：`restT = easeInOutCubic(clamp(raw / 0.5))` 先把 X 轴旋转回静止角 `Euler(tiltLower × 0.5 ≈ 47.5°, REST_YAW, 0, "YXZ")`，`landT = easeInOutCubic(clamp((raw − 0.5) / 0.5))` 再转入箱内槽位朝向（`q = fromQ.slerp(restQ, restT).slerp(targetQ, landT)`）；位置/缩放仍按 `progress`；<br>• 深度提前量（防穿模）：所有「最终排在被选中唱片前面」的唱片（`item.stackIndex < rotating.stackIndex`）沿镜头深度轴插值，深度进度 `zLead = clamp((progress − 0.3) / 0.45, 0, 1)`；<br>• 间距让位（仅当选中倒数第二张，即 `rotating.stackIndex === 1`）：被选中唱片及上方唱片（`stackIndex >= rotating.stackIndex`）沿镜头上方向抬升 `lift = 0.7 × sin(π × clamp((raw − 0.1) / 0.9, 0, 1))`，起点/终点为 0，最终槽位与间距不变；<br>• 超出 4 张的额外唱片：同样随收起移向 `sideBase + compactOffset(stackIndex)`，缩放 → `(0.72 × 0.96) / 1.96 ≈ 0.3527`，`quaternion` 转到 `centerPose.quaternion`（被选中的额外唱片则转回 `restQuaternion`）；**不提前淡出**：位移到最终进度的 20%（`easeInOutCubic(raw) = 0.2` → `raw ≈ 0.368`，约 258ms）时开始淡出，淡出时长 **300ms**、**ease-out**（三次：`fadeOut = (1 − fadeRaw)³`，`fadeRaw = clamp((elapsed − 258) / 300, 0, 1)`），约 558ms 淡到 0 并隐藏；<br>• 选中唱片文字层：`storyFade = 1 − clamp(elapsed / 350, 0, 1)`，`opacity = item.fromStory × storyFade`；阴影同样随 `storyFade` 淡出；<br>• 箱体平移：`progress` 同步：当前箱从中间→侧边槽位（`scale 2.668 → 0.96`、`ry 0 → ±8°`、透明度 0）；其余每个箱体（`id ≠ fromSeq, toSeq`）从 `cratePoseForOffset(g, id − fromSeq)` 插值到 `cratePoseForOffset(g, id − toSeq)`（`x / y / rx / ry / scale` 均按 `progress` 线性插值）；只要新旧 offset 中有一个满足 `|offset| ≤ 1` 就保持 `opacity 1`（侧边箱滑向外侧槽位、外侧槽位箱滑入成为新的侧边箱都可见），否则（全程 `|offset| ≥ 2`）`opacity 0` |
| `0 – 820` | 目标序列 4 张展开（`spreadRaw = clamp(elapsed / 820, 0, 1)`，`spreadProgress = easeInOutCubic(spreadRaw)`）：<br>• 每张：位置 / 四元数 / 缩放从「离开箱体时的世界位姿」插值到最终序列位（被选中/最底部的那张 → `centerPose`，即镜头前选中位、`scale SELECTED_SCALE ≈ 0.9720`（屏幕 322px）；其余 → `targetFinalPose`：`y = shelfCenterY − distance × shelfPitch − NEIGHBOR_PULL`，`z = −min(|distance|, 4) × 0.024`，`scale = 1 − min(|distance|, 3) × 0.012`，四元数 `Euler(tiltUpper=85°, REST_YAW, 0, "YXZ")`）；<br>• 选中唱片文字：`storyProgress = smoothStep(0.55, 1, spreadRaw)`，`opacity = storyProgress`；<br>• 非选中 4 张压暗：`dimProgress = smoothStep(0.25, 0.9, spreadRaw)`，`material.color = 1 − 0.5 × dimProgress`；<br>• 目标箱箱壳与箱内 4 张封面蒙层与 4 张唱片**一起**从侧边移向中间（位置、y、ry、缩放随 `spreadProgress`），同时按 300ms 曲线淡出（上面一行） |
| `870 – 1510` | 目标序列额外唱片淡入：`extraElapsed = elapsed − 820 − 50`；`extraRaw = clamp(extraElapsed / 640, 0, 1)`；`extraOpacity = smoothStep(0, 1, extraRaw)`；静态放在各自最终序列位，材质透明、颜色 0.5；`extraElapsed <= 0` 时隐藏。1510ms 全部完成 |
| `820` | **解锁点**：`settleMs = max(BOX_COLLAPSE_MS, BOX_CORE_SPREAD_MS) = 820ms` → `finalizeBoxTransition()`：切换 `records` / `clickableMeshes` 到新序列、`record.index` 重排、重建 rail、`boxActive = toSeq`、`paging = false`、`boxTransition = null`；未完成的后台淡入转交 `state.extraReveal`（额外唱片继续 870–1510ms 淡入）与 `state.crateReveal`（旧箱玻璃 + 蒙层继续淡入）。**此时开始即可上下滑动、点击占位按钮、再次切箱** |
| `700 – 2450` | 旧序列箱体在侧边淡入：`sideRevealRaw = clamp((elapsed − 700) / 1750, 0, 1)`，`sideReveal = 1 − (1 − sideRevealRaw)³`（cubic ease-out）；玻璃 `opacity = 0.38 × sideReveal`；箱内 4 张的位置/旋转/缩放从收起结束时的位姿 `lerp/slerp` 到 `crateSlotPose`（其实 700ms 时已基本一致），颜色从当前 shade 回到 1；封面蒙层在收起阶段已完成淡入（保持 1）。总视觉收尾 700 + 1750 = **2450ms** |
| `820 – 2450` | 后台继续：`state.crateReveal = { crateId: fromSeq, elapsedMs: elapsed − 700 (≈120), start, duration: 1750 }`，在 render 循环里按 `elapsedMs + (now − start)` 继续用同一条 cubic ease-out 更新该箱玻璃（`baseOpacity × amount`）；封面蒙层保持 1。`state.extraReveal` 同理按自身 `elapsedMs` 继续到 1510ms。若这期间再次触发切箱，`finishBackgroundReveals()` 会先把它们拉到终值再开始新转场 |

**关键点提醒**
- 收起位移与箱体平移共用 700ms 的 `easeInOutCubic`；目标序列展开用 820ms 的 `easeInOutCubic`；二者同时从 0 开始。
- 所有箱体永远按等距槽位排列（中心 ↔ 侧边 ↔ 外侧 ↔ 更外侧，步距 `slotSpacing`），以 `offset = id − active` 定位；隐藏箱停在各自的外侧槽位而不是回中心。4 个箱体时只有 `|offset| ≤ 1` 的箱体可见（最多一个左侧箱 + 一个右侧箱）。
- 胶囊样式：各箱的玻璃淡出/淡入同时驱动其 4 张唱片的封面蒙层（见下）。
- **侧箱封面蒙层在切箱过程中淡入**（不再等到落位后才突然淡入）：
  - 当前序列（`fromData` 前 4 张）在收起阶段 `0 – 700ms` 就按 `progress`（`easeInOutCubic`）把蒙层从 0 淡入到 100%，位移到位时蒙层已完整；`700 – 2450ms` 的侧箱玻璃淡入与后台 `crateReveal` 阶段蒙层保持 1，不再在位移到位之后继续变化。
  - 其余箱体（`id ≠ fromSeq, toSeq`）在收起阶段按 `oldOffset / newOffset` 是否处于可见侧位（`|offset| ≤ 1`）处理：`fromMix = |oldOffset| ≤ 1 ? 1 : 0`、`toMix = |newOffset| ≤ 1 ? 1 : 0`；`toMix > fromMix`（从外侧滑入侧位）时 `mix = smoothStep(0.55, 1, raw)`（等它真正进入屏幕边缘后再在滑入侧位的最后一段 0→1 淡入）；`fromMix > toMix`（从侧位滑向外侧）时 `mix = 1 − smoothStep(0, 0.45, raw)`；其余保持 `fromMix`。写入该箱 4 张封面的 `setCrateOverlayMix`；open 阶段把外侧隐藏箱置 0、新侧箱保持 1。
  - 详情页中所有箱的白色首页蒙层（veil）清零（`applyNormalCrates`、切箱循环、`exitHome` 结算处都会 `setCrateVeilMix(record, 0, slotIndex)`）。
- `finalizeBoxTransition(transition, pendingExtraRecords)`：对仍在淡入的额外唱片保留透明材质并直接吸附到最终位置/朝向/缩放，交由 `extraReveal` 完成后半段淡入；其他 active 唱片重置 `transparent=false, opacity=1` 并设置 `dim / tiltCurrent / color`；清空全部 `shadowMix`；最后 `applyNormalCrates(toSeq)` + `setSelected(selectedIndex)`（默认抽出新序列最底部一张）。

---

## 7. 背景、吸色与蒙层

### 7.1 AndroidX Palette 取色（移植自 bigfat-will/palette）

`extractPalette(coverCanvas)` 在图片加载完成时对 768×768 封面 canvas 做一次计算：

1. **预处理**：按面积缩放至 ≤ `112 × 112 = 12544`（`width = ceil(srcW × ratio)`，`ratio = sqrt(12544 / area)`）；**最近邻采样** `sx = min(srcW−1, floor((x + 0.5) × srcW / dstW))`。
2. **量化**：RGB 各取高 5 bit（`>> 3`）打包为 15-bit 颜色 `r5<<10 | g5<<5 | b5`，统计直方图。
3. **默认 Filter**：剔除 `L ≤ 0.05`（近黑）、`L ≥ 0.95`（近白）、`10 ≤ H ≤ 37` 且 `S ≤ 0.82`（近红线）的颜色；HSL 转换公式同 AndroidX `ColorUtils.RGBToHSL`（H 用角度 0–360，S/L 0–1）。
4. **中位切分（VBox）**：不同色数 `> 32` 时，按 VBox 体积（(maxR−minR+1)×(maxG−minG+1)×(maxB−minB+1)）用最大堆反复切分（`splitBox` 在最长颜色轴上按非显著字节重排后排序，以 `population/2` 找切点），直到 32 个盒子；每个盒子取 5-bit 均值再左移 3 位（`<<3`，不是位复制）还原 8-bit 作为 swatch 颜色；再过滤一次被 Filter 拒绝的均值色。
5. **六个 Target 评分选色**（全部 `exclusive = true`，按顺序选色，选中即标记颜色已用）：
   - `LIGHT_VIBRANT`、`VIBRANT`、`DARK_VIBRANT`、`LIGHT_MUTED`、`MUTED`、`DARK_MUTED`
   - 阈值均为 HSL 的 S / L 区间：Vibrant 系 `S∈[0.35, 1]`、Target `S=1`；Muted 系 `S∈[0, 0.4]`、Target `S=0.3`；亮度：Light `L∈[0.55, 1]` target 0.74，Normal `L∈[0.3, 0.7]` target 0.5，Dark `L∈[0, 0.45]` target 0.26。
   - 权重 `[饱和度 0.24, 亮度 0.52, 占比 0.24]`（归一化后）；`score = wSat×(1−|S−S_target|) + wLum×(1−|L−L_target|) + wPop×(population / dominantPopulation)`；按 `score > bestScore` 取最大（并列取先出现者）。
   - `DOMINANT` = population 最大的 swatch。
6. **背景色优先级**（用户指定）：

```js
const PALETTE_TYPE_PRIORITY = ["MUTED", "DARK_VIBRANT", "VIBRANT"];
```

依次取第一个存在的 swatch 作为**主题背景色** `accent`（`--bg` / `--accent`）；三者都不存在时回退 `DOMINANT`，再无则用 fallback 调色板（`[128,121,106]` 等）。

7. **其余两层光晕的颜色**：按 `[MUTED, DARK_VIBRANT, VIBRANT, DOMINANT, LIGHT_VIBRANT, LIGHT_MUTED, DARK_MUTED]` 去重排序，`ranked[1]` → `primary`（`orb--b`），`ranked[2]` → `secondary`（`orb--c`）；不足则复用 `accent`。

（每个 record 上保留 `palette = { primary, secondary, accent, primaryCss, secondaryCss, accentCss, type, swatches, selected }` 便于调试；`type` 为最终选中的 Target 名。）

### 7.2 背景层次（`style.css` + `applyTheme`）

背景**已不再使用高斯模糊的封面图层**（原 `.wash` / `makeWash` 已删除）。当前背景由以下层叠加组成：

| 层 | 说明 | 过渡 |
| --- | --- | --- |
| `.atmosphere` 底色 | `background-color: var(--bg)` = 吸色结果 | JS 逐帧 tween **0.6s** `cubic-bezier(0.4, 0, 0.2, 1)`（`THEME_COLOR_TWEEN_MS = 600`） |
| `.atmosphere::after` | 黑色遮罩 `rgba(0, 0, 0, 0.1)`（10% 黑） | 静态 |
| `.orb--a / b / c` | 三块大高斯光晕（`border-radius: 50%`、`filter: blur(72px)`、`mix-blend-mode: screen`、opacity 0.27 / 0.20 / 0.16），颜色分别为 `accent / primary / secondary` | CSS `background-color 0.6s var(--ease-soft)` |
| `.shade` | 上下线性渐变 + 径向渐变，颜色改用 `rgba(var(--bg-rgb), …)`（原黑色渐变整体替换为吸色渐变） | 随 `--bg-rgb` 由 JS tween 每帧更新（0.6s） |
| `.vignette` | 四周径向渐变，同样用 `rgba(var(--bg-rgb), …)` | 同上 |
| `.grain` | 噪点纹理（静态） | — |
| `#crateMask`（canvas） | JS 自绘的上下吸色渐变蒙层（见 7.3），z-index 2，覆盖在 3D 画布上方 | 随 JS tween 逐帧重绘 |

`applyTheme(record, immediate = false)` 流程：默认 `transitionBackgroundRgb(record.palette.accent)`（0.6s 内部插值 `--bg`、`--bg-rgb`、重绘 `#crateMask`）；`immediate = true` 时取消 tween 并直接 `setBackgroundRgb(record.palette.accent)` 立即到位（首页点击唱片箱进入详情页时 `exitHome()` 一开始就用目标箱最底部唱片的 palette 调用 `applyTheme(record, true)`，因为首页期间氛围层/蒙层被隐藏，详情页背景一露出就是该箱取色，不会先显示上一个箱的颜色再过渡）；`--accent` 立即设为 `accentCss`；三个 orb 立即设置 inline `backgroundColor` 由 CSS 做 0.6s 过渡。`setFocus(index, list, force)` 中 `force` 只表示强制刷新 focus/主题，调用的是 `applyTheme(record)`（非 immediate）；逐张翻页/选中/收起的主题变化是 0.6s tween。详情页切换唱片箱时，在 `startBoxSwipe()` 通过校验、转场开始的 t = 0（当前序列开始收起位移的同一刻）就调用 `applyTheme(toSequence.records[toSelectedIndex])` 启动 0.6s 底色过渡（600ms 到位，早于 820ms 解锁）；820ms `finalizeBoxTransition → setSelected → setFocus` 时颜色已到目标值，`transitionBackgroundRgb` 检测到相同直接 no-op，不会再触发第二次变色。颜色 tween 会在 `setBackgroundRgb()` 中同步更新 `--bg`、`--bg-rgb` 与 `paintCrateMask(rgb)`。重复调用会从当前插值中间色重新向新目标过渡。

### 7.3 `#crateMask` 自绘蒙层

- HTML：`<canvas class="crate-mask" id="crateMask" aria-hidden="true"></canvas>`（位于 `#stage` 之后、`.ui` 之前；z-index 2，`pointer-events: none`，`width/height: 100%`）。
- 画布内部尺寸 `6 × 1748`（参考高度 874 的 2 倍，纵向平滑），CSS 拉伸铺满舞台。
- 颜色：取当前吸色 `accent` 再乘 0.9（与 `.atmosphere::after` 的 10% 黑遮罩一致）。
- 线性渐变停靠点（归一化高度 → 不透明度）：

```
0.000 → 1.000
0.174 → 1.000   (152px)
0.183 → 0.969   (160px)
0.229 → 0.714   (200px)
0.275 → 0.459   (240px)
0.320 → 0.208   (280px)
0.360 → 0       (315px)
0.669 → 0       (585px)
0.686 → 0.043   (600px)
0.744 → 0.239   (650px)
0.801 → 0.435   (700px)
0.858 → 0.627   (750px)
0.915 → 0.824   (800px)
0.968 → 1.000   (846px)
1.000 → 1.000
```

即屏幕顶部和底部由吸色 100% 不透明渐隐到中间 0%（再渐显），唱片列上下两端自然融入吸色背景。`paintCrateMask(rgb)` 在每次 `setBackgroundRgb` 时重绘，无需重建 DOM 节点。

---

## 8. 其它界面元素与显隐

- **顶部**：`status-header.png` 透明 PNG，显示宽 402，叠加 `#headerBack`（左上角返回 icon）与 `#cameraLauncher`（右上角相机 icon）两个透明点击热区；`.header-art` 自身 `pointer-events: auto`，点到状态栏其他位置会被图片吞掉、不会穿透到画布。详情页里只有左上角返回 icon 是回首页的热区（`#headerBack` → `window.coverflow.back()` → `slideToHome()`）。
- **描述图（随唱片箱切换）**：每个序列对应一张 PNG，按 `sequences` 下标排列在 `BOX_DESCRIPTION_FILES = ["box1-Description.png", "collection-description.png", "box3-Description.png", "box4-Description.png"]`。统一宽 362px、高度按各自原比例（中箱 362×108，第一/三/四箱 362×88），水平居中，top 116px。DOM 为两层叠放的 `<img class="collection-art-img">`（`#collectionArtCurrent` / `#collectionArtIncoming`），容器 `.collection-art` 为 grid 叠层并在 `is-ready` 时整体淡入。`setBoxDescription(sequenceId, immediate)`：初始化时立即设置中箱描述图；每次 `startBoxSwipe` 通过校验后（转场 t = 0）对 `toSeq` 调用，分两段串行：**① 淡出**——当前层加 `.is-leaving`、去掉 `.is-current`，`opacity 1 → 0`，时长 `DESCRIPTION_FADE_OUT_MS = 300ms`（CSS 中 `.is-leaving` 用 `transition-duration: var(--desc-fade-out)`）；同时把新 PNG 写入另一隐藏层（`opacity 0`）预解码；**② 淡入**——`setTimeout(300ms)` 后给新层加 `.is-current`，`opacity 0 → 1`，时长 `DESCRIPTION_FADE_IN_MS = 600ms`（`var(--desc-fade-in)`，`var(--ease-soft)`），淡出彻底结束后才开始淡入，总时长 900ms。两个时长常量在 JS 里定义并通过 `app.style.setProperty('--desc-fade-out' / '--desc-fade-in', …)` 传给 CSS；`reducedMotion` 时立即切换不走两段。旧层淡出后保留 `src` 直到下次复用；四张图在启动时用 `new Image()` 预加载。
- **底部互动图（随唱片箱切换）**：与描述图共用同一套结构与动效。文件按序列下标排列在 `BOX_INTERACTION_FILES = ["box1-interactionBar.png", "interaction-bar.png", "box3-interactionBar.png", "box4-interactionBar.png"]`；中箱沿用 `interaction-bar.png`（`淘碟互动区.png` 裁切，644×128 → 322×64），第一/三/四箱为 764×200 → 382×100。DOM 为容器 `.interaction-art`（grid 叠层、`align-items: end`，水平居中、`bottom: 40px`，页面 `is-ready` 时整体淡入、`is-camera-open` 时整体隐藏）内两层 `<img class="interaction-art-img">`（`#interactionArtCurrent` / `#interactionArtIncoming`，`data-sequence` 标记所属序列）。CSS：`[data-sequence="1"]` 宽 322px；其余 `width: 382px; margin-bottom: -15px`，因为新图自带 17px 底部透明留白而中箱图只有 2px，负外边距把新图可见内容的底边对齐到中箱图相同的位置（约距底 40px）。`setBoxInteraction(sequenceId, immediate)` 与 `setBoxDescription` 由同一个工厂 `makeCrateArtSwitcher(layers, files, altText)` 生成，在初始化时立即设置中箱图、每次 `startBoxSwipe` 通过校验后（转场 t = 0）与描述图同时触发：旧图 `300ms` 淡出 → 完成后新图 `600ms` 淡入（`DESCRIPTION_FADE_OUT_MS / DESCRIPTION_FADE_IN_MS`），四张互动条 PNG 启动时同样预加载。
- **已隐藏/移除的 UI**：左侧 `轻触 · 提起 · 翻阅`（HTML 已删）、`.now` 区块（NOW BROWSING / SIDE A · 12″ / 标题 / 艺术家）、`.rail` 刻度滚动指示、`.bottom-row`（提示与收起按钮）均通过 CSS `display: none` 隐藏；`.ui-shade` 已删除（替换为 `#crateMask`）；旧 `crate-mask-3.png` 已删除。
- **相机调试面板**：点右上角图标打开（`.is-camera-open`），可调 POSITION（X/Y/Z）、ROTATION（X/Y/Z）、间距、厚度、上半/下半 X 倾角、`AUTO AIM`、RESET、复制参数；面板打开时显示坐标轴 gizmo；相关参数直接写回上面列出的同名变量/常量（`shelfPitch`、`tiltUpper/Lower` 等）。`window.coverflow` 暴露 `select / close / scrollTo / swipeBox / state / selectedScreen / focusedScreen / camera / setCamera` 等调试接口。
- **无障碍/降动效**：`prefers-reduced-motion: reduce` 时去掉悬浮动画、关闭触感震动，样式过渡时长压缩为 0.01ms。

---

## 9. 首页（Home）动效

### 9.1 层级与触发

- **初始页面**：`init()` 末尾不再默认调用 `window.coverflow.select(...)` 进入详情页，而是调用 `window.coverflow.initialHome()` → `snapToHome(state.homeActive ?? 1)`（默认中箱 sequence 1）：把各箱底部 4 张归位到各自箱内、隐藏额外唱片、加上 `.is-home`、布置首页 3D 姿态/文案/磨砂叠层，`state.home = true`、`state.selected = -1`；`state.ready` 仍在 `is-ready` 双 rAF 后置为 true。因此页面加载后看到的就是首页（与从详情页返回首页后的稳态完全一致），点击中间箱走 `exitHome()`（500ms 原地淡出 + 900ms 位移）进入中箱详情页。

- **首页图**：`mainWithoutBoxes.png`（1608×3496，全不透明），DOM 在 `.atmosphere` 之后、`#stage` 之前，`.home-art`：`position: absolute; inset: 0; z-index: 0; width/height: 100%; object-fit: cover; opacity: 0; pointer-events: none; transition: opacity 0.6s var(--ease-soft)`。它压在氛围层（`--bg`、orb、shade、vignette、grain）之上、3D 画布（`z-index: 1`）之下，因此 3D 箱子可以叠在首页图上渲染。
- **状态类**：在 `.app` 上切换 `.is-home`：
  - `.app.is-home .home-art { opacity: 1 }`（0.8s 淡入）
  - `.app.is-home .header-overlay, .app.is-home .collection-art, .app.is-home .interaction-art { opacity: 0; transition: opacity 0.4s var(--ease-soft) }`（顶部状态栏、描述图、底部互动条同步淡出）
  - `.app.is-home .crate-mask { opacity: 0 }`（0.45s；避免吸色渐变蒙层盖在首页图上）
  - `.app.is-home .header-hit--back, .app.is-home .header-hit--camera { pointer-events: none }`（禁用返回/相机按钮）
  - 移除 `.is-home` 时以上元素按各自的 `is-ready` 过渡恢复（状态栏/描述/互动条 0.9s、首页图 0.8s——即从首页进详情页时玻璃箱 500ms 淡出完毕后，背景色再由首页图 0.8s 淡出露出，点击后 1300ms 背景完全到位）。
- **点击热区（详情页 → 首页）**：只有左上角返回 icon（`#headerBack`，44px 圆形热区）生效——模块级监听器先处理相机面板关闭，否则调用 `window.coverflow.back()`（即 `slideToHome()`）；状态栏其他位置不触发回首页（`.header-art` 吞掉点击，避免落到画布上误选唱片）。首页状态下 `.app.is-home .header-hit { pointer-events: none }` 且状态栏淡出。
- **点击热区（首页 → 详情页）**：进入首页后，`onPointerDown` 在 `state.home` 下不再启动画布手势，而是先做 `isHomeCrateTap(clientX, clientY)` 命中检测：以 `g.centerX` 为中心、水平 ±134px、垂直 `[HOME_CRATE_Y − 146, HOME_CRATE_Y + 148]`（覆盖 4 张封面与玻璃箱体）内按下即调用 `exitHome()`，用反向动效自然过渡回唱片架详情页；其他区域不响应。
- **状态**：`state.home`（停留在首页）、`state.homeTransition`、`state.updateHomeTransition`。`window.coverflow` 增加 `home()`（= `slideToHome()`）、`back()`（= `slideToHome()`）、`leaveHome()`（= `exitHome()`），`state()` 增加 `home / homeTransition`。首页与转场期间：`render()` 跳过 `updateShelf` / `boxTransition`，只跑 `updateHomeTransition`（转场）或静态渲染（首页）；`onPointerDown / onWheel / onKeyDown`、`startBoxSwipe`、`setSelected`、`clearSelected`、`stepSelection` 均对 `state.home || state.homeTransition` 直接返回；`window.coverflow.select / scrollTo` 同样屏蔽。首页稳态下 `dustField.points.visible = false`，返回时恢复。
- **首页箱体姿态**（坐标与 `setCratePose` 相同，单位 CSS px）：

| 常量 | 值 | 说明 |
| --- | --- | --- |
| `HOME_CRATE_Y` | 293 | 中间箱 group 原点 y（屏幕坐标） |
| `HOME_CRATE_SCALE` | 1.875 | 箱内最前面封面投影到 **230 × 230 px** |
| `HOME_CRATE_SHELL_SCALE_X` | 0.9596 | 箱壳 `shell.scale.x`，使箱体玻璃外轮廓的屏幕投影宽度为 **255.16 px**，唱片本身保持 230 px 不被压窄 |
| `HOME_CRATE_SHELL_RX` | 7° | 首页箱壳绕 X 轴俯仰（`shell.rotation.x`）：顶沿向后倾，形成轻微俯视的顶面/侧壁透视；唱片保持竖直正对镜头（230×230） |
| `HOME_CRATE_SHELL_SCALE_Y` / `HOME_CRATE_SHELL_OFFSET_Y` | 0.845 / 0.0561 | 仅中间箱：箱壳 y 向压短并把箱壳在 content 内上移 0.0561，使首页玻璃箱前立面为参考的 ~322px（顶沿）→ ~415px（底沿），高约 93px |
| `HOME_SIDE_VEIL` | `[0.4, 0.3, 0.4, 0.6]` | 首页两侧箱 4 张封面（前→后 slot 0→3）的 `#F2F4F7` 方形蒙层透明度 |
| `HOME_SIDE_Y` | 311 | 两侧相邻箱 group 原点 y |
| `HOME_SIDE_SCALE` | 0.74 | 两侧相邻箱缩放 |
| `HOME_SIDE_INSET` | 15 | 侧箱中心在屏幕左右边缘外 15px（左：`x = -15`，右：`x = width + 15`），`ry` 仍为 ±8° |
| `HOME_ENTER_MS` / `HOME_EXIT_MS` | 900 / 900 | 进场 / 退场总时长（`easeInOutCubic`；`reducedMotion` 时为 30ms） |
| `HOME_STORY_FADE_MS` | 350 | 选中唱片文字层/阴影淡出时长（旧版进场 `enterHome` 中 `storyFade = 1 − clamp(elapsed / 350)`）；现行走廊 `exitHome` 中 story 保持 1，选中封面投影阴影用 `smoothStep(0.5, 1, exitRaw)` 在位移后半段淡入 |
| `HOME_EXTRA_FADE_START_MS` / `HOME_EXTRA_FADE_OUT_MS` | 220 / 300 | 4 张以外额外唱片开始淡出的延迟与淡出时长（三次 ease-out：`(1 − fadeRaw)³`） |

  - `shell`：`createCrateObject` 中把玻璃 `walls` 与 `bottom` 放进 `crate.shell` 组（仍挂在 `content` 下），仅首页期间：当前箱 `shell.scale.x` 1 ↔ 0.9596、`shell.scale.y` 1 ↔ 0.845、`shell.position.y` 0 ↔ 0.0561；当前箱与两侧相邻箱 `shell.rotation.x` 0 ↔ 7°；其余箱与退出后均为单位变换（`setCrateShellScaleX / ScaleY / OffsetY / Tilt`）。
  - `homeCratePoses(g, active)`：offset 0 → `{x: centerX, y: 293, rx: 0, ry: 0, scale: 1.875, opacity: 1}`；offset ±1 → `{x: ∓15 / width ± 15, y: 311, rx: 0, ry: ±8, scale: 0.74, opacity: 1}`；其余（|offset| ≥ 2）沿用 `cratePoseForOffset` 的隐藏外推位（不可见）。
  - 首页所有可见箱（当前箱与两侧相邻箱）启用接触阴影 `setCrateContactShadow(crate, 1)`；进入时当前箱随 `crateFadeIn`、侧箱随 `progress` 淡入，退出时随 `crateFadeOut` 淡出，离开后归零。

### 9.2 详情页 → 首页：整页右滑离场（`slideToHome`，420ms）

详情页点击左上角返回 icon 不再播放连续的箱子收起动效，而是**整个页面向右移出屏幕**，露出下方已经准备好的首页：

1. **DOM / 层级准备**：`home-art` 位于 `.atmosphere` 之前（两者 z-index 0，氛围层在后覆盖 home-art）；`.home-caption` 移出 `.ui` 成为 `.app` 直接子元素（z-index 3），这样 `.ui` 滑动时文字区留在首页不动。新增 `<canvas id="stageSnap" class="stage-snap">`（模块加载时插到 `#stage` 之后，`position:absolute; inset:0; z-index:1; width/height:100%`）。进入首页稳态时 `.app.is-home:not(.is-page-out) .atmosphere { opacity: 0; visibility: hidden; transition: none }` 隐藏氛围层（首页期间不再显示吸色背景）。
2. **`slideToHome()` 步骤**：
   - 权限检查：`state.ready && !state.paging && !state.boxTransition && !state.home && !state.homeTransition && !is-camera-open && !is-page-out`，否则返回 `false`。
   - **截取当前详情页 3D 帧**：同步执行 `renderer.render(scene, camera)` 后把 `#stage`（WebGL canvas）`drawImage` 到 `stageSnap`（`stageSnap.width/height = canvas.width/height`），得到详情页 3D 的静态快照。
   - **瞬时布置首页终态 `snapToHome(active)`**：先检查是否有未完成的 `extraReveal / crateReveal`（详情页切箱后 820ms 解锁 ~1510/2450ms 收尾之间点返回时会出现），有则先 `finishBackgroundReveals()` 把额外唱片/箱体收尾，避免这些后台循环在首页里再次把额外唱片显示出来（修复“详情页切箱后返回首页顶部残留一张封面”的 bug）；随后清除 `pagePhaseTimer/pageEndTimer`，`state.selected = -1`、移除 `.is-selected`、`app.classList.add("is-home")`、隐藏 dust；所有箱体 `setCratePose(homeCratePoses)`，当前箱箱壳 shape（`scale.x 0.9596 / scale.y 0.845 / position.y 0.0561 / rotation.x 7°`），侧箱 tilt 7°，可见箱接触阴影 = 1；当前序列底部 4 张直接 `activeCrate.content.add(...)` 并吸附到 `crateSlotPose`（dim 0、材质不透明、overlay 0，其中 slot 0 最前面那张打开 story 文字/试听按钮，其余 3 张 story 隐藏）；其余额外唱片 `visible = false` 并恢复不透明；两侧箱 4 张 `setCrateOverlayMix(0)` + `setCrateVeilMix(1, slot)`；`setHomeCaption(active)`；`state.home = true`、`scroll/scrollTarget/focus = N − 1`；随后再 `renderer.render(scene, camera)` 让实时画布立即显示首页的 3D 箱子。此时首页图 `home-art`、文字区 caption 通过 `.is-home` 瞬时可见（`.is-page-out` 下 `opacity: 1; transition: none`）。
   - **整页右滑**：`state.paging = true`；`app.classList.add("is-page-out")`。CSS 让以下四层一起 `transform: translateX(100%)`，`transition: transform 420ms cubic-bezier(0.4, 0, 0.2, 1)`：
     - `.atmosphere`（z-index 4，详情页的吸色背景/渐变/噪点）
     - `#stageSnap`（z-index 5，详情页 3D 快照）
     - `.crate-mask`（z-index 6，保持 `opacity: 1`）
     - `.ui`（z-index 7，状态栏、描述图、底部互动条等；其中 `.header-overlay / .collection-art / .interaction-art` 在 `.is-page-out` 下强制 `opacity: 1; transition: none`，滑出时不淡出）
     滑出期间，底层依次是 `home-art`（z 0，不透明首页图）→ 实时 `#stage`（z 1，已切成首页 3D 箱子）→ `.home-caption`（z 3，已显示），所以左侧被让出的区域直接露出完整的首页效果。
   - **收尾**：`setTimeout(450ms = HOME_PAGE_SLIDE_MS + 30)` 后加 `.is-no-page-transition`（禁用这些层及 `.ui *` 的 transition），移除 `.is-page-out`、强制 reflow、下一帧再去掉 `.is-no-page-transition`；各层无动画地回到原变换位置但在 `.is-home` 下保持不可见，`#stageSnap` 回到 `visibility: hidden`；`state.paging = false`。首页保持 `state.home = true`，之后点击首页中间箱子走 `exitHome()`；再次返回首页则重新执行 `slideToHome()`。

### 9.2b 旧版连续进入首页（`enterHome`，900ms，界面已不调用）

> 以下是早先「当前唱片箱连续位移/缩放到首页」的进场版本，代码仍保留在 `app.js`（`enterHome` / `updateHomeTransition` 的 `enter` 分支），但所有界面入口与 `window.coverflow.home()/back()` 已改为上面的 `slideToHome()`。

### 9.2 进入首页（`enterHome`，900ms）

1. **t = 0**：清除 `pagePhaseTimer/pageEndTimer`；`app.classList.add("is-home")`（DOM 开始淡出/淡入）；若有未完成的 `extraReveal/crateReveal` 先 `finishBackgroundReveals()`；`state.paging = true`、`state.selected = -1`、移除 `.is-selected`、所有当前序列唱片 `storyOn = false`；隐藏 dust；同步 `crateStage` 到相机（`syncCrateStageToCamera`，`scene.updateMatrixWorld(true)`）。
2. **归属变换**：当前箱先经 `setCratePose(cratePoseForOffset(g, 0))` 放到正常隐藏中心位（x=centerX, y=centerY, scale 1, opacity 0）；`crateCoreRecords(sequence)`（序列底部 4 张，slot 0 = 最底部）用 `activeCrate.content.attach(record.group)` 重新挂到当前箱 `content` 下并保留世界变换，记录各自的局部起点 `fromPosition / fromQuaternion / fromScale` 及 `fromStory / fromShadow / fromDim`；`setCrateOverlayMix(record, 0)`。目标为 `crateSlotPose(slotIndex)`。
3. **每帧（`raw = clamp(elapsed / 900)`, `progress = easeInOutCubic(raw)`）**：
   - 4 张箱内唱片：局部 `lerp(fromPosition → slot.position, progress)`、`slerp(fromQuaternion → slot.quaternion, progress)`、缩放 `lerpNumber(fromScale → slot.scale, progress)`；`dim = fromDim × (1 − progress)`（材质亮度 `1 − 0.5·dim` 回到 1）；`story/shadow = fromStory/fromShadow × storyFade`。
   - 额外唱片（底部 4 张以外，仍在 `shelfGroup`）：移向 `homeBasePose + compactOffset(homePose, stackIndex)`（`homeBasePose` = 首页中间箱原点在 shelfGroup 世界坐标中的位置，`compactOffset` 同切箱：`(0, 0.02·min(i,3), −0.028·i)`），旋转 `slerp → 相机朝向`、缩放 `→ BOX_COMPACT_SCALE × (1 − 0.012·min(i,3))`；`elapsed > 220ms` 后材质变透明并按 `fadeOut = (1 − fadeRaw)³`（300ms）淡出，`≤ 0.002` 时隐藏。
   - 当前箱：`setCratePose` 由 `cratePoseForOffset(g, 0)` 插值到首页中心姿态；透明度 `smoothStep(0.02, 0.42, raw)`；`shell.scale.x = lerp(1 → 0.9596, progress)`、`shell.scale.y = lerp(1 → 0.845, progress)`、`shell.position.y = lerp(0 → 0.0561, progress)`、`shell.rotation.x = lerp(0 → 7°, progress)`；接触阴影 opacity 随 `crateFadeIn`。
   - 两侧相邻箱：`setCratePose` 由正常侧位（`x = leftX/rightX`, `y = 437`, `scale 0.96`, `ry ±8`）插值到首页侧位（`x = ∓15 / width ± 15`, `y = 311`, `scale 0.74`, `ry ±8`），透明度 1；`shell.rotation.x` 随 `progress` 到 7°；接触阴影随 `progress` 淡入；箱内 4 张唱片的封面双层蒙层随 `setCrateOverlayMix(record, 1 − progress)` 淡出到 0，同时白色蒙层按 `setCrateVeilMix(record, progress, slotIndex)` 淡入到 HOME_SIDE_VEIL（当前 40/30/40/60%）。
   - 其他隐藏箱保持隐藏位不动。
4. **t = 900ms 收尾**：4 张唱片精确吸附到 `crateSlotPose`（dim 0、story/shadow 隐藏、overlay 0）；额外唱片隐藏并恢复不透明；当前箱力 1、`shell.scale.x = 0.9596`、`shell.scale.y = 0.845`、`shell.position.y = 0.0561`；当前箱与侧箱 `shell.rotation.x = 7°`、接触阴影 = 1；侧箱 `setCrateOverlayMix = 0`、`setCrateVeilMix = 1`（当前 HOME_SIDE_VEIL = 40/30/40/60%）；`state.home = true`、`state.homeTransition = null`、`state.paging = false`、`state.selected = -1`、`state.scroll/scrollTarget/focus = N − 1`、`state.scrollVelocity = 0`。

### 9.3 首页 → 详情页（`exitHome`：先 500ms 原地淡出，再 900ms 位移过渡）

1. **阶段 A｜0 – 500ms 原地淡出（`HOME_CRATE_FADE_OUT_MS = 500`）**：点击首页中间箱子后，先只让中间玻璃箱原地淡出：`state.home = false`、`state.paging = true`、`app.classList.add("is-crate-fading")`（模糊层同步淡出，同时 `.app.is-home.is-crate-fading .home-caption` 让箱子下方的文字区域从点击瞬间开始原地 0.3s 淡出（保持 `transform: translateY(0)`，不产生位移））；`.is-home` 保留（首页图、隐藏的详情页 chrome 保持不动，文字区此时已淡出），中间箱保持在首页姿态，`opacity = 1 − smoothStep(0, 1, elapsed / 500)`（玻璃材质 + 接触阴影同步淡出；`group.visible` 强制为 true 让箱内 4 张封面在原位保持可见且不位移）；最前面那张封面的投影阴影在阶段 A 保持隐藏（`shadow = 0`）；侧箱、额外唱片、DOM 全部静止。
2. **阶段 B｜500 – 1400ms 位移过渡（`HOME_EXIT_MS = 900`，`exitRaw = clamp((elapsed − 500) / 900, 0, 1)`，`exitProgress = easeInOutCubic(exitRaw)`）**：淡出完成的那一刻才：`app.classList.remove("is-home")`（DOM 反向恢复：首页图淡出、caption 淡出、状态栏/描述图/互动条淡入），恢复 dust；`crateCoreRecords` 用 `shelfGroup.attach(record.group)` 从箱内重新挂回 `shelfGroup`（保留世界变换，此时仍在首页槽位）并记录 `fromPosition/fromQuaternion/fromScale`，目标 = `targetFinalPose(index, selectedTargetPose(), N − 1)`（最底部一张 → 相机前选中位、`SELECTED_SCALE`；其余 → 序列行 `tiltUpper=85°` 目标位）；同时把已完全透明的中间箱停回正常隐藏位并复位其 shell 变换；额外唱片从 `homeBasePose + compactOffset(...)` 出发，目标同为 `targetFinalPose`。
3. **阶段 B 每帧（`exitRaw` / `exitProgress`）**：
   - 4 张箱内唱片：`lerp/slerp/scale` 到各自 `targetFinalPose`；被选中那 1 张（index = N − 1）`dim = 0`、`storyMix = 1`；**投影阴影在位移过半时开始淡入**：`shadowIn = smoothStep(0.5, 1, exitRaw)`，`shadowMix = shadowIn`、`shadowMaterial.opacity = 0.5 × shadowIn`、`shadowMesh.visible = shadowIn > 0.002`，位移结束（`exitRaw = 1`）时正好到满值 0.5；其余 `dim = smoothStep(0.25, 0.85, exitRaw)`（亮度 1 → 0.5）。
   - 额外唱片：位置/旋转/缩放 `lerp/slerp` 到最终序列位，`dim` 与材质不透明度 = `smoothStep(0.35, 0.9, exitRaw)`（`≤ 0.002` 时隐藏）。
   - 中间箱（`offset = 0`）：**不缩小不位移**，阶段 A 已在原位淡出到 0 并停回隐藏位，阶段 B 循环中直接跳过。
   - 两侧相邻箱：由首页侧位插值回正常侧位（x=leftX/rightX, y=437, scale 0.96），`shell.rotation.x` 7°→0，接触阴影随 `crateFadeOut = 1 − smoothStep(0.35, 0.85, exitRaw)` 淡出；封面蒙层交叉淡化从**点击瞬间（阶段 A，t = 0）**就开始：`overlayT = clamp(elapsed / (fadeMs + duration), 0, 1)`（整个 1400ms 退场），`sideOverlayIn = 1 − (1 − overlayT)²`（二次 ease-out），阶段 A、阶段 B 每帧都对 `sideOverlayRecords` 执行 `setCrateOverlayMix(record, sideOverlayIn)` 与 `setCrateVeilMix(record, 1 − sideOverlayIn, slotIndex)`——首页的白色 veil 从 0 连续淡出、详情页的双层蒙层同步 0→1 淡入，到位移落位（1400ms）时完成。
4. **t = 1400ms（500 + 900）收尾**：所有目标精确吸附；被选中唱片的 `storyMix / shadowMix` 保持 1（`exitRaw = 1` 时阴影已满：opacity 0.5、mesh 可见），不再清零，因此 `setSelected(N − 1)` 之后 `updateShelf` 的 `shadowTarget = 1` 与当前值一致，到达详情页时不会出现阴影闪一下；额外唱片恢复 `transparent = false, opacity = 1`；侧箱 `setCrateOverlayMix = 1`、`setCrateVeilMix = 0`（隐藏）；所有箱 `shell.rotation.x = 0`、接触阴影 = 0，当前箱 `shell.scale.x/y = 1`、`shell.position.y = 0`；`app.classList.remove("is-crate-fading")`；`state.home = false`、`state.paging = false`、`state.scroll/scrollTarget/focus = N − 1`、`state.selected = -1`，恢复 dust 可见，调用 `setSelected(N − 1)` 回到默认「抽出底部一张」的唱片架状态。

### 9.4 首页文字区域（home caption）

位于首页箱子下方（y ≈ 438–526px），默认 `opacity: 0`（不显示在唱片架详情页），`.app.is-home` 时淡入（0.5s，延迟 0.1s；`is-page-out` 整页滑动时瞬时可见），`pointer-events: none`，z-index 3，字体 `"PingFang SC", "Hiragino Sans GB", "Helvetica Neue", Arial, sans-serif`，居中排版：

| 元素 | 样式 | 位置/实测 |
| --- | --- | --- |
| 容器 `.home-caption` | absolute，top 436px，左右 0，flex column 居中 | — |
| 红色引导语 `.home-caption-eyebrow` | 12px / 16px，weight 500，`#E65245`，文案固定「你喜欢的摇滚曲风推荐」 | 墨迹 y 438–449，宽约 120px |
| 标题 `.home-caption-title` | 20px / 26px，weight 700，`#000`，margin-top 5px | 墨迹 y 460.5–479 |
| 作者行 `.home-caption-author` | flex，gap 6px，margin-top 6px，12px / 16px，`#808080` | y 488–503.75 |
| 头像 `.home-caption-avatar` | 16×16 圆形，`border-radius: 50%`，`object-fit: cover` | 行首 |
| 分页短横线 `.home-caption-dashes` | flex，gap 8px，margin-top 20px，条高 2px，圆角 1px；默认宽 12px 色 `#9EA0A5`；`.is-active` 宽 32px 色 `#3D4147`；共 5 条 | x 145–256.75，y 524–525.75 |

- **首页箱体正面背景模糊（backdrop blur 1px）**：`.app` 下为 4 个箱各放一个 `<div class="crate-blur" data-crate="0..3">`（z-index 2，在实时 `#stage` z1 之上、`.ui`/caption z3 之下），`backdrop-filter: blur(1px)`（含 `-webkit-` 前缀）+ `background: rgba(255,255,255,0.02)`，`pointer-events: none`，`border-radius: 6px`。每个叠层的屏幕矩形与透明度由 JS 在 `applyHomeCarouselPosition(p)` 中按该箱 `offset = id − p` 实时计算（`homeBlurForOffset`），因此首页轮播拖拽/吸附全程模糊都跟着箱子移动和缩放，不再隐藏：`|offset| ≤ 1` 时在中心矩形 `{left 73.5, top 322.5, 255×92.5, r11}` 与侧位矩形（左 `{-66.5, 323.2, 101.5×41.2}` / 右 `{367, 323.2, 101.5×41.2}`, r6）间按 `|offset|` 线性插值、alpha=1；`1 < |offset| < 2` 时继续向屏外停靠矩形（沿原方向平移 `HOME_SWIPE_PARK_PX=170` 并缩到 0.82）插值，alpha `1 − (|offset| − 1)`；`|offset| ≥ 2` 时 alpha 0。每帧写入 `left/top/width/height/borderRadius` 与 CSS 变量 `--crate-blur-alpha`。显隐：`.app.is-home:not(.is-crate-fading) .crate-blur { opacity: var(--crate-blur-alpha, 0); transition: none }`（拖拽/吸附时实时生效）；`.app.is-home.is-crate-fading .crate-blur { opacity: 0; transition: opacity 0.5s var(--ease-soft) }`（从首页点进详情页时随中间玻璃箱 0.5s 淡出）；整页滑出回首页时由 `.is-home` 立即使各叠层按 `--crate-blur-alpha` 就位；`snapToHome()` 先移除 `.is-crate-fading`。
- **首页箱子里的封面文字/试听按钮**：`snapToHome()` 中把中间箱最前面那张封面（`core[0]`，即当前序列最底部、也是详情页默认抽出的那一张）的 story 层重新打开：`storyMix = 1`、`storyMaterial.opacity = 1`、`storyMesh.visible = true`；story 贴图是唱片 group 的子网格，随封面一起缩放（首页约 230px 时文字与圆形试听按钮按比例缩小，并位于玻璃箱后方、透过前壁可见，效果参考首页 Lana Del Rey 截图）。`exitHome()` 阶段 A 淡出玻璃箱时 story 保持不动；阶段 B 位移时被选中唱片的 story 全程保持 `1`（不再从 0 淡入），阴影仍按 `smoothStep(0.55, 1, exitRaw)` 淡入；结算时选中唱片保持 `storyOn = true / storyMix = 1`，随后 `setSelected(N − 1)` 接管。其余 3 张箱内封面与两侧箱封面仍保持无 story。
- **每箱文案**：`HOME_CAPTIONS[sequenceId] = { title, author, file, avatar: [x0,y0,x1,y1], avatarUrl }`：
  - 0：具有神秘色彩的摇滚系列 / 沙漠里的喵（`box1-Description.png`）
  - 1：我的后摇系列 / Adonisas（`collection-description.png`）
  - 2：具有艺术价值的唱片封面 / Egalobdu（`box3-Description.png`）
  - 3：香港Indie Pop推荐 / Selene（`box4-Description.png`）
- **头像**：`buildHomeCaptionAvatars()` 在 `init` 中与唱片并行加载每张 description PNG，按 `avatar` bbox 中心裁 38×38 自然像素（2x PNG）并画进 128×128 圆形 canvas，转 dataURL 存入 `avatarUrl`；失败则留空（CSS 有 `#d9dce0` 底色）。`homeCaptionAvatar.alt` 同步为作者名。
- **更新时机**：初始化（`setHomeCaption(initialSequence)`）、`enterHome` / `snapToHome` 进入首页时调用 `setHomeCaption(active)`。5 条短横线中高亮下标 = `clamp(sequenceId + 1, 0, 4)`（中箱 sequence 1 → 第 3 条，与参考截图一致）。

> 说明：参考截图箱子下方的文字区域现已用 HTML/CSS 实现（见 9.4）；`mainWithoutBoxes.png` 与参考图除箱子区域及这组文案外逐像素一致。

---

### 9.5 首页轮播（三箱滑动切换）

首页中间选中的箱子 + 左右相邻箱构成一个 3 箱轮播（4 个箱沿连续轨道排列，`p ∈ [0, 3]`；`p` 为整数时对应某箱居中选中，拖拽时 `p` 为小数）。三个可见箱的位置与大小随手指滑动距离连续变化，松手后 600ms ease-out 吸附到位。

- **常量**：`HOME_SWIPE_DISTANCE = 240`（拖满一个箱位的屏幕像素）、`HOME_SWIPE_COMMIT = 0.5`（慢速拖拽超过半个箱位即切换）、`HOME_SWIPE_FLICK_V = 0.45`（px/ms，快速轻扫速度阈值）、`HOME_SWIPE_SETTLE_MS = 600`（吸附/回弹缓动）、`HOME_SWIPE_PARK_PX = 170`（离场/入场箱额外出屏距离）。
- **状态**：`state.homeCarousel = { p, anim }`（`anim = { from, to, start, duration }`）、`state.updateHomeCarousel`（在 `render()` 的 `state.home` 分支每帧调用，仅 `anim` 存在时推进）；`homeGesture`（局部变量，记录 `startX/startY/lastX/lastT/baseP/velocity/dragging/cancelled`）。
- **连续姿态 `applyHomeCarouselPosition(p)`**：对每个箱 `offset = id − p`，`ao = |offset|`：
  - `homeCarouselPoseAt(g, offset)`：
    - `ao ≤ 1`：`lerpCratePose(centerPose, sidePose, ao)`（`centerPose`：`x=centerX, y=293, ry=0, scale=1.875`；`sidePose`：左 `x=-15` / 右 `x=width+15`，`y=311, ry=±8, scale=0.74`），`centerWeight = 1 − ao`。→ **箱子缩放/位移与手指拖动距离线性关联**（`ao = 0` 大选中态，`ao = 1` 侧边小箱）。
    - `1 < ao < 2`：`lerpCratePose(sidePose, parkedPose, ao − 1)`，`parkedPose = side ± 170px, scale 0.74×0.82, opacity 0`（进出场箱沿轨道滑入/滑出并淡出玻璃）；`centerWeight = 0`。
    - `ao ≥ 2`：停在 `parkedPose`（`opacity 0`，整组隐藏）。
  - 箱壳：`shell.scale.x/y`、`shell.position.y` 在侧箱形态（1 / 1 / 0）与中间形态（0.9596 / 0.845 / 0.0561）之间按 `centerWeight` 线性插值；`shell.rotation.x` 恒 7°。
  - 接触阴影：`setCrateContactShadowBlend(crate, ao < 2 ? 1 : 0, centerWeight)`（阴影平面 y 在 `sideY −0.328` 与中心 `y −0.2936` 间插值）。
  - 箱内 4 张封面：`setCrateOverlayMix(0)`；白色蒙层 `setCrateVeilMix(record, min(1, ao), slotIndex)`（越靠近侧位越白）；`slot 0` 的 story 文字/试听按钮 `opacity = centerWeight`（越接近中间越清晰），其余 3 张为 0。
- **手势（`onPointerDown / Move / Up / Cancel` 的 `state.home` 分支）**：
  - 阻止条件：`state.paging || state.homeTransition || state.homeCarousel.anim` 时不接受新手势（吸附动画期间忽略）；`activePointer` 占用/捕获与常规手势一致。
  - 按下：记录起点并进入 `homeGesture`，**暂不触发** `exitHome()`。
  - 移动：水平位移 > 6px 且 |dx| > |dy|×1.05 时进入拖拽，给 `.app` 加 `.is-home-swiping`（隐藏固定位置的 `.crate-blur` 磨砂叠层，落位后自动淡回）；`p = clamp(baseP − dx / 240, 0, 3)`（向左滑 p 增大，右侧箱子进入中间），立即 `applyHomeCarouselPosition(p)`；同时按最近一次移动的 `dx/dt` 维护 `velocity`（px/ms）；竖向移动超过 12px 则标记 `cancelled`。
  - 抬起：
    - 未进入拖拽且移动 ≤ 10px：视为点击，若 `isHomeCrateTap` 命中中间箱 → `exitHome()`（回详情页）；否则无操作。
    - 拖拽：若 90ms 内无移动则 `releaseV = 0`，否则取 `velocity`；`delta = p − baseP`。判定：`|delta| ≥ 0.5` → 按 `delta` 方向切换；否则若 `|releaseV| ≥ 0.45`（轻扫/快扫）→ 直接按速度方向切换（`velocity < 0` 向左扫 → 下一箱 `+1`；`> 0` → 上一箱 `−1`），**与滑动距离无关**；其余 → 回弹到 `base`。若目标越界（`< 0` 或 `≥ sequences.length`）则目标保持 `base`（边界回弹）。
  - `onPointerCancel`：若在拖拽则回弹到 `round(baseP)`。
- **键盘板 / 横向滚轮**：`onWheel` 监听在 `.app` 上（`event.target.closest(".camera-panel")` 时不拦截，保证相机面板可滚动）。在首页，水平双指滑动或横向滚轮（`|deltaX| > 1.5 && |deltaX| > |deltaY| × 1.15`）按 220ms 窗口累积 `wheelBoxAccum`，达到 `|accum| ≥ 24px` 且距上次触发 > 500ms 时视为一次**轻扫**：`direction = accum > 0 ? 1 : -1`，`target = clamp(round(p) + direction, 0, N − 1)`，直接 `startHomeSettle(target)`（600ms ease-out，不看距离、不经过拖拽）；触发时加 `.is-home-swiping` 隐藏固定磨砂叠层，落位后恢复；纵向滚轮与吸附动画期间滚轮忽略。
- **吸附动画 `startHomeSettle(target)`**：记录 `anim = { from: 当前 p, to: target, start, duration: reducedMotion ? 1 : 600 }`；若 `target ≠ state.boxActive`，在开始时就调用 `setHomeCaption(target)` 切换下方文案；`updateHomeCarousel(now)` 每帧 `raw = clamp((now − start) / 600, 0, 1)`，`eased = 1 − (1 − raw)³`（**600ms ease-out**），`p = lerp(from, to, eased)` → `applyHomeCarouselPosition(p)`。回弹是 `to = base` 的同一段动画。
- **落位 `finalizeHomeCarousel(to)`**：`p = round(to)` → `applyHomeCarouselPosition(p)`（精确整数位姿）；移除 `.is-home-swiping`（磨砂叠层淡回）；更新**首页自己的选中箱** `state.homeActive = p`（不修改详情页的 `state.boxActive` / `records`），重排该序列 `record.index`；若 `p` 变化则同步 `setHomeCaption(p)`、`setBoxDescription(p)`、`setBoxInteraction(p)`（详情页素材在首页隐藏期间就位）。由于每个箱内部始终持有自己序列的底部 4 张真实唱片，切换只需更新姿态与索引，3D 内容无需搬移。之后点击中间箱 `exitHome()` 即进入首页选中箱的详情页。
- **首页 / 详情页选中箱解耦**：`state.homeActive`（初始 = 1，中箱；只被首页轮播修改）与 `state.boxActive`（详情页当前箱；只被详情页切箱修改）彼此独立。详情页无论切换到哪个箱，`slideToHome()` 都按 `state.homeActive` 布置首页（`snapToHome(homeActive)`）：它会把**所有序列**的底部 4 张唱片归位到各自箱内 `crateSlotPose`、隐藏所有额外唱片、同步 description/互动条/caption 为 `homeActive`，再 `applyHomeCarouselPosition(homeActive)`，因此详情页之前激活箱的唱片不会残留在首页。相反，`exitHome()` 开始时才把 `state.boxActive = homeActive` 并切换 `records` / `clickableMeshes`、重排 `record.index`、`buildRail`，进入首页选中箱的详情页。`window.coverflow.state()` 同时暴露 `boxActive` 与 `homeActive`。

## 10. 参数速查表

| 模块 | 参数 | 当前值 |
| --- | --- | --- |
| 序列 | `SHELF_PITCH` | 0.8 |
| 序列 | 相邻缩放衰减 / Z 衰减 | 0.012 / 层，0.024 / 层（最多取 3 / 4 层） |
| 序列 | 动态倾角 上半 / 下半 | 85° / 95°（阻尼 λ=7） |
| 序列 | 选中聚拢 `NEIGHBOR_PULL` | 0.35 |
| 序列 | 滚动阻尼 λ / 选中位姿阻尼 λ / 其他唱片 λ | 8.6 / 6.4 / 8.8 |
| 序列 | 翻页收起 / 抽出 / 重叠起点 | 500ms / 500ms / 250ms（easeInOutCubic） |
| 序列 | 文字、阴影阻尼 λ | 7.2 |
| 选中卡片 | 屏幕尺寸 / `SELECTED_SCALE` / `STORY_REFERENCE_CARD` | 322 × 322 px / 0.9720 / 322 |
| 选中阴影 | X / Y / Blur / Spread / 色 / 不透明度 | 0 / 0 / 48.2px / 0 / `#000000` / 50% |
| 唱片箱 | 箱体宽×高×深 / 壁厚 / 圆角 / cover | 0.78 × 0.32 × 0.78 / 0.0055 / 0.065 / 0.72 |
| 唱片箱 | 槽位 z / cover / top | `[0.075,0.03,-0.015,-0.06]` / `[0.72,0.648,0.5832,0.52488]` / `[0.755,0.783,0.811,0.839]` |
| 唱片箱 | 玻璃基础透明度 / 封面蒙层 | 0.38 / 黑 0.6 + `#F2F4F7` 0.4 |
| 唱片箱 | 露出 `peek` / 侧边箱垂直基准 `sideY` | 18px / 50% 屏高 |
| 唱片箱 | 槽位缩放 中心 / 侧 / 外侧 / 序列匹配 | 1 / 0.96 / 0.86 / 2.668 |
| 切箱 | 箱体数量 / 各序列唱片数 | 4 箱 / 16 + 10 + 11 + 7 = 44 |
| 切箱 | 收起 / 展开 / 箱体淡出 / 额外延迟 / 额外淡入 / 旧箱淡入 | 700 / 820 / 300 / 50 / 640 / 1750 ms |
| 首页 | 中间箱淡出 `HOME_CRATE_FADE_OUT_MS` | 500 ms（完成后才开始 900ms 位移） |
| 首页 | 轮播拖拽距离 / 切换阈值 / 轻扫速度 / 吸附时长 / 出屏距离 | 240px/箱位 / 0.5 箱位 / 0.45 px/ms / 600ms ease-out / 170px |
| 首页 | 初始页面 | `init` 调 `initialHome()` → `snapToHome(1)`，加载即首页（中箱选中） |
| 切箱 | 解锁时间 / 总视觉收尾 | 820ms / 2450ms |
| 切箱 | 选中非底部回正角 / 让位提升 | `tiltLower × 0.5 = 47.5°` / 0.7（仅倒数第二张） |
| 切箱 | 点击侧箱热区 | 水平边缘 44/402 宽，垂直 40%–68% 高 |
| 背景 | 吸色类型优先级 | `MUTED → DARK_VIBRANT → VIBRANT`（回退 DOMINANT） |
| 背景 | Palette 采样面积 / 最大色数 / Filter | 12544 (112×112) / 32 / 默认（黑 0.05、白 0.95、近红线） |
| 背景 | 底色/蒙层过渡 / 光晕过渡 | 0.6s `cubic-bezier(0.4,0,0.2,1)` / 0.6s `ease-soft` |
| 背景 | 黑色遮罩 / 蒙层全色段 | 10% / 顶部 0–152px、底部 846–874px 全色，315–585px 透明 |
| 首页 | 中间箱 宽 / 前封面 / 原点 y / 缩放 | 255.16px / 230×230px / 293px / 1.875 |
| 首页 | 箱壳 x 缩放 / y 缩放 / 上移 / 俯仰 | 0.9596 / 0.845 / 0.0561 / 7° |
| 首页 | 封面圆角 / 接触阴影 | 2px（230px 封面基准） / `投影.png` 355×53，平面局部 1.1845×0.1768 @ z=-0.25，底边与箱底平齐 |
| 首页 | 箱体正面背景模糊 `.crate-blur` | `backdrop-filter: blur(1px)`，z-index 2，4 个按箱跟随；中心矩形 73.5,322.5,255×92.5 r11；侧位左 -66.5 / 右 367, 323.2, 101.5×41.2 r6；屏外停靠 +170px、×0.82 |
| 首页 | 侧箱白色蒙层（前→后） | `#F2F4F7` 40% / 30% / 40% / 60% |
| 首页 | 侧箱 原点 y / 缩放 / 外偏 / 偏航 | 311px / 0.74 / 15px / ±8° |
| 首页 | 进场 / 退场（先淡出+位移）/ 文字淡出 / 额外唱片淡出 | 900 / 500 + 900 / 350 / 延迟 220 + 300 ms |
| 首页 | DOM 过渡 | 首页图 0.8s、UI 淡出 0.4s、crate-mask 0.45s（ease-soft） |
| 首页 | 详情页 → 首页整页右滑 | `translateX(100%)` / 420ms / `cubic-bezier(0.4,0,0.2,1)`，450ms 后清理 |
| 首页 | 文字区（引导语 / 标题 / 作者 / 短横线） | 12px `#E65245` / 20px 700 `#000` / 12px `#808080` + 16px 头像 / 5 条 12×2（高亮 32×2，gap 8） |

---

## 11. 代码索引（`app.js`）

| 功能 | 函数 / 位置 |
| --- | --- |
| 配色提取 | `paletteRgbToHsl`、`paletteCutQuantize`、`selectPaletteTargets`、`extractPalette` |
| 主题与背景 | `paintCrateMask`、`transitionBackgroundRgb`、`stepBgTween`、`applyTheme` |
| 唱片构建 | `createRecord`、`makeSelectionShadowTexture`、`drawStoryButton` |
| 唱片箱几何/槽位 | `CRATE_3D`、`CRATE_CORE_*`、`crateSlotPose`、`createCrateObject`、`attachSequenceToCrate`、`resetRecordForCrate`、`setCrateOverlayMix` |
| 每帧布局 | `updateShelf`、`recenterShelfForCamera` |
| 选中/翻页 | `setSelected`、`clearSelected`、`stepSelection`、`setFocus` |
| 切箱转场 | `getCrateGeometry`、`setCratePose`、`applyNormalCrates`、`startBoxSwipe`、`updateBoxTransition`、`detachIncomingCore`、`finalizeBoxTransition`、`finishBackgroundReveals` |
| 输入 | `onPointerDown / Move / Up / Cancel`、`onWheel`、`onTap`、`sideCrateDirection`、`onKeyDown` |
| 首页转场 | `HOME_*` 常量、`homeCratePoses`、`homeBasePose`、`syncCrateStageToCamera`、`setCrateShellScaleX / ScaleY / OffsetY / Tilt`、`setCrateContactShadow`、`crateProjectionTexture`（`投影.png`）、`getCrateContactShadowTexture`（fallback）、`setCrateVeilMix`、`setCrateOverlayMix`、`isHomeCrateTap`、`slideToHome`、`snapToHome`、`exitHome`、`enterHome`（旧版）、`window.coverflow.initialHome`、`updateHomeTransition`、`stageSnap`、`HOME_CAPTIONS`、`buildHomeCaptionAvatars`、`setHomeCaption`、`#headerBack` → `window.coverflow.back()`、首页轮播 `homeGesture`、`homeCarouselPoseAt`、`applyHomeCarouselPosition`、`setCrateContactShadowBlend`、`startHomeSettle`、`updateHomeCarousel`、`finalizeHomeCarousel` |
| 每帧渲染循环 | `init()` 内 `render(now)`：`homeTransition` 分支 / 静态 `home` 分支 / `boxTransition` 分支 / `updateShelf` 分支 + `extraReveal` / `crateReveal` 后台淡入 + `renderer.render` |
