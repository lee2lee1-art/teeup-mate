#!/usr/bin/env node
// 행정안전부 '체육시설_골프장업' 인허가 정보 전체를 받아 위도·경도로 바꿔 regcourses.json 으로 저장 (골프장 좌표 보강용)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { to4326 } from './crs5174.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = (process.env.PRAC_API || 'https://teeup-mate.vercel.app/api/pracpage') + '?set=course';
async function getPage(page) {
  for (let i = 0; i < 4; i++) {
    try { const j = await (await fetch(`${API}&page=${page}&rows=100`)).json(); if (Array.isArray(j.items)) return j; throw new Error(j.error || 'bad'); }
    catch (e) { if (i === 3) throw e; await new Promise(r => setTimeout(r, 3000 * (i + 1))); }
  }
}
const first = await getPage(1); let rows = first.items; const per = rows.length || 100;
for (let p = 2; (p - 1) * per < Number(first.total); p++) { const it = (await getPage(p)).items; if (!it.length) break; rows = rows.concat(it); }
const out = rows.map(r => { const ll = to4326(r.x, r.y); return { n: (r.n || '').trim(), road: r.road, lot: r.lot, st: r.st, dst: r.dst, pt: ll }; });
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'regcourses.json'), JSON.stringify({ updated: today, source: '행정안전부 체육시설_골프장업 인허가 정보(공공데이터포털)', items: out }));
console.log(JSON.stringify({ total: first.total, fetched: rows.length, withPt: out.filter(x => x.pt).length }));
