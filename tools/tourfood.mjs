#!/usr/bin/env node
// 골프장 주변 음식점 + 골퍼용 정보(영업시간·주차·쉬는 날·대표 메뉴)를 한국관광공사 국문 관광정보로 모음
//   - 사이트의 /api/tour 를 통해 받음 (인증키는 Vercel 에만 있음)
//   - 하루 호출 한도가 있어 BUDGET 만큼만 부르고, 결과를 tourfood.json 에 쌓아 다음 실행에서 이어감
//   - 결과 파일: tourfood.json  { updated, source, places:{id:{n,addr,lat,lon,tel,cat,cafe,open,rest,parking,menu,intro}}, near:{골프장id:[[id,km],…]}, done:{골프장id:날짜} }
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = process.env.TOUR_API || 'https://teeup-mate.vercel.app/api/tour';
const BUDGET = Number(process.env.BUDGET || 900);   // 이번 실행에서 부를 최대 횟수
const RADIUS = 15000, PER_COURSE = 10, REFRESH_DAYS = 90;
const OUT = path.join(ROOT, 'tourfood.json');

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'extra.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const W = ctx.window, hide = W.HIDE || {}, pts = Object.assign({}, W.POINTS || {}, W.VERIFIED_POINTS || {});
const courses = [];
(W.COURSES || []).forEach((c, i) => { const id = 'c' + i; if (!hide[id] && pts[id]) courses.push([id, pts[id]]); });
(W.EXTRA_COURSES || []).forEach(e => { if (!hide[e.id] && e.lat && e.lon) courses.push([e.id, [e.lat, e.lon]]); });

const db = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { places: {}, near: {}, done: {} };
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const age = d => d ? (Date.parse(today) - Date.parse(d)) / 864e5 : 1e9;
let calls = 0, stop = false;

async function get(qs) {
  if (calls >= BUDGET) { stop = true; return null; }
  calls++;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`${API}?${qs}`); const j = await r.json();
      if (j.not_ready) throw new Error('인증키 미설정');
      if (j.error === 'api' && /LIMIT|22|초과/i.test(String(j.code) + j.msg)) { stop = true; return null; } // 하루 한도 초과
      if (j.error) throw new Error(j.error + ' ' + (j.msg || ''));
      return j;
    } catch (e) { if (i === 2) { console.log('실패', qs, String(e.message || e)); return null; } await new Promise(r => setTimeout(r, 2000 * (i + 1))); }
  }
}

const CAFE = /(커피|카페|라떼|아메리카노|에이드|빙수|베이커리|케이크|디저트|제과|도넛|마카롱|티하우스)/;

// 1) 아직 안 했거나 오래된 골프장부터 주변 음식점 목록
const todo = courses.filter(([id]) => age(db.done[id]) > REFRESH_DAYS).sort((a, b) => age(db.done[b[0]]) - age(db.done[a[0]]));
for (const [id, [lat, lon]] of todo) {
  if (stop) break;
  const j = await get(`op=loc&lat=${lat}&lon=${lon}&radius=${RADIUS}&rows=40`);
  if (!j) continue;
  const list = [];
  for (const x of j.items) {
    if (!x.id || !x.n) continue;
    const p = db.places[x.id] || {};
    Object.assign(p, { n: x.n, addr: x.addr, lat: x.lat, lon: x.lon, tel: x.tel, cat: x.cat, mod: x.mod });
    db.places[x.id] = p;
    list.push([x.id, Math.round(x.dist / 100) / 10]);
  }
  db.near[id] = list;            // 거르기 전 전체 (카페 여부는 소개를 받은 뒤 판단)
  db.done[id] = today;
}

// 2) 소개(영업시간·주차 등)가 없거나 내용이 바뀐 음식점 — 골프장 근처 앞쪽 것부터
const want = [];
for (const list of Object.values(db.near)) list.slice(0, PER_COURSE + 6).forEach(([pid]) => want.push(pid));
for (const pid of [...new Set(want)]) {
  if (stop) break;
  const p = db.places[pid]; if (!p || (p.intro && p.introMod === p.mod)) continue;
  const j = await get(`op=intro&id=${pid}`);
  if (!j || !j.item) continue;
  const it = j.item;
  Object.assign(p, { open: it.open, rest: it.rest, parking: it.parking, menu: [it.menu, it.treat].filter(Boolean).join(' / '), seat: it.seat, intro: today, introMod: p.mod });
  p.cafe = CAFE.test(p.n + ' ' + p.menu);
}

db.updated = today;
db.source = '한국관광공사 국문 관광정보 서비스(공공데이터포털, 공공누리)';
fs.writeFileSync(OUT, JSON.stringify(db));
const pl = Object.values(db.places);
console.log(JSON.stringify({ calls, stoppedByLimit: stop, courses: courses.length, coursesDone: Object.keys(db.done).length,
  places: pl.length, withIntro: pl.filter(p => p.intro).length, withOpen: pl.filter(p => p.open).length, withParking: pl.filter(p => p.parking).length }));
