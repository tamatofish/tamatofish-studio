'use client';

import { useEffect, useRef, useState } from 'react';

// ============ 射手座 ============
type Star = { x: number; y: number; mag: number };

const SAGITTARIUS_STARS: Star[] = [
  { x: 0.44, y: 0.64, mag: 1.00 }, { x: 0.48, y: 0.50, mag: 0.90 },
  { x: 0.52, y: 0.36, mag: 0.82 }, { x: 0.29, y: 0.76, mag: 0.76 },
  { x: 0.72, y: 0.60, mag: 0.84 }, { x: 0.62, y: 0.42, mag: 0.96 },
  { x: 0.77, y: 0.46, mag: 0.70 }, { x: 0.57, y: 0.56, mag: 0.72 },
  { x: 0.40, y: 0.38, mag: 0.66 }, { x: 0.32, y: 0.52, mag: 0.54 },
  { x: 0.58, y: 0.14, mag: 0.46 }, { x: 0.22, y: 0.34, mag: 0.40 },
];

const SAGITTARIUS_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 8], [8, 9], [9, 0],
  [8, 7], [7, 2], [0, 3], [3, 11], [11, 8],
  [0, 4], [4, 7], [7, 5], [5, 6], [6, 4], [2, 10],
];

// ============ 十二月十七日的冬夜星空 ============
// 以北纬 35°、东经 120°、12 月 17 日午夜为参照：
// 除射手座外，冬季星空里还能看到猎户、金牛、御夫、双子、大犬、小犬、仙后、狮子与大熊座。
type WinterGroupKey =
  | 'orion' | 'taurus' | 'auriga' | 'cma' | 'cmi'
  | 'gemini' | 'cassiopeia' | 'leo' | 'uma';

interface WinterStarDef { name: string; ra: number; dec: number; mag: number; }
interface WinterGroupDef { key: WinterGroupKey; name: string; stars: WinterStarDef[]; edges: Array<[number, number]>; }

