#!/usr/bin/env node
// 골프장 주변 인도어(타석형) 골프연습장 일괄 계산
//   자료: 행정안전부 '생활_골프연습장업' 인허가 정보 (사이트의 /api/pracpage 가 공공데이터포털에서 받아 줌)
//   결과: pracreg.js  (window.PRACREG = {updated, source, places:[[이름, 주소, 위도, 경도, 전화]], near:{골프장id:[[번호, km], …]}})
//   실행: node tools/pracnear.mjs   (깃허브 자동 실행에서 매달 돌림)
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';
import { to4326 } from './crs5174.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = process.env.PRAC_API || 'https://teeup-mate.vercel.app/api/pracpage';
const RADIUS_KM = 10, MAX_PER_COURSE = 15, ROWS = 100; // 공공데이터포털이 한 번에 100건까지만 줌

function loadWindow(files) {
  const ctx = { window: {} }; vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  return ctx.window;
}

async function getPage(page) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(`${API}?page=${page}&rows=${ROWS}`);
      const j = await r.json();
      if (j.not_ready) throw new Error('인증키 미설정');
      if (Array.isArray(j.items)) return j;
      throw new Error(j.error || 'bad');
    } catch (e) { if (i === 3) throw e; await new Promise(r => setTimeout(r, 3000 * (i + 1))); }
  }
}

// 타석형이 아닌 곳(스크린·레슨 전용, 건물 안 실내 연습장)을 거르는 규칙 — 기존 수집 작업과 같은 기준
const BAD_NAME = /(스크린|GDR|지디알|골프존|프렌즈|아카데미|스튜디오|레슨|파크골프|SG골프|카카오VX|스마트스코어)/i;
const BAD_ADDR = /(\d+\s*층|\d+\s*호|지하|상가|프라자|플라자|타워|빌딩|오피스텔)/;

function km(a, b) {
  const R = 6371, t = Math.PI / 180, dl = (b[0] - a[0]) * t, dg = (b[1] - a[1]) * t;
  const h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * t) * Math.cos(b[0] * t) * Math.sin(dg / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const W = loadWindow(['data.js', 'extra.js']);
const hide = W.HIDE || {};
const pts = Object.assign({}, W.POINTS || {}, W.VERIFIED_POINTS || {});
const courses = [];
(W.COURSES || []).forEach((c, i) => { const id = 'c' + i; if (!hide[id] && pts[id]) courses.push([id, pts[id]]); });
(W.EXTRA_COURSES || []).forEach(e => { if (!hide[e.id] && e.lat && e.lon) courses.push([e.id, [e.lat, e.lon]]); });

const first = await getPage(1);
const total = Number(first.total) || first.items.length;
let rows = first.items;
const per = first.items.length || ROWS;
for (let p = 2; (p - 1) * per < total; p++) { const it = (await getPage(p)).items; if (!it.length) break; rows = rows.concat(it); }

const stat = { total, fetched: rows.length, open: 0, filtered: 0, nocoord: 0, kept: 0 };
const places = [], seen = new Set();
for (const r of rows) {
  if (!/영업\/정상/.test(r.st || '') || /폐업|휴업/.test(r.dst || '')) continue;
  stat.open++;
  const addr = (r.road || r.lot || '').trim();
  if (BAD_NAME.test(r.n || '') || BAD_ADDR.test(r.road || '')) { stat.filtered++; continue; }
  const ll = to4326(r.x, r.y);
  if (!ll || ll[0] < 33 || ll[0] > 38.7 || ll[1] < 124.5 || ll[1] > 131) { stat.nocoord++; continue; }
  const key = (r.n || '') + '|' + ll.join(',');
  if (seen.has(key)) continue; seen.add(key);
  places.push([(r.n || '').trim(), addr.replace(/^강원특별자치도/, '강원').replace(/^전북특별자치도/, '전북'), ll[0], ll[1], (r.tel || '').trim()]);
}
stat.kept = places.length;

const near = {};
for (const [id, p] of courses) {
  const list = [];
  places.forEach((q, i) => { const d = km(p, [q[2], q[3]]); if (d <= RADIUS_KM) list.push([i, Math.round(d * 10) / 10]); });
  list.sort((a, b) => a[1] - b[1]);
  near[id] = list.slice(0, MAX_PER_COURSE);
}
const withAny = Object.values(near).filter(v => v.length).length;

const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const out = '// 자동 생성 파일 (tools/pracnear.mjs) — 직접 고치지 마세요\n'
  + `// 자료: 행정안전부 생활_골프연습장업 인허가 정보 (영업/정상만, 스크린·건물 내 실내 연습장 제외) · ${today} 기준\n`
  + 'window.PRACREG=' + JSON.stringify({ updated: today, source: '행정안전부 생활_골프연습장업 인허가 정보(공공데이터포털)', radiusKm: RADIUS_KM, places, near }) + ';\n';
fs.writeFileSync(path.join(ROOT, 'pracreg.js'), out);
console.log(JSON.stringify({ ...stat, courses: courses.length, coursesWithRange: withAny }));
