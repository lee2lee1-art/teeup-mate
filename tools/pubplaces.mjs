#!/usr/bin/env node
// 공공데이터(관광공사 식당·행안부 연습장)를 화면용 파일 pubplaces.js 로 바꿈
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const win = f => { const c = { window: {} }; vm.createContext(c); for (const x of f) vm.runInContext(fs.readFileSync(path.join(ROOT, x), 'utf8'), c, { filename: x }); return c.window; };
const W = win(['data.js', 'extra.js', 'pracreg.js']);
const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'tourfood.json'), 'utf8'));

const course = {};
W.COURSES.forEach((c, i) => { course['c' + i] = { region: c[1], city: c[2] }; });
(W.EXTRA_COURSES || []).forEach(e => { course[e.id] = { region: e.region, city: e.city }; });

const REG = [['서울','서울'],['부산','부산'],['대구','대구'],['인천','인천'],['광주','광주'],['대전','대전'],['울산','울산'],['세종','세종'],['경기','경기'],['강원','강원'],['충청북','충북'],['충북','충북'],['충청남','충남'],['충남','충남'],['전라북','전북'],['전북','전북'],['전라남','전남'],['경상북','경북'],['경북','경북'],['경상남','경남'],['경남','경남'],['제주','제주']];
function place(addr, cid) {
  const t = String(addr || '').split(/\s+/), c = course[cid] || {};
  const r = /^전남광주/.test(t[0]) ? null : REG.find(x => t[0].startsWith(x[0]));
  return { region: r ? r[1] : c.region, city: /[시군구]$/.test(t[1] || '') ? t[1] : c.city };
}

const CAFE = /(커피|카페|빵|베이커리|디저트|제과|도넛|마카롱|티하우스|빙수)/;
const TYPE = { FD01: '한식', FD02: '외국식', FD03: '간이음식' };
const typeOf = p => TYPE[String(p.cat).slice(0, 4)] || (/^A050201|^A050202|^A050203|^A050204|^A050207/.test(p.cat) ? '음식점' : null);

const places = [], near = {}, pracNear = {}, fx = {}, phone = {}, made = new Set();
for (const [cid, list] of Object.entries(T.near)) {
  const out = [];
  for (const [id, km] of list) {
    if (out.length >= 10) break;
    const p = T.places[id];
    if (!p || p.cafe || CAFE.test(p.n) || !typeOf(p) || !p.lat) continue;
    const pid = 't' + id;
    out.push([pid, km]);
    if (made.has(pid)) continue;
    made.add(pid);
    const open = String(p.open || '').trim(), rest = String(p.rest || '').replace(/<[^>]*>/g, ' ').trim();
    const o = { id: pid, kind: 'food', name: p.n, type: typeOf(p), address: p.addr, pt: [+p.lat, +p.lon], ...place(p.addr, cid) };
    if (/\d{1,2}:\d{2}\s*~/.test(open)) o.hours = open.replace(/<[^>]*>/g, ' ');
    if (rest) o.rest = rest;
    if (p.menu) o.dishes = p.menu.replace(/<[^>]*>/g, ' ').slice(0, 120);
    places.push(o);
    const x = {}, m = open.match(/(\d{1,2}):(\d{2})\s*~/);
    if (m) x.open = m[1].padStart(2, '0') + ':' + m[2];
    if (p.parking) x.parking = /불가|없음/.test(p.parking) ? '없음' : '가능';
    if (Object.keys(x).length) fx[pid] = x;
    if (p.tel) phone[pid] = p.tel;
  }
  if (out.length) near[cid] = out;
}
const R = W.PRACREG;
for (const [cid, list] of Object.entries(R.near)) {
  if (!list.length) continue;
  pracNear[cid] = list.map(([i, km]) => {
    const [name, address, lat, lon, tel] = R.places[i], pid = 'p' + i;
    if (!made.has(pid)) {
      made.add(pid);
      places.push({ id: pid, kind: 'practice', name, type: '골프연습장', address, pt: [lat, lon], ...place(address, cid) });
      if (tel) phone[pid] = tel;
    }
    return [pid, km];
  });
}
if (places.length < 500) throw new Error('자료가 너무 적어 저장하지 않음: ' + places.length);
fs.writeFileSync(path.join(ROOT, 'pubplaces.js'),
  '// 자동 생성 파일 (tools/pubplaces.mjs) — 직접 고치지 마세요\n' +
  '// 자료: 한국관광공사 관광정보(' + T.updated + '), 행정안전부 골프연습장업 인허가(' + R.updated + ')\n' +
  'window.PLACES=' + JSON.stringify(places) + ';\nwindow.FOODNEAR=' + JSON.stringify(near) + ';\nwindow.PRACNEAR=' + JSON.stringify(pracNear) +
  ';\nwindow.FOODX=' + JSON.stringify(fx) + ';\nwindow.PPHONE=Object.assign(window.PPHONE||{},' + JSON.stringify(phone) + ');\n');
console.log(JSON.stringify({ food: places.filter(p => p.kind === 'food').length, practice: places.filter(p => p.kind === 'practice').length, coursesWithFood: Object.keys(near).length, coursesWithRange: Object.keys(pracNear).length }));