const WINTER_GROUPS: WinterGroupDef[] = [
  {
    key: 'orion', name: '猎户座',
    stars: [
      { name: '参宿四', ra: 5.919, dec: 7.407, mag: 0.42 },
      { name: '参宿五', ra: 5.418, dec: 6.35, mag: 1.64 },
      { name: '参宿一', ra: 5.679, dec: -1.943, mag: 1.77 },
      { name: '参宿二', ra: 5.604, dec: -1.202, mag: 1.69 },
      { name: '参宿三', ra: 5.533, dec: -0.299, mag: 2.23 },
      { name: '参宿六', ra: 5.796, dec: -9.67, mag: 2.06 },
      { name: '参宿七', ra: 5.242, dec: -8.202, mag: 0.13 },
      { name: '觜宿一', ra: 5.586, dec: 9.934, mag: 3.39 },
    ],
    edges: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [7, 0], [7, 1]],
  },
  {
    key: 'taurus', name: '金牛座',
    stars: [
      { name: '毕宿五', ra: 4.599, dec: 16.509, mag: 0.85 },
      { name: '五车五', ra: 5.438, dec: 28.607, mag: 1.65 },
      { name: '天关', ra: 5.627, dec: 21.143, mag: 3.0 },
      { name: '毕宿一', ra: 4.478, dec: 19.18, mag: 3.53 },
      { name: '毕宿四', ra: 4.33, dec: 15.627, mag: 3.65 },
      { name: '毕宿三', ra: 4.382, dec: 17.542, mag: 3.76 },
      { name: '毕宿六', ra: 4.479, dec: 15.871, mag: 3.4 },
      { name: '昴宿六', ra: 3.791, dec: 24.105, mag: 2.87 },
      { name: '昴宿七', ra: 3.819, dec: 24.053, mag: 3.63 },
      { name: '昴宿一', ra: 3.747, dec: 24.113, mag: 3.7 },
      { name: '昴宿四', ra: 3.763, dec: 24.367, mag: 3.87 },
      { name: '昴宿五', ra: 3.772, dec: 23.948, mag: 4.18 },
    ],
    edges: [[0, 1], [0, 2], [0, 4], [4, 5], [5, 6], [6, 3], [3, 0]],
  },
  {
    key: 'auriga', name: '御夫座',
    stars: [
      { name: '五车二', ra: 5.278, dec: 45.998, mag: 0.08 },
      { name: '五车三', ra: 5.992, dec: 44.947, mag: 1.9 },
      { name: '五车四', ra: 5.995, dec: 37.213, mag: 2.65 },
      { name: '五车五', ra: 5.438, dec: 28.607, mag: 1.65 },
      { name: '五车一', ra: 4.95, dec: 33.166, mag: 2.69 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
  },
  {
    key: 'cma', name: '大犬座',
    stars: [
      { name: '天狼星', ra: 6.752, dec: -16.716, mag: -1.46 },
      { name: '军市一', ra: 6.378, dec: -17.956, mag: 1.98 },
      { name: '弧矢一', ra: 7.14, dec: -26.393, mag: 1.83 },
      { name: '弧矢七', ra: 6.977, dec: -28.972, mag: 1.5 },
      { name: '弧矢二', ra: 7.402, dec: -29.303, mag: 2.45 },
      { name: '军市增三', ra: 6.338, dec: -30.063, mag: 3.02 },
    ],
    edges: [[0, 1], [0, 2], [2, 3], [3, 5], [3, 4], [2, 4]],
  },
  {
    key: 'cmi', name: '小犬座',
    stars: [
      { name: '南河三', ra: 7.655, dec: 5.225, mag: 0.34 },
      { name: '南河二', ra: 7.453, dec: 8.289, mag: 2.89 },
    ],
    edges: [[0, 1]],
  },
  {
    key: 'gemini', name: '双子座',
    stars: [
      { name: '北河二', ra: 7.577, dec: 31.888, mag: 1.58 },
      { name: '北河三', ra: 7.755, dec: 28.026, mag: 1.14 },
      { name: '井宿三', ra: 6.629, dec: 16.399, mag: 1.93 },
      { name: '井宿一', ra: 7.335, dec: 21.982, mag: 2.0 },
      { name: '北河一', ra: 6.732, dec: 25.131, mag: 2.98 },
      { name: '井宿二', ra: 6.383, dec: 22.514, mag: 2.87 },
      { name: '井宿增一', ra: 6.248, dec: 22.507, mag: 3.31 },
    ],
    edges: [[0, 1], [0, 4], [4, 5], [5, 6], [1, 3], [3, 2]],
  },
  {
    key: 'cassiopeia', name: '仙后座',
    stars: [
      { name: '王良一', ra: 0.153, dec: 59.15, mag: 2.28 },
      { name: '王良四', ra: 0.675, dec: 56.537, mag: 2.24 },
      { name: '策', ra: 0.945, dec: 60.717, mag: 2.47 },
      { name: '阁道三', ra: 1.43, dec: 60.235, mag: 2.68 },
      { name: '阁道二', ra: 1.906, dec: 63.67, mag: 3.35 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    key: 'leo', name: '狮子座',
    stars: [
      { name: '轩辕十四', ra: 10.14, dec: 11.97, mag: 1.36 },
      { name: '轩辕十二', ra: 10.33, dec: 19.84, mag: 2.08 },
      { name: '五帝座一', ra: 11.82, dec: 14.57, mag: 2.14 },
      { name: '西上相', ra: 11.235, dec: 20.52, mag: 2.56 },
      { name: '轩辕十一', ra: 9.765, dec: 23.77, mag: 2.98 },
      { name: '轩辕十三', ra: 9.88, dec: 26.0, mag: 3.88 },
      { name: '轩辕九', ra: 10.122, dec: 16.76, mag: 3.48 },
    ],
    edges: [[5, 4], [4, 1], [1, 6], [6, 0], [1, 3], [3, 2], [2, 0]],
  },
  {
    key: 'uma', name: '大熊座',
    stars: [
      { name: '天枢', ra: 11.03, dec: 61.75, mag: 1.79 },
      { name: '天璇', ra: 11.03, dec: 56.38, mag: 2.37 },
      { name: '天玑', ra: 11.897, dec: 53.69, mag: 2.44 },
      { name: '天权', ra: 12.257, dec: 57.03, mag: 3.31 },
      { name: '玉衡', ra: 12.9, dec: 55.96, mag: 1.77 },
      { name: '开阳', ra: 13.4, dec: 54.925, mag: 2.27 },
      { name: '摇光', ra: 13.79, dec: 49.31, mag: 1.86 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]],
  },
];

interface WinterStarShape { x: number; y: number; mag: number; }
interface WinterGroupShape { name: string; stars: WinterStarShape[]; edges: Array<[number, number]>; }

// 将每组的赤经赤纬投影为局部的切平面形状（北朝上、东朝左），归一化到 [-0.5, 0.5]
const WINTER_SHAPES = new Map<WinterGroupKey, WinterGroupShape>();
for (const group of WINTER_GROUPS) {
  let sinSum = 0, cosSum = 0, decSum = 0;
  for (const star of group.stars) {
    const raRad = star.ra * Math.PI / 12;
    sinSum += Math.sin(raRad);
    cosSum += Math.cos(raRad);
    decSum += star.dec;
  }
  const raMean = (Math.atan2(sinSum, cosSum) * 12 / Math.PI + 24) % 24;
  const decMean = decSum / group.stars.length;
  const cosDec = Math.cos(decMean * Math.PI / 180);
  const raw = group.stars.map((star) => {
    let dra = star.ra - raMean;
    if (dra > 12) dra -= 24;
    if (dra < -12) dra += 24;
    return { x: -(dra * 15 * cosDec), y: -(star.dec - decMean), mag: star.mag };
  });
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of raw) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  const span = Math.max(maxX - minX, maxY - minY, 0.001);
  const cx0 = (minX + maxX) / 2, cy0 = (minY + maxY) / 2;
  WINTER_SHAPES.set(group.key, {
    name: group.name,
    edges: group.edges,
    stars: raw.map((p) => ({ x: (p.x - cx0) / span, y: (p.y - cy0) / span, mag: p.mag })),
  });
}

interface WinterPlacement { key: WinterGroupKey; x: number; y: number; size: number; }

// 三套布局：桌面横向 / 手机横屏 / 竖屏；size 为 min(w, h) 的比例
const WINTER_LAYOUT_WIDE: WinterPlacement[] = [
  { key: 'orion', x: 0.165, y: 0.36, size: 0.29 },
  { key: 'taurus', x: 0.066, y: 0.16, size: 0.225 },
  { key: 'auriga', x: 0.29, y: 0.085, size: 0.2 },
  { key: 'cma', x: 0.075, y: 0.72, size: 0.225 },
  { key: 'cmi', x: 0.32, y: 0.575, size: 0.13 },
  { key: 'gemini', x: 0.82, y: 0.23, size: 0.25 },
  { key: 'cassiopeia', x: 0.745, y: 0.075, size: 0.155 },
  { key: 'leo', x: 0.885, y: 0.55, size: 0.235 },
  { key: 'uma', x: 0.875, y: 0.79, size: 0.225 },
];

const WINTER_LAYOUT_SHORT: WinterPlacement[] = [
  { key: 'taurus', x: 0.066, y: 0.14, size: 0.22 },
  { key: 'auriga', x: 0.3, y: 0.105, size: 0.17 },
  { key: 'orion', x: 0.17, y: 0.41, size: 0.34 },
  { key: 'cma', x: 0.07, y: 0.79, size: 0.24 },
  { key: 'cmi', x: 0.32, y: 0.56, size: 0.13 },
  { key: 'cassiopeia', x: 0.72, y: 0.1, size: 0.15 },
  { key: 'gemini', x: 0.86, y: 0.2, size: 0.28 },
  { key: 'leo', x: 0.88, y: 0.58, size: 0.25 },
];

const WINTER_LAYOUT_TALL: WinterPlacement[] = [
  { key: 'cassiopeia', x: 0.52, y: 0.072, size: 0.22 },
  { key: 'taurus', x: 0.2, y: 0.108, size: 0.3 },
  { key: 'auriga', x: 0.81, y: 0.098, size: 0.26 },
  { key: 'orion', x: 0.27, y: 0.295, size: 0.42 },
  { key: 'gemini', x: 0.76, y: 0.285, size: 0.34 },
  { key: 'cma', x: 0.2, y: 0.515, size: 0.34 },
  { key: 'cmi', x: 0.72, y: 0.46, size: 0.17 },
];


// ============ 地球遮罩 ============
const EARTH_MASK_ROWS: string[] = ["ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffff27ffffffffffffff","ffffffffffffffffffff80a00003fc7fffffffff","fffffffffffcffffff0001000000003fffffffff","fffffffffff003fffe000000000001fffc07ffff","c30ffffffefc01fffc00000000800ffff98000ff","0000004ffeff007ffc0000000003ffffffffe400","81ffc7fecfb3c07fc00000f8001b7dffffffffff","f0fd7f9fffe1f07f00000300017ff0ffffffffff","005fff8fff20e07c018004000003c00fe3fffffe","01fff7b0fc02003800001c00000000000007fc78","00a038009c038000000010000000000000060000","000007808403f00000000000040000007fc00100","000002000000780000000020df9ff0007c100200","00000017c020000000010df7fffffc0840000000","0000004ff800000000007ffffffffbfd3c800000","00000037f80000000000ffdfffffffffff000000","0000003ffc0000000000f9d87fffffffffb00000","0000003fff0000000000e4f019ffffffff000000","0000007fff200000000f82701dfffffffe000000","0000007fffe00000000f004ffcfffffff8000000","0000003fffc00000000e780ffcfffffff8000000","0000001ffd8800000007f800fffffffff8000000","0000000ffd200000000ffe61fffffffefc000000","0000000ffc000000001fffffffffffff3c000000","00000007f8000000003ffffffdffffff40000000","00000000f8000000007ffffefeffffff00000000","0000000070000000007fffff7fc3ffffe0000000","000000003000000000ffffffffc1fe7e00000000","000000001800000000ffffffbfc0fc3e00000000","0000000009000000007fffffdf80703e00000000","000000000040000000fffffffe00700f00000000","0000000000200000007ffffff000300300000000","000000000001c000003ffffffe00200000000000","000000000003f800001fff87fc00000000000000","000000000003c400000e3e03fc00000000000000","0000000000038c0000000603f800000000000000","000000000006004000000401f000000000000000","000000000004000000000205e000000000000000","000000000000001000000707c000000000000000","000000000008003f000003bf8000000000020000","000000000004007f000003ff8000000000000000","000000000006003f000003ffc000000000000000","000000000002037e000003fec000000000100000","00000000000387fc000007ffc400000000f10000","000000000000ebfc000007ff8c00000001fd8000","0000000000007bfc000007fe0c00000003ff8000","0000000000007ffc000003fe180000001fffc000","0000000000007fe0000003fe180000003fffe000","000000000000ff80000003fe000000003ffff000","000000000000ffc0000001fc000000001ffff000","000000000000ff80000000f8000000001ffff000","000000000000ff00000000f0000000000e1fe000","000000000000fe0000000000000000000003e000","000000000000fc00000000000000000000018000","000000000000f000000000000000000000000000","000000000000e000000000000000000000000000","000000000000e000000000000000000000000010","000000000001c000000000000000000000000000","000000000001c000000000000000000000000000","0000000000018000000000000000000000000000","0000000000008000000000000000000000000000","0000000000000000000000000000000000000000","0000000000000004000800000000000000000000","0000000000000000e33000000000000c00000000","0000000000000007ffc0600000000bff00000000","0107f000000000ffff00f00f93403fff01800000","ffffff8007ecfcffdf00f93fffffffff67fbfff3","ffffffffffffffff7fbfffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","fffffffffffffcffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff","ffffffffffffffffffffffffffffffffffffffff"];

function decodeMask(rows: string[], width: number, height: number): Uint8Array {
  const out = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    const row = rows[y] || '';
    for (let x = 0; x < width; x++) {
      const nibble = parseInt(row[Math.floor(x / 4)] || '0', 16);
      out[y * width + x] = (nibble >> (3 - (x % 4))) & 1;
    }
  }
  return out;
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const smoothstep = (x: number) => {
  const c = clamp(x, 0, 1);
  return c * c * (3 - 2 * c);
};

// ============ 天文计算 ============
function toJulianDay(date: Date): number {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate() + date.getUTCHours() / 24 + date.getUTCMinutes() / 1440 + date.getUTCSeconds() / 86400;
  let Y = y, M = m;
  if (M <= 2) { Y -= 1; M += 12; }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + d + B - 1524.5;
}

function gmst(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const g = 280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * T * T - T * T * T / 38710000;
  return ((g % 360) + 360) % 360;
}

const START_TIME = new Date(2008, 11, 17, 0, 0, 0).getTime();
const TIME_SCALE = 1;

interface EarthPt { x: number; y: number; z: number; a: number; size: number; land: boolean; tw: number; }
interface Dust { x: number; y: number; z: number; vx: number; vy: number; r: number; a: number; tw: number; }
interface StaticPt { x: number; y: number; a: number; s: number; tw: number; warm: boolean; }
interface DecorStar {
  x: number; y: number; r: number; a: number;
  tw: number; twSpeed: number; layer: number;
  vx: number; vy: number;
}
interface StarPt {
  ux: number; uy: number; uz: number;
  orbitR: number; orbitAngle: number; orbitSpeed: number;
  orbitTilt: number; orbitPhase: number;
  phase: number; amp: number; freq: number;
  tw: number; r: number; a: number; size: number; seed: number;
}
interface StarOrb { pts: StarPt[]; rot: number; }
interface StarDrift { vx: number; vy: number; phase: number; orbitR: number; orbitSpeed: number; }

function formatSimTime(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const da = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${y}-${mo}-${da} ${hh}:${mm}:${ss}`;
}

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

function isLowEnd(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as NavigatorWithMemory;
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 4;
  return cores <= 4 || mem <= 2;
}

function makeGlowSprite(size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const g = c.getContext('2d')!;
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(255,255,252,0.85)');
  grad.addColorStop(0.22, 'rgba(226,228,224,0.28)');
  grad.addColorStop(1, 'rgba(210,212,210,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function StarsPage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [entered, setEntered] = useState(false);
  const [chartMode, setChartMode] = useState(false);
  const [simTimeText, setSimTimeText] = useState('');

  const enteredRef = useRef(false);
  const chartRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const simTimeRef = useRef(START_TIME);

  useEffect(() => { enteredRef.current = entered; }, [entered]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('scene') === '1') {
      enteredRef.current = true;
      setEntered(true);
    }
  }, []);

  useEffect(() => {
    const update = () => {
      setSimTimeText(formatSimTime(simTimeRef.current));
    };
    update();
    const id = setInterval(update, 200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowEnd = isLowEnd();
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const PERF = reduced ? 0.4 : lowEnd ? 0.7 : coarse ? 0.85 : 1;

    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, running = false;
    let enterProgress = enteredRef.current ? 1 : 0;
    let chartBlend = 0;
    let lastNow = 0;

    // 视角切换动画（地球 <-> 星图）：from/to 由缓动曲线驱动，拖动时则跟手
    type ChartTween = { active: boolean; from: number; to: number; start: number; duration: number };
    let chartTween: ChartTween = { active: false, from: 0, to: 0, start: 0, duration: 0 };

    const CLUSTER_ORBIT_TILT = 0.35;
    const SAG_RA_HOURS = 19.0;
    const STAR_ROT_SPEED = 0.00025;
    const INITIAL_LST = ((gmst(toJulianDay(new Date(START_TIME))) + 120) % 360 + 360) % 360;

    const glowSprite = makeGlowSprite(96);
    const glowSpriteSmall = makeGlowSprite(48);

    const MW = 160, MH = 80;
    const mask = decodeMask(EARTH_MASK_ROWS, MW, MH);

    const earthPts: EarthPt[] = [];
    const buildEarth = () => {
      earthPts.length = 0;
      const latSteps = Math.round(100 * PERF);
      for (let iy = 0; iy < latSteps; iy++) {
        const v = (iy + 0.5) / latSteps;
        const lat = v * Math.PI - Math.PI / 2;
        const cosLat = Math.cos(lat), sinLat = Math.sin(lat);
        const rowCount = Math.max(8, Math.round(180 * cosLat * PERF));
        for (let ix = 0; ix < rowCount; ix++) {
          const u = ix / rowCount;
          const lon = u * Math.PI * 2;
          const mx = Math.floor(u * MW) % MW;
          const my = Math.min(MH - 1, Math.floor(v * MH));
          const land = mask[my * MW + mx] === 1;
          if (!land && Math.random() < 0.97) continue;
          if (land && Math.random() < 0.18) continue;
          earthPts.push({
            x: cosLat * Math.cos(lon), y: sinLat, z: cosLat * Math.sin(lon),
            a: land ? 0.42 + Math.random() * 0.52 : 0.05 + Math.random() * 0.09,
            size: land ? 1.0 + Math.random() * 1.2 : 0.5 + Math.random() * 0.4,
            land, tw: Math.random() * Math.PI * 2,
          });
        }
      }
      const extra = Math.round(800 * PERF);
      for (let i = 0; i < extra; i++) {
        const y = Math.random() * 2 - 1;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const lon = Math.random() * Math.PI * 2;
        const u = lon / (Math.PI * 2);
        const v = (y + 1) / 2;
        if (mask[Math.min(MH - 1, Math.floor(v * MH)) * MW + (Math.floor(u * MW) % MW)] !== 1) continue;
        earthPts.push({
          x: r * Math.cos(lon), y, z: r * Math.sin(lon),
          a: 0.55 + Math.random() * 0.42, size: 1.0 + Math.random() * 1.2,
          land: true, tw: Math.random() * Math.PI * 2,
        });
      }
    };
    buildEarth();

    const starOrbs: StarOrb[] = SAGITTARIUS_STARS.map((st, si) => {
      const count = Math.round((40 + st.mag * 60) * PERF);
      const pts: StarPt[] = [];
      for (let i = 0; i < count; i++) {
        const seed = (i * 0.61803398875) % 1;
        const y = 1 - (i / Math.max(1, count - 1)) * 2;
        const rad = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = i * 2.399963229728653;
        const isOrbiter = i % 3 === 0;
        const orbitR = isOrbiter ? 0.9 + Math.random() * 1.3 : 0.55 + seed * 1.0;
        pts.push({
          ux: Math.cos(theta) * rad, uy: y, uz: Math.sin(theta) * rad,
          orbitR, orbitAngle: Math.random() * Math.PI * 2,
          orbitSpeed: (0.00025 + Math.random() * 0.0006) * (Math.random() < 0.5 ? 1 : -1),
          orbitTilt: (Math.random() - 0.5) * 1.4,
          orbitPhase: Math.random() * Math.PI * 2,
          phase: Math.random() * Math.PI * 2,
          amp: 1.2 + Math.random() * 2.2,
          freq: 0.0003 + Math.random() * 0.0006,
          tw: Math.random() * Math.PI * 2,
          r: (0.55 + seed * 1.35) * (0.5 + st.mag * 0.85),
          a: 0.18 + seed * 0.72,
          size: 0.7 + seed * 1.1,
          seed,
        });
      }
      return { pts, rot: si * 0.7 };
    });

    const starDrift: StarDrift[] = SAGITTARIUS_STARS.map((st) => ({
      vx: (Math.random() - 0.5) * 0.05, vy: (Math.random() - 0.5) * 0.05,
      phase: Math.random() * Math.PI * 2,
      orbitR: 8 + st.mag * 12,
      orbitSpeed: (0.0002 + Math.random() * 0.0002) * (Math.random() < 0.5 ? 1 : -1),
    }));

    const dust: Dust[] = [];
    const buildDust = () => {
      dust.length = 0;
      const count = Math.floor(Math.min(1400, Math.max(500, (w * h) / 900)) * PERF);
      for (let i = 0; i < count; i++) {
        dust.push({
          x: Math.random() * w, y: Math.random() * h, z: Math.random(),
          vx: (Math.random() - 0.5) * 0.16, vy: -0.04 - Math.random() * 0.14,
          r: 0.5 + Math.random() * 1.2, a: 0.06 + Math.random() * 0.26,
          tw: Math.random() * Math.PI * 2,
        });
      }
    };

    const field: StaticPt[] = [];
    const buildField = () => {
      field.length = 0;
      const count = Math.floor(Math.min(1000, Math.max(400, (w * h) / 1300)) * PERF);
      for (let i = 0; i < count; i++) {
        field.push({
          x: Math.random(), y: Math.random(),
          a: 0.08 + Math.random() * 0.36, s: 0.5 + Math.random() * 1.0,
          tw: Math.random() * Math.PI * 2, warm: i % 29 === 0,
        });
      }
    };

    const decorStars: DecorStar[] = [];
    const buildDecorStars = () => {
      decorStars.length = 0;
      const count = Math.floor(Math.min(1600, Math.max(700, (w * h) / 900)) * PERF);
      for (let i = 0; i < count; i++) {
        const layer = i % 3;
        decorStars.push({
          x: Math.random(), y: Math.random(),
          r: layer === 0 ? 0.45 + Math.random() * 0.5
            : layer === 1 ? 0.7 + Math.random() * 0.8
            : 1.0 + Math.random() * 1.1,
          a: (layer === 0 ? 0.10 + Math.random() * 0.20
            : layer === 1 ? 0.16 + Math.random() * 0.28
            : 0.22 + Math.random() * 0.34),
          tw: Math.random() * Math.PI * 2,
          twSpeed: 0.0006 + Math.random() * 0.0018,
          layer,
          vx: (Math.random() - 0.5) * (layer === 2 ? 0.06 : 0.025),
          vy: (Math.random() - 0.5) * (layer === 2 ? 0.06 : 0.025),
        });
      }
    };

    const computeDpr = (width: number, height: number) => {
      let next = Math.min(window.devicePixelRatio || 1, 2);
      // 限制画布总像素量，高 DPR 大屏与手机上兼顾清晰度和帧率
      while (width * height * next * next > 4_200_000 && next > 1) next -= 0.25;
      return Math.max(1, next);
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const nw = Math.max(1, Math.round(rect.width));
      const nh = Math.max(1, Math.round(rect.height));
      const ndpr = computeDpr(nw, nh);
      if (nw === w && nh === h && ndpr === dpr) return;
      w = nw; h = nh; dpr = ndpr;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDust();
      buildField();
      buildDecorStars();
    };

    let resizeRaf = 0;
    const scheduleResize = () => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        resize();
      });
    };
    const orientationTimers: number[] = [];
    const onOrientation = () => {
      orientationTimers.push(window.setTimeout(resize, 60), window.setTimeout(resize, 320));
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = wrap.getBoundingClientRect();
      const p = pointerRef.current;
      p.tx = clamp((clientX - rect.left - w / 2) / (w * 0.5), -1.5, 1.5);
      p.ty = clamp((clientY - rect.top - h / 2) / (h * 0.5), -1.5, 1.5);
    };
    // ---- 视角切换：缓动 tween / 跟手拖动共用 ----
    const syncChartMode = (v: number) => setChartMode(v > 0.5);

    const startChartTween = (to: number, duration = 900) => {
      const target = clamp(to, 0, 1);
      const dist = Math.abs(target - chartBlend);
      if (reduced || dist < 0.002) {
        chartTween.active = false;
        chartBlend = target;
        chartRef.current = target;
        syncChartMode(target);
        return;
      }
      chartTween = {
        active: true,
        from: chartBlend,
        to: target,
        start: t,
        duration: Math.max(300, duration * (0.62 + 0.38 * Math.min(1, dist))),
      };
      chartRef.current = target;
      syncChartMode(target);
    };

    const cancelChartTween = () => {
      chartTween.active = false;
      chartRef.current = chartBlend;
    };

    const setChartValue = (v: number) => {
      const n = clamp(v, 0, 1);
      chartRef.current = n;
      syncChartMode(n);
    };

    let wheelAccum = 0;
    const onWheel = (e: WheelEvent) => {
      if (!enteredRef.current) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaMode === 2 ? e.deltaY * h : e.deltaY;
      if (Math.abs(delta) < 0.5) return;
      const intent = chartTween.active ? chartTween.to : chartRef.current;
      if (delta > 0) {
        if (intent >= 0.5) { wheelAccum = 0; return; }
        wheelAccum = Math.max(0, wheelAccum) + delta;
        if (wheelAccum > 18) { wheelAccum = 0; startChartTween(1, 1100); }
      } else {
        if (intent <= 0.5) { wheelAccum = 0; return; }
        wheelAccum = Math.max(0, wheelAccum) - delta;
        if (wheelAccum > 18) { wheelAccum = 0; startChartTween(0, 1100); }
      }
    };

    // ---- 手指与鼠标拖动（鼠标模拟手指）----
    type DragState = {
      id: number; startX: number; startY: number;
      lastY: number; lastT: number;
      base: number; velocity: number; active: boolean;
    };
    let touchDrag: DragState | null = null;
    let mouseDrag: DragState | null = null;

    const findTouch = (list: TouchList, id: number): Touch | null => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].identifier === id) return list[i];
      }
      return null;
    };

    const beginDrag = (id: number, clientX: number, clientY: number): DragState => ({
      id, startX: clientX, startY: clientY,
      lastY: clientY, lastT: performance.now(),
      base: chartBlend, velocity: 0, active: false,
    });

    const moveDrag = (
      d: DragState, clientX: number, clientY: number, e: Event
    ): 'inactive' | 'cancelled' | 'moved' => {
      const dy = d.startY - clientY;
      const dx = clientX - d.startX;
      if (!d.active) {
        if (Math.abs(dy) < 8) return 'inactive';
        // 明显横向滑动不抢手势，纵向拖动才触发视角滑动
        if (Math.abs(dx) > Math.abs(dy) * 1.25) return 'cancelled';
        cancelChartTween();
        d.base = chartBlend;
        d.active = true;
      }
      if (e.cancelable) e.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - d.lastT);
      const v = (d.lastY - clientY) / dt;
      d.velocity = d.velocity * 0.55 + v * 0.45;
      d.lastY = clientY;
      d.lastT = now;
      const span = Math.max(150, h * 0.62);
      setChartValue(d.base + dy / span);
      return 'moved';
    };

    const dragTarget = (d: DragState, endY: number): number => {
      const dy = d.startY - endY;
      const threshold = Math.min(64, h * 0.16);
      if (dy > threshold || d.velocity > 0.32) return 1;
      if (dy < -threshold || d.velocity < -0.32) return 0;
      return chartRef.current > 0.5 ? 1 : 0;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      touchDrag = null;
      if (!enteredRef.current || e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchDrag = beginDrag(touch.identifier, touch.clientX, touch.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      if (!touchDrag || !enteredRef.current) return;
      const touch = findTouch(e.touches, touchDrag.id);
      if (!touch) return;
      const res = moveDrag(touchDrag, touch.clientX, touch.clientY, e);
      if (res === 'cancelled') touchDrag = null;
    };

    const finishTouch = (e: TouchEvent) => {
      if (!touchDrag) return;
      const d = touchDrag;
      const stillHere = findTouch(e.touches, d.id);
      if (stillHere && e.type !== 'touchcancel') return;
      const endTouch = findTouch(e.changedTouches, d.id);
      const endY = endTouch ? endTouch.clientY : d.lastY;
      touchDrag = null;
      if (!d.active || !enteredRef.current) return;
      if (e.cancelable) e.preventDefault();
      if (e.type === 'touchcancel') {
        startChartTween(chartRef.current > 0.5 ? 1 : 0, 620);
        return;
      }
      startChartTween(dragTarget(d, endY), 880);
    };

    const onMouseDown = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (!enteredRef.current || e.button !== 0) return;
      mouseDrag = beginDrag(0, e.clientX, e.clientY);
      canvas.style.cursor = 'grabbing';
    };

    const finishMouseDrag = (e?: MouseEvent) => {
      if (!mouseDrag) return;
      const d = mouseDrag;
      mouseDrag = null;
      canvas.style.cursor = '';
      if (!d.active || !enteredRef.current) return;
      if (e && e.cancelable) e.preventDefault();
      const endY = e ? e.clientY : d.lastY;
      startChartTween(dragTarget(d, endY), 880);
    };

    const onMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (!mouseDrag) return;
      if (!enteredRef.current) { mouseDrag = null; canvas.style.cursor = ''; return; }
      if ((e.buttons & 1) === 0) { finishMouseDrag(e); return; }
      const res = moveDrag(mouseDrag, e.clientX, e.clientY, e);
      if (res === 'cancelled') { mouseDrag = null; canvas.style.cursor = ''; }
    };

    const onMouseUp = (e: MouseEvent) => {
      if (mouseDrag) finishMouseDrag(e);
    };

    const onBlur = () => {
      if (mouseDrag) finishMouseDrag();
      if (touchDrag) {
        const d = touchDrag;
        touchDrag = null;
        if (d.active && enteredRef.current) startChartTween(chartRef.current > 0.5 ? 1 : 0, 620);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (!enteredRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        startChartTween(1, 1100);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        startChartTween(0, 1100);
      }
    };

    const drawDecorStars = (
      parallaxX: number, parallaxY: number, opacity: number,
      clipEarth: { cx: number; cy: number; r: number } | null
    ) => {
      if (clipEarth) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.arc(clipEarth.cx, clipEarth.cy, clipEarth.r * 1.02, 0, Math.PI * 2, true);
        ctx.clip();
      }

      ctx.fillStyle = 'rgb(232,234,230)';
      for (let i = 0; i < decorStars.length; i++) {
        const s = decorStars[i];
        s.x += s.vx / Math.max(w, 1);
        s.y += s.vy / Math.max(h, 1);
        if (s.x < 0) s.x += 1;
        if (s.x > 1) s.x -= 1;
        if (s.y < 0) s.y += 1;
        if (s.y > 1) s.y -= 1;

        const tw = 0.55 + Math.sin(t * s.twSpeed + s.tw) * 0.45;
        const a = s.a * tw * opacity;
        if (a < 0.015) continue;
        const px = s.x * w + parallaxX * (s.layer + 1) * 10;
        const py = s.y * h + parallaxY * (s.layer + 1) * 8;
        ctx.globalAlpha = a;
        if (s.layer === 2) {
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(px, py, s.r * 1.4, s.r * 1.4);
        }
      }
      ctx.globalAlpha = 1;

      if (clipEarth) ctx.restore();
    };

    const drawDust = (parallaxX: number, parallaxY: number, opacity: number) => {
      ctx.fillStyle = 'rgb(224,225,221)';
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx + Math.sin(t * 0.0003 + d.tw) * 0.06;
        d.y += d.vy + Math.cos(t * 0.0002 + d.tw) * 0.03;
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;
        const a = d.a * (0.55 + Math.sin(t * 0.0009 + d.tw) * 0.45) * opacity;
        if (a < 0.012) continue;
        ctx.globalAlpha = a;
        ctx.fillRect(d.x + parallaxX * (8 + d.z * 24), d.y + parallaxY * (8 + d.z * 24), d.r, d.r);
      }
      ctx.globalAlpha = 1;
    };

    const drawEntry = (cx: number, cy: number, alpha: number) => {
      const p = pointerRef.current;
      const ex = cx + p.x * 12, ey = cy + p.y * 8;
      const base = Math.min(w, h);

      const glow = ctx.createRadialGradient(ex, ey, 0, ex, ey, base * 0.55);
      glow.addColorStop(0, `rgba(235,235,230,${(0.10 * alpha).toFixed(4)})`);
      glow.addColorStop(0.4, `rgba(190,192,188,${(0.035 * alpha).toFixed(4)})`);
      glow.addColorStop(1, 'rgba(180,182,180,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(ex, ey, base * 0.55, 0, Math.PI * 2); ctx.fill();

      const rings = [
        { rx: base * 0.16, ry: base * 0.068, n: Math.round(400 * PERF), a: 0.30 },
        { rx: base * 0.27, ry: base * 0.115, n: Math.round(600 * PERF), a: 0.14 },
        { rx: base * 0.40, ry: base * 0.170, n: Math.round(800 * PERF), a: 0.06 },
      ];
      ctx.fillStyle = 'rgb(228,229,225)';
      for (let ri = 0; ri < rings.length; ri++) {
        const rg = rings[ri];
        for (let i = 0; i < rg.n; i++) {
          const seed = (i * 0.61803398875) % 1;
          const a0 = (i / rg.n) * Math.PI * 2 + t * (ri % 2 === 0 ? 0.00006 : -0.00004);
          const spread = (seed - 0.5) * (16 + ri * 18);
          const bx = ex + Math.cos(a0) * (rg.rx + spread);
          const by = ey + Math.sin(a0) * (rg.ry + spread * 0.42);
          const a = rg.a * (0.45 + seed * 0.6) * alpha;
          if (a < 0.012) continue;
          ctx.globalAlpha = a;
          const s = 0.6 + seed * 0.9;
          ctx.fillRect(bx, by, s, s);
        }
      }
      ctx.globalAlpha = 1;

      const swirl = Math.floor(Math.min(700, Math.max(300, (w * h) / 1600)) * PERF);
      ctx.fillStyle = 'rgb(218,219,215)';
      for (let i = 0; i < swirl; i++) {
        const seed = (i * 0.61803398875) % 1;
        const drift = (seed + t * 0.000016 * (0.5 + (i % 7) * 0.08)) % 1;
        const rad = base * (0.05 + Math.pow(drift, 0.85) * 0.85);
        const ang = seed * Math.PI * 2 + drift * 0.65;
        const x = ex + Math.cos(ang) * rad * 1.2 + p.x * 10;
        const y = ey + Math.sin(ang) * rad * 0.95 + p.y * 8;
        const a = (0.03 + (1 - Math.abs(drift - 0.42)) * 0.14) * alpha;
        if (a < 0.01) continue;
        ctx.globalAlpha = a;
        const s = 0.5 + drift * 0.85;
        ctx.fillRect(x, y, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const drawEarth = (cx: number, cy: number, radius: number, rotY: number, rotX: number) => {
      const body = ctx.createRadialGradient(cx - radius * 0.25, cy - radius * 0.25, radius * 0.05, cx, cy, radius * 1.02);
      body.addColorStop(0, 'rgba(18,20,22,0.98)');
      body.addColorStop(0.75, 'rgba(9,10,12,0.99)');
      body.addColorStop(1, 'rgba(5,6,8,1)');
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();

      const halo = ctx.createRadialGradient(cx, cy, radius * 0.86, cx, cy, radius * 1.28);
      halo.addColorStop(0, 'rgba(200,206,208,0)');
      halo.addColorStop(0.42, 'rgba(200,206,208,0.055)');
      halo.addColorStop(1, 'rgba(200,206,208,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2); ctx.fill();

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const lx = -0.48, ly = -0.30, lz = 0.82;

      let curBin = -1;
      for (let i = 0; i < earthPts.length; i++) {
        const pt = earthPts[i];
        const x = pt.x * cosY + pt.z * sinY;
        const z0 = -pt.x * sinY + pt.z * cosY;
        const y = pt.y * cosX - z0 * sinX;
        const z = pt.y * sinX + z0 * cosX;
        if (z < -0.06) continue;
        const sx = cx + x * radius, sy = cy + y * radius;
        const depth = (z + 1) / 2;
        const lit = clamp(x * lx + y * ly + z * lz, 0, 1);
        const tw = 0.82 + Math.sin(t * 0.001 + pt.tw) * 0.18;
        const a = pt.a * (0.20 + depth * 0.80) * (0.22 + lit * 0.95) * tw;
        if (a < 0.03) continue;
        const v = clamp(Math.round(150 + lit * 92 + (pt.land ? 12 : -24)), 0, 255);
        const bin = v > 220 ? 2 : v > 170 ? 1 : 0;
        if (bin !== curBin) {
          curBin = bin;
          const gv = bin === 2 ? 235 : bin === 1 ? 195 : 150;
          ctx.fillStyle = `rgb(${gv},${gv},${gv})`;
        }
        const size = pt.size * (0.6 + depth * 0.55);
        ctx.globalAlpha = a;
        ctx.fillRect(sx, sy, size, size);
      }
      ctx.globalAlpha = 1;
    };

    // 十二月十七日可见的冬夜群星：猎户、金牛、御夫、双子、大犬、小犬、仙后、狮子与大熊座
    const drawWinterSky = (
      opacity: number,
      clipEarth: { cx: number; cy: number; r: number } | null
    ) => {
      if (opacity <= 0.01) return;
      const p = pointerRef.current;
      const aspect = w / h;
      const tall = aspect < 1.25;
      const short = aspect > 1.35 && h < 560;
      const placements = short ? WINTER_LAYOUT_SHORT : tall ? WINTER_LAYOUT_TALL : WINTER_LAYOUT_WIDE;
      const unit = Math.min(w, h);

      if (clipEarth) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.arc(clipEarth.cx, clipEarth.cy, clipEarth.r * 1.02, 0, Math.PI * 2, true);
        ctx.clip();
      }

      for (let gi = 0; gi < placements.length; gi++) {
        const pl = placements[gi];
        const shape = WINTER_SHAPES.get(pl.key);
        if (!shape) continue;
        const px = pl.x * w + p.x * (6 + (gi % 3) * 3);
        const py = pl.y * h + p.y * (4 + (gi % 2) * 3);
        const size = pl.size * unit;

        // 星座连线：纤细的灰白尘粒
        ctx.fillStyle = 'rgb(208,212,210)';
        for (let ei = 0; ei < shape.edges.length; ei++) {
          const [ai, bi] = shape.edges[ei];
          const a = shape.stars[ai], b = shape.stars[bi];
          if (!a || !b) continue;
          const ax = px + a.x * size, ay = py + a.y * size;
          const bx = px + b.x * size, by = py + b.y * size;
          const dx = bx - ax, dy = by - ay;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const steps = Math.max(4, Math.min(120, Math.floor(dist / 3.4)));
          for (let q = 0; q <= steps; q++) {
            const w0 = q / steps;
            ctx.globalAlpha = (0.30 + Math.sin(t * 0.0008 + w0 * 6 + ei) * 0.08) * opacity;
            ctx.fillRect(ax + dx * w0, ay + dy * w0, 1, 1);
          }
        }

        // 亮星：微光核 + 周围碎粒，是主星座之外更小的粒子星团
        for (let i = 0; i < shape.stars.length; i++) {
          const st = shape.stars[i];
          const sx = px + st.x * size + Math.sin(t * 0.00021 + i * 1.7 + gi) * 0.9;
          const sy = py + st.y * size + Math.cos(t * 0.00017 + i * 2.3) * 0.7;
          const pulse = 0.82 + Math.sin(t * 0.001 + i * 1.9 + gi) * 0.18;
          const glowR = (5.2 + Math.max(0, 2.35 - st.mag) * 3.5) * pulse;
          ctx.globalAlpha = 0.95 * opacity;
          ctx.drawImage(glowR > 14 ? glowSprite : glowSpriteSmall, sx - glowR, sy - glowR, glowR * 2, glowR * 2);

          const dotR = (0.9 + Math.max(0, 2.2 - st.mag) * 0.62) * pulse;
          ctx.fillStyle = 'rgb(250,250,246)';
          ctx.globalAlpha = 0.95 * opacity;
          ctx.beginPath();
          ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
          ctx.fill();

          if (st.mag < 2.4) {
            ctx.fillStyle = 'rgb(234,236,232)';
            for (let k = 0; k < 7; k++) {
              const ang = k * 2.399963 + i * 1.3 + gi;
              const rr = glowR * (0.38 + ((k * 0.618 + i * 0.27) % 1) * 0.85);
              ctx.globalAlpha = (0.20 + Math.sin(t * 0.0009 + k + i) * 0.07) * opacity;
              ctx.fillRect(sx + Math.cos(ang) * rr, sy + Math.sin(ang) * rr, 1, 1);
            }
          }
        }
      }
      ctx.globalAlpha = 1;
      if (clipEarth) ctx.restore();
    };

    const drawSagittarius = (
      ox: number, oy: number, scale: number, density: number,
      clipEarth: { cx: number; cy: number; r: number } | null
    ) => {
      const p = pointerRef.current;

      if (clipEarth) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.arc(clipEarth.cx, clipEarth.cy, clipEarth.r * 1.02, 0, Math.PI * 2, true);
        ctx.clip();
      }

      const neb = Math.floor(Math.min(1000, Math.max(400, (w * h) / 1300)) * PERF);
      ctx.fillStyle = 'rgb(200,200,200)';
      for (let i = 0; i < neb; i++) {
        const u = (i * 0.61803398875) % 1;
        const v = (((i * 0.7548776662) % 1) - 0.5 + (((i * 0.56984029) % 1) - 0.5)) * 0.5;
        const along = (u - 0.5) * scale * 1.7;
        const across = v * scale * 0.46;
        const nx = along * 0.94 + across * 0.34;
        const ny = -along * 0.34 + across * 0.94;
        const fall = Math.max(0, 1 - Math.abs(v) * 2.5) * Math.max(0, 1 - Math.abs(along) / (scale * 0.9));
        const a = (0.03 + fall * 0.24) * (0.7 + Math.sin(t * 0.0005 + i * 0.08) * 0.3) * density;
        if (a < 0.012) continue;
        ctx.globalAlpha = a;
        const s = 0.6 + fall * 1.0;
        ctx.fillRect(ox + nx + p.x * 6, oy + ny + p.y * 4, s, s);
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgb(226,226,222)';
      for (let i = 0; i < field.length; i++) {
        const s = field[i];
        const x = ox + (s.x - 0.5) * scale * 2.2;
        const y = oy + (s.y - 0.5) * scale * 1.7;
        const a = s.a * (0.6 + Math.sin(t * 0.0011 + s.tw) * 0.4) * density;
        ctx.globalAlpha = a;
        ctx.fillRect(x, y, s.s, s.s);
      }
      ctx.globalAlpha = 1;

      const driftX = Math.sin(t * 0.00013) * scale * 0.018 + Math.cos(t * 0.00007) * scale * 0.01 + p.x * 6;
      const driftY = Math.cos(t * 0.00011) * scale * 0.016 + p.y * 4;
      const breathe = 1 + Math.sin(t * 0.00024) * 0.012;

      // 初始对齐：星座正对地球上方
      const sagHaDeg = ((INITIAL_LST - SAG_RA_HOURS * 15) % 360 + 360) % 360;
      const baseAngle = sagHaDeg * Math.PI / 180;
      const initialOffset = Math.PI / 2;
      const clusterAngle = baseAngle - initialOffset + Math.sin(t * 0.000035) * 0.045;
      const cosA = Math.cos(clusterAngle);
      const sinA = Math.sin(clusterAngle);
      const tiltCos = Math.cos(CLUSTER_ORBIT_TILT);

      // 去掉大幅垂直位移，仅保留极小呼吸感
      const centerShiftY = 0;

      const pts = SAGITTARIUS_STARS.map((s, i) => {
        const d = starDrift[i];
        const rx = (s.x - 0.5) * scale * breathe;
        const ry = (s.y - 0.5) * scale * breathe;
        const rotX = rx * cosA - ry * sinA;
        const rotY = (rx * sinA + ry * cosA) * tiltCos;
        const moveX = d.vx * 120 + Math.sin(t * d.orbitSpeed + d.phase) * d.orbitR;
        const moveY = d.vy * 120 + Math.cos(t * d.orbitSpeed * 0.8 + d.phase) * d.orbitR * 0.8;
        return {
          x: ox + rotX + driftX + moveX + Math.sin(t * 0.00042 + i * 1.7) * 1.6,
          y: oy + centerShiftY + rotY + driftY + moveY + Math.cos(t * 0.00037 + i * 2.3) * 1.4,
        };
      });

      const orbitRx = scale * 0.55;
      const orbitRy = scale * 0.55 * tiltCos;
      ctx.fillStyle = 'rgb(210,214,212)';
      ctx.globalAlpha = 0.07 * density;
      for (let k = 0; k < 120; k++) {
        const a0 = (k / 120) * Math.PI * 2;
        ctx.fillRect(ox + Math.cos(a0) * orbitRx, oy + Math.sin(a0) * orbitRy, 1.0, 1.0);
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgb(236,236,230)';
      for (let ei = 0; ei < SAGITTARIUS_EDGES.length; ei++) {
        const [ai, bi] = SAGITTARIUS_EDGES[ei];
        const a = pts[ai], b = pts[bi];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.max(10, Math.floor(dist / 3.2));
        for (let s = 0; s <= steps; s++) {
          const q = s / steps;
          const wob = Math.sin(t * 0.0007 + q * 6 + ei) * 0.65;
          ctx.globalAlpha = (0.36 + Math.sin(t * 0.001 + q * Math.PI) * 0.12) * density;
          ctx.fillRect(a.x + dx * q + (-dy / (dist || 1)) * wob, a.y + dy * q + (dx / (dist || 1)) * wob, 1.15, 1.15);
        }
      }
      ctx.globalAlpha = 1;

      const tiltX = 0.42;
      const cosT = Math.cos(tiltX), sinT = Math.sin(tiltX);

      for (let i = 0; i < SAGITTARIUS_STARS.length; i++) {
        const st = SAGITTARIUS_STARS[i];
        const q = pts[i];
        const orb = starOrbs[i];
        orb.rot += STAR_ROT_SPEED * (i % 2 === 0 ? 1 : -1);

        const pulse = 0.8 + Math.sin(t * 0.0011 + i * 0.8) * 0.2;
        const glowR = (10 + st.mag * 20) * pulse;
        const sprite = glowR > 22 ? glowSprite : glowSpriteSmall;
        ctx.globalAlpha = 0.85 * density;
        ctx.drawImage(sprite, q.x - glowR, q.y - glowR, glowR * 2, glowR * 2);
        ctx.globalAlpha = 1;

        const cosR = Math.cos(orb.rot), sinR = Math.sin(orb.rot);
        const radialPulse = 1 + Math.sin(t * 0.0009 + i * 1.3) * 0.12;
        const orbR = (3 + st.mag * 5) * radialPulse;

        let curBin = -1;
        for (let k = 0; k < orb.pts.length; k++) {
          const sp = orb.pts[k];
          const orbitAngle = sp.orbitAngle + t * sp.orbitSpeed;
          const ecc = 1 + Math.sin(orbitAngle + sp.orbitPhase) * 0.18;
          const oR = sp.orbitR * ecc;
          const ox1 = Math.cos(orbitAngle) * oR;
          const oz1 = Math.sin(orbitAngle) * oR;
          const cosTilt = Math.cos(sp.orbitTilt), sinTilt = Math.sin(sp.orbitTilt);
          const oy1 = -oz1 * sinTilt;
          const oz2 = oz1 * cosTilt;
          const x1 = ox1 * cosR + oz2 * sinR;
          const z1 = -ox1 * sinR + oz2 * cosR;
          const y1 = oy1 * cosT - z1 * sinT;
          const z2 = oy1 * sinT + z1 * cosT;

          const swirl = t * sp.freq + sp.phase;
          const radialWob = 1 + Math.sin(swirl) * 0.12;
          const tangX = Math.cos(swirl * 0.7 + sp.tw) * sp.amp * 0.35;
          const tangY = Math.sin(swirl * 0.9 + sp.tw) * sp.amp * 0.35;

          const persp = 1 + z2 * 0.08;
          const sx = q.x + (x1 * orbR * radialWob + tangX) * persp;
          const sy = q.y + (y1 * orbR * radialWob + tangY) * persp;

          const depth = clamp((z2 + 1.2) / 2.4, 0, 1);
          const tw = 0.6 + Math.sin(t * 0.002 + sp.tw + swirl * 0.3) * 0.4;
          const al = sp.a * (0.20 + depth * 0.80) * tw * density;
          if (al < 0.025) continue;
          const size = sp.size * (0.5 + depth * 0.5) * (0.85 + Math.sin(swirl * 1.3) * 0.15);
          const bin = depth > 0.66 ? 2 : depth > 0.33 ? 1 : 0;
          if (bin !== curBin) {
            curBin = bin;
            const gv = bin === 2 ? 250 : bin === 1 ? 215 : 175;
            ctx.fillStyle = `rgb(${gv},${gv},${gv})`;
          }
          ctx.globalAlpha = al;
          ctx.fillRect(sx, sy, size, size);
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = 'rgb(255,255,252)';
        ctx.globalAlpha = 0.95 * density;
        ctx.beginPath(); ctx.arc(q.x, q.y, 1.2 + st.mag * 1.3, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (clipEarth) ctx.restore();
    };

    // 星图盘面：赤经赤纬粒子网格、黄道与刻度环；过渡时从星座周围展开并旋转就位
    const drawChartGrid = (
      cx: number, cy: number, R: number, alpha: number, rotation: number
    ) => {
      if (alpha <= 0.004) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.translate(-cx, -cy);
      const density = alpha;

      ctx.fillStyle = 'rgb(224,226,222)';
      for (let ring = 1; ring <= 6; ring++) {
        const rr = (R * ring) / 6;
        const n = Math.round(rr * 2.0);
        ctx.globalAlpha = (ring === 6 ? 0.42 : 0.20) * density;
        for (let i = 0; i < n; i++) {
          const a0 = (i / n) * Math.PI * 2;
          ctx.fillRect(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr, 1.1, 1.1);
        }
      }
      for (let k = 0; k < 24; k++) {
        const a0 = (k / 24) * Math.PI * 2;
        const major = k % 6 === 0;
        ctx.globalAlpha = (major ? 0.34 : 0.14) * density;
        const n = Math.round(R / 4.2);
        for (let s = 2; s < n; s++) {
          ctx.fillRect(cx + Math.cos(a0) * (s / n) * R, cy + Math.sin(a0) * (s / n) * R, 1.0, 1.0);
        }
      }
      ctx.fillStyle = 'rgb(232,224,214)';
      ctx.globalAlpha = 0.32 * density;
      for (let i = 0; i < 500; i++) {
        const a0 = (i / 500) * Math.PI * 2;
        if (i % 5 > 2) continue;
        const ex = Math.cos(a0) * R * 0.97;
        const ey = Math.sin(a0) * R * 0.30;
        ctx.fillRect(cx + ex * 0.95 + ey * 0.31, cy - ex * 0.31 + ey * 0.95, 1.2, 1.2);
      }
      ctx.fillStyle = 'rgb(230,232,228)';
      for (let i = 0; i < 120; i++) {
        const a0 = (i / 120) * Math.PI * 2;
        const major = i % 15 === 0;
        ctx.globalAlpha = (major ? 0.48 : 0.18) * density;
        for (let q = 0; q < (major ? 4 : 2); q++) {
          ctx.fillRect(cx + Math.cos(a0) * R * (0.99 + q * 0.006), cy + Math.sin(a0) * R * (0.99 + q * 0.006), 1.1, 1.1);
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    const drawFrame = (dt: number) => {
      const step = dt / 16.6667;
      simTimeRef.current += dt * TIME_SCALE;

      t += dt;

      const p = pointerRef.current;
      p.x = lerp(p.x, p.tx, Math.min(1, 0.04 * step));
      p.y = lerp(p.y, p.ty, Math.min(1, 0.04 * step));
      enterProgress = lerp(enterProgress, enteredRef.current ? 1 : 0, reduced ? 1 : Math.min(1, 0.045 * step));
      // 过渡动画推进：缓动 tween 优先，其余情况稳态平滑
      if (chartTween.active) {
        const k = clamp((t - chartTween.start) / chartTween.duration, 0, 1);
        chartBlend = lerp(chartTween.from, chartTween.to, easeInOutCubic(k));
        if (k >= 1) {
          chartBlend = chartTween.to;
          chartRef.current = chartTween.to;
          chartTween.active = false;
        }
      } else {
        chartBlend = lerp(chartBlend, chartRef.current, reduced ? 1 : Math.min(1, 0.26 * step));
      }
      const mix = clamp(enterProgress, 0, 1);
      const entryA = 1 - clamp(mix * 1.3, 0, 1);
      const sceneA = clamp((mix - 0.18) / 0.82, 0, 1);
      const cx = w / 2, cy = h / 2;

      const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.05, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
      const shade = (a: number, b: number) => {
        const v = Math.round(lerp(a, b, mix));
        return `rgb(${v},${v},${v})`;
      };
      bg.addColorStop(0, shade(42, 16));
      bg.addColorStop(0.5, shade(28, 10));
      bg.addColorStop(1, shade(16, 5));
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      drawDecorStars(p.x, p.y, lerp(0.9, 1.0, mix), null);

      drawDust(p.x, p.y, lerp(0.85, 0.72, mix));
      if (entryA > 0.005) drawEntry(cx, cy, entryA);


      ctx.globalAlpha = sceneA;
      if (sceneA > 0.005) {
        const cb = clamp(chartBlend, 0, 1);
        const aspect = w / h;
        const wide = w >= 960;
        // 手机横屏：高度小、宽度大，单独按高度比例布局
        const shortLandscape = aspect > 1.35 && h < 560;

        // ---- 地表视角布局（不随 cb 变化，保证拖回 0 时精确复位） ----
        const earthCx = w * 0.5;
        const earthBaseR = shortLandscape
          ? Math.min(w * 0.42, h * 0.62)
          : Math.min(w, h) * (wide ? 0.64 : 0.54);
        const earthBaseCy = shortLandscape ? h * 1.14 : h * (wide ? 1.20 : 1.10);
        const earthTopY = earthBaseCy - earthBaseR;
        const topMargin = shortLandscape ? 12 : 20;
        const availH = Math.max(120, earthTopY - topMargin);
        const clusterNormH = 0.76;
        const clusterScale = Math.min(
          w * 0.66,
          (availH / clusterNormH) * 1.06
        ) * (wide || shortLandscape ? 1 : 0.94);
        const clusterCenterY = earthTopY - (clusterNormH * clusterScale) * 0.5 + clusterScale * 0.035;
        const clusterCenterX = w * 0.5;

        // ---- 星图视角布局 ----
        const chartCx = w * 0.5 + p.x * 16;
        const chartCy = h * 0.5 + p.y * 10;
        const chartR = Math.min(w * 0.43, h * 0.47);
        const chartStarY = chartCy - chartR * 0.03;

        // 星座在两种视角间连续变形：从地球上方迁移、放大为星盘中心
        const starX = lerp(clusterCenterX + p.x * 24, chartCx, cb);
        const starY = lerp(clusterCenterY, chartStarY, cb);
        const sgrScale = lerp(clusterScale, chartR * 1.72, cb);

        // 地球随过渡向下沉出画面并淡出
        const earthCy = earthBaseCy + cb * h * 0.92;
        const earthA = 1 - cb;

        // 1) 星盘网格：从星座周围展开、旋转、淡入
        if (cb > 0.01) {
          const gridEase = easeInOutCubic(cb);
          const gridR = chartR * (0.48 + 0.52 * gridEase);
          const gridX = lerp(clusterCenterX + p.x * 24, chartCx, cb);
          const gridY = lerp(clusterCenterY, chartCy, cb);
          const gridA = smoothstep((cb - 0.04) / 0.82);
          const gridRot = (1 - cb) * -0.62;
          drawChartGrid(gridX, gridY, gridR, gridA, gridRot);
        }

        // 2) 地球本体与地平辉光
        if (earthA > 0.004) {
          ctx.save();
          ctx.globalAlpha = sceneA * earthA;
          drawEarth(earthCx, earthCy, earthBaseR, t * 0.00005 + p.x * 0.35 + 1.35, 0.52 - p.y * 0.12);
          const glow = ctx.createRadialGradient(
            earthCx, earthCy - earthBaseR, 0,
            earthCx, earthCy - earthBaseR, Math.max(w * 0.9, earthBaseR * 2.2)
          );
          glow.addColorStop(0, 'rgba(214,218,216,0.065)');
          glow.addColorStop(1, 'rgba(214,218,216,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }

        // 3) 十二月星空与射手座：同一批粒子，连续缩放 / 平移 / 被地球遮挡
        const earthVisible = earthA > 0.004 && earthCy - earthBaseR < h + 4;
        const clipEarth = earthVisible
          ? { cx: earthCx, cy: earthCy, r: earthBaseR }
          : null;
        drawWinterSky(sceneA * (1 - cb), clipEarth);

        ctx.save();
        ctx.globalAlpha = sceneA;
        drawSagittarius(starX, starY, sgrScale, 1, clipEarth);
        ctx.restore();

        // 4) 过渡中点的一层极淡呼吸光，避免两屏生硬切换
        const pulse = Math.sin(Math.PI * cb);
        if (pulse > 0.01) {
          const flash = ctx.createRadialGradient(starX, starY, 0, starX, starY, Math.max(w, h) * 0.62);
          flash.addColorStop(0, `rgba(225,229,226,${(0.055 * pulse).toFixed(3)})`);
          flash.addColorStop(0.5, `rgba(200,206,203,${(0.02 * pulse).toFixed(3)})`);
          flash.addColorStop(1, 'rgba(200,206,203,0)');
          ctx.fillStyle = flash;
          ctx.fillRect(0, 0, w, h);
        }
      }
      ctx.globalAlpha = 1;

      const grain = Math.floor((w * h) / 8000);
      ctx.fillStyle = 'rgba(255,255,255,0.024)';
      for (let i = 0; i < grain; i++) {
        if ((i + Math.floor(t / 90)) % 3 === 0) ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
      }
      const vg = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.24, cx, cy, Math.max(w, h) * 0.75);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, `rgba(0,0,0,${lerp(0.48, 0.66, mix).toFixed(3)})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = lastNow ? Math.min(now - lastNow, 50) : 16.6667;
      lastNow = now;
      drawFrame(dt);
      raf = window.requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; lastNow = 0; raf = window.requestAnimationFrame(loop); } };
    const stop = () => { running = false; if (raf) window.cancelAnimationFrame(raf); };
    const onVis = () => { if (document.hidden) stop(); else start(); };

    resize();
    start();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleResize) : null;
    if (ro) ro.observe(wrap);

    window.addEventListener('resize', scheduleResize);
    window.addEventListener('orientationchange', onOrientation);
    window.visualViewport?.addEventListener('resize', scheduleResize);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', finishTouch, { passive: false });
    window.addEventListener('touchcancel', finishTouch, { passive: false });
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      orientationTimers.forEach((id) => window.clearTimeout(id));
      ro?.disconnect();
      window.removeEventListener('resize', scheduleResize);
      window.removeEventListener('orientationchange', onOrientation);
      window.visualViewport?.removeEventListener('resize', scheduleResize);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', finishTouch);
      window.removeEventListener('touchcancel', finishTouch);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // 移动端：锁定页面滚动 / 下拉刷新，并把页面底色延伸到刘海与安全区
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      htmlBg: html.style.backgroundColor,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyBg: body.style.backgroundColor,
    };
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    html.style.backgroundColor = '#08090a';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.backgroundColor = '#08090a';
    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      html.style.backgroundColor = prev.htmlBg;
      body.style.overflow = prev.bodyOverflow;
      body.style.overscrollBehavior = prev.bodyOverscroll;
      body.style.backgroundColor = prev.bodyBg;
    };
  }, []);

  const handleEnter = () => {
    if (entered) return;
    enteredRef.current = true;
    chartRef.current = 0;
    setChartMode(false);
    setEntered(true);
  };

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 h-[100dvh] w-full touch-none select-none overflow-hidden overscroll-none bg-[#08090a]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full cursor-grab"
        style={{ touchAction: 'none' }}
        aria-hidden="true"
      />
      {!entered && (
        <button
          type="button"
          aria-label="进入灰境"
          onClick={handleEnter}
          className="absolute inset-0 z-20 cursor-pointer touch-manipulation bg-transparent"
        />
      )}
      <div
        className={`pointer-events-none absolute left-1/2 z-20 h-8 w-8 -translate-x-1/2 transition-opacity duration-700 ${
          entered && !chartMode ? 'opacity-60' : 'opacity-0'
        }`}
        style={{ bottom: 'max(2rem, calc(env(safe-area-inset-bottom) + 0.75rem))' }}
      >
        <div className="mx-auto h-full w-px bg-gradient-to-b from-transparent via-[#d8d9d5]/70 to-transparent" />
      </div>
      <div
        className="pointer-events-none absolute z-20 font-mono text-[11px] tracking-wider text-[#b8bab6]/70"
        style={{
          right: 'max(1.5rem, env(safe-area-inset-right))',
          bottom: 'max(1.5rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="mb-1 text-right text-[9px] uppercase tracking-[0.2em] text-[#8a8c88]/60">since 2008.12.17</div>
        <div className="text-right text-[#d8d9d5]/85">{simTimeText}</div>
      </div>
    </div>
  );
}