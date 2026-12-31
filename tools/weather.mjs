#!/usr/bin/env node
// 예보로 wxdata.js 갱신. 기상청 활용 승인이 돼 있으면 기상청 단기예보, 아니면 Open-Meteo
// 실패한 격자는 기존 값을 둠
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'wxdata.js');
const src = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(src.slice(src.indexOf('=') + 1).trim().replace(/;$/, ''));
const keys = Object.keys(data.cells);
let ok = 0;

// 위도·경도 → 기상청 5km 격자 (기상청 안내서의 변환식)
function grid(lat, lon) {
  const D = Math.PI / 180, re = 6371.00877 / 5, s1 = 30 * D, s2 = 60 * D, o = 126 * D;
  const t = x => Math.tan(Math.PI / 4 + x / 2);
  const sn = Math.log(Math.cos(s1) / Math.cos(s2)) / Math.log(t(s2) / t(s1));
  const sf = Math.pow(t(s1), sn) * Math.cos(s1) / sn;
  const ro = re * sf / Math.pow(t(38 * D), sn), ra = re * sf / Math.pow(t(lat * D), sn);
  let th = lon * D - o; th *= sn;
  return [Math.floor(ra * Math.sin(th) + 43 + 0.5), Math.floor(ro - ra * Math.cos(th) + 136 + 0.5)];
}
// 시간별 예보 → 화면이 쓰는 하루 값 (날씨 기호는 WMO 번호로 맞춤)
function daily(items, today) {
  const days = {};
  for (const [cat, date, , v] of items) {
    if (date < today) continue;
    const d = days[date] || (days[date] = { tmp: [], pop: [], wsd: [], sky: [], pty: [] });
    if (cat === 'TMP') d.tmp.push(+v);
    if (cat === 'TMX') d.tmx = +v;
    if (cat === 'TMN') d.tmn = +v;
    if (cat === 'POP') d.pop.push(+v);
    if (cat === 'WSD') d.wsd.push(+v);
    if (cat === 'SKY') d.sky.push(+v);
    if (cat === 'PTY') d.pty.push(+v);
  }
  const list = Object.keys(days).sort().filter(k => days[k].tmp.length >= 8).slice(0, 4);
  const code = d => {
    const n = c => d.pty.filter(x => x === c).length;
    if (n(3)) return 73;
    if (n(2)) return 66;
    if (n(1)) return 61;
    if (n(4)) return 80;
    const sky = d.sky.reduce((a, b) => a + b, 0) / (d.sky.length || 1);
    return sky < 2 ? 0 : sky < 3.5 ? 2 : 3;
  };
  return {
    t: list.map(k => k.slice(0, 4) + '-' + k.slice(4, 6) + '-' + k.slice(6)),
    c: list.map(k => code(days[k])),
    hi: list.map(k => Math.round(days[k].tmx ?? Math.max(...days[k].tmp))),
    lo: list.map(k => Math.round(days[k].tmn ?? Math.min(...days[k].tmp))),
    p: list.map(k => days[k].pop.length ? Math.max(...days[k].pop) : null),
    w: list.map(k => days[k].wsd.length ? Math.round(Math.max(...days[k].wsd) * 36) / 10 : null)
  };
}
const KMA = process.env.KMA_API || 'https://teeup-mate.vercel.app/api/kma';
// 02시 발표분을 씀 (02:10 이전에는 전날 발표분)
const kst = new Date(Date.now() + 9 * 3600e3);
const today = kst.toISOString().slice(0, 10).replace(/-/g, '');
const base = new Date(kst.getTime() - 130 * 60e3).toISOString().slice(0, 10).replace(/-/g, '');
async function kma(k) {
  const [nx, ny] = grid(...k.split(',').map(Number));
  const res = await fetch(`${KMA}?nx=${nx}&ny=${ny}&date=${base}&time=0200`);
  const j = await res.json();
  if (!res.ok || !j.items) throw new Error(j.error || 'not_ready');
  const d = daily(j.items, today);
  if (d.t.length < 3) throw new Error('예보 일수 부족');
  return d;
}
let useKma = false;
try { await kma(keys[0]); useKma = true; } catch (e) { console.log('기상청 사용 불가:', e.message); }
if (useKma) {
  for (const k of keys) {
    for (let n = 0; n < 2; n++) {
      try { data.cells[k] = await kma(k); ok++; break; } catch (e) { if (n) console.log('실패', k, e.message); await new Promise(r => setTimeout(r, 3000)); }
    }
  }
  if (ok < keys.length * 0.8) { console.log('기상청 성공이 적어 저장하지 않음', ok); process.exit(1); }
  data.source = 'kma';
}
for (let i = 0; !useKma && i < keys.length; i += 21) {
  const part = keys.slice(i, i + 21);
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + part.map(k => k.split(',')[0]) + '&longitude=' + part.map(k => k.split(',')[1]) +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FSeoul&forecast_days=4';
  for (let n = 0; n < 3; n++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const list = [].concat(await res.json());
      if (list.length !== part.length) throw new Error('개수 불일치');
      list.forEach((j, x) => {
        const d = j.daily;
        data.cells[part[x]] = { t: d.time, c: d.weather_code, hi: d.temperature_2m_max.map(Math.round), lo: d.temperature_2m_min.map(Math.round), p: d.precipitation_probability_max, w: d.wind_speed_10m_max };
        ok++;
      });
      break;
    } catch (e) { console.log('실패', i, e.message); await new Promise(r => setTimeout(r, 15000)); }
  }
}
if (!ok) process.exit(1);
if (!useKma) data.source = 'open-meteo';
data.updated = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
fs.writeFileSync(FILE, 'window.WEATHER=' + JSON.stringify(data) + ';\n');
console.log(ok + '/' + keys.length);
